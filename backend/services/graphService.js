const neo4j = require('neo4j-driver');

class GraphService {
  constructor() {
    this.driver = null;
  }

  initialize(driver) {
    this.driver = driver;
  }

  async createNode(label, properties) {
    const session = this.driver.session();
    try {
      const result = await session.run(
        `CREATE (n:${label} $props) RETURN n`,
        { props: properties }
      );
      return result.records[0].get('n');
    } finally {
      await session.close();
    }
  }

  async createOrUpdateNode(label, name, properties = {}) {
    const session = this.driver.session();
    try {
      const result = await session.run(
        `MERGE (n:${label} {name: $name})
         SET n += $props
         RETURN n`,
        { name, props: properties }
      );
      return result.records[0].get('n');
    } finally {
      await session.close();
    }
  }

  async createRelationship(sourceLabel, sourceName, targetLabel, targetName, relationshipType, properties = {}) {
    const session = this.driver.session();
    try {
      const result = await session.run(
        `MATCH (a:${sourceLabel} {name: $sourceName})
         MATCH (b:${targetLabel} {name: $targetName})
         MERGE (a)-[r:${relationshipType}]->(b)
         SET r += $props
         RETURN r`,
        { sourceName, targetName, props: properties }
      );
      return result.records[0]?.get('r');
    } catch (error) {
      console.error('Error creating relationship:', error);
      return null;
    } finally {
      await session.close();
    }
  }

  async buildGraphFromDocument(documentId, entities, relations) {
    const documentNode = await this.createOrUpdateNode('Document', documentId, {
      id: documentId,
      processedAt: new Date().toISOString()
    });

    for (const entity of entities) {
      await this.createOrUpdateNode(entity.type || 'Entity', entity.name, {
        frequency: entity.frequency || 1,
        lastSeen: new Date().toISOString()
      });

      await this.createRelationship(
        'Document', documentId,
        entity.type || 'Entity', entity.name,
        'CONTAINS',
        { frequency: entity.frequency || 1 }
      );
    }

    for (const relation of relations) {
      const sourceEntity = entities.find(e => e.name === relation.source);
      const targetEntity = entities.find(e => e.name === relation.target);
      
      if (sourceEntity && targetEntity) {
        await this.createRelationship(
          sourceEntity.type || 'Entity', relation.source,
          targetEntity.type || 'Entity', relation.target,
          relation.relationship || 'RELATED_TO',
          { documentId }
        );
      }
    }
  }

  async getGraphData(limit = 100) {
    const session = this.driver.session();
    try {
      const result = await session.run(
        `MATCH (n)
         OPTIONAL MATCH (n)-[r]-(m)
         RETURN n, r, m
         LIMIT $limit`,
        { limit }
      );

      const nodes = new Map();
      const edges = [];

      result.records.forEach(record => {
        const node = record.get('n');
        if (node) {
          const nodeId = node.identity.toString();
          if (!nodes.has(nodeId)) {
            nodes.set(nodeId, {
              id: nodeId,
              label: node.properties.name || nodeId,
              type: node.labels[0],
              properties: node.properties
            });
          }
        }

        const relationship = record.get('r');
        const relatedNode = record.get('m');
        if (relationship && relatedNode) {
          const relatedNodeId = relatedNode.identity.toString();
          if (!nodes.has(relatedNodeId)) {
            nodes.set(relatedNodeId, {
              id: relatedNodeId,
              label: relatedNode.properties.name || relatedNodeId,
              type: relatedNode.labels[0],
              properties: relatedNode.properties
            });
          }

          edges.push({
            id: relationship.identity.toString(),
            source: relationship.start.toString(),
            target: relationship.end.toString(),
            type: relationship.type,
            properties: relationship.properties
          });
        }
      });

      return {
        nodes: Array.from(nodes.values()),
        edges
      };
    } finally {
      await session.close();
    }
  }

  async searchGraph(query) {
    const session = this.driver.session();
    try {
      const searchTerm = query.toLowerCase();
      const result = await session.run(
        `MATCH (n)
         WHERE toLower(n.name) CONTAINS $searchTerm
         OPTIONAL MATCH (n)-[r]-(m)
         RETURN n, r, m
         LIMIT 50`,
        { searchTerm }
      );

      const nodes = new Map();
      const edges = [];

      result.records.forEach(record => {
        const node = record.get('n');
        if (node) {
          const nodeId = node.identity.toString();
          if (!nodes.has(nodeId)) {
            nodes.set(nodeId, {
              id: nodeId,
              label: node.properties.name || nodeId,
              type: node.labels[0],
              properties: node.properties
            });
          }
        }

        const relationship = record.get('r');
        const relatedNode = record.get('m');
        if (relationship && relatedNode) {
          const relatedNodeId = relatedNode.identity.toString();
          if (!nodes.has(relatedNodeId)) {
            nodes.set(relatedNodeId, {
              id: relatedNodeId,
              label: relatedNode.properties.name || relatedNodeId,
              type: relatedNode.labels[0],
              properties: relatedNode.properties
            });
          }

          edges.push({
            source: relationship.start.toString(),
            target: relationship.end.toString(),
            type: relationship.type
          });
        }
      });

      return {
        nodes: Array.from(nodes.values()),
        edges,
        context: {
          searchTerm,
          resultCount: nodes.size
        }
      };
    } finally {
      await session.close();
    }
  }

  async clearGraph() {
    const session = this.driver.session();
    try {
      await session.run('MATCH (n) DETACH DELETE n');
      return { success: true, message: 'Graph cleared successfully' };
    } finally {
      await session.close();
    }
  }
}

module.exports = new GraphService();