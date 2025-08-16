const natural = require('natural');
const nlp = require('compromise');
const Anthropic = require('@anthropic-ai/sdk');

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

class NLPService {
  constructor() {
    this.tokenizer = new natural.WordTokenizer();
    this.tfidf = new natural.TfIdf();
  }

  async extractEntitiesAndRelations(text) {
    try {
      const doc = nlp(text);
      
      const people = doc.people().out('array');
      const places = doc.places().out('array');
      const organizations = doc.organizations ? doc.organizations().out('array') : [];
      const topics = doc.topics().out('array');
      const nouns = doc.nouns().out('array').slice(0, 50);
      
      const entities = [];
      
      // Add people
      people.forEach(p => {
        if (p && p.length > 1) {
          entities.push({ name: p, type: 'PERSON', frequency: 1 });
        }
      });
      
      // Add places
      places.forEach(p => {
        if (p && p.length > 1) {
          entities.push({ name: p, type: 'LOCATION', frequency: 1 });
        }
      });
      
      // Add organizations
      organizations.forEach(o => {
        if (o && o.length > 1) {
          entities.push({ name: o, type: 'ORGANIZATION', frequency: 1 });
        }
      });
      
      // Add topics
      topics.forEach(t => {
        if (t && t.length > 1) {
          entities.push({ name: t, type: 'TOPIC', frequency: 1 });
        }
      });

      // Add some key nouns as concepts
      const uniqueNouns = [...new Set(nouns)].slice(0, 20);
      uniqueNouns.forEach(noun => {
        if (noun && noun.length > 2 && !entities.find(e => e.name.toLowerCase() === noun.toLowerCase())) {
          entities.push({ name: noun, type: 'CONCEPT', frequency: 1 });
        }
      });

      // Deduplicate entities
      const entityMap = new Map();
      entities.forEach(entity => {
        const key = `${entity.name.toLowerCase()}_${entity.type}`;
        if (entityMap.has(key)) {
          const existing = entityMap.get(key);
          existing.frequency = (existing.frequency || 1) + 1;
        } else {
          entityMap.set(key, { 
            name: entity.name, 
            type: entity.type, 
            frequency: entity.frequency || 1 
          });
        }
      });
      
      const finalEntities = Array.from(entityMap.values()).slice(0, 100);
      
      // Simplified relation extraction
      const relations = this.extractRelationsHeuristic(text, finalEntities.slice(0, 30));

      return { entities: finalEntities, relations };
    } catch (error) {
      console.error('Error in entity extraction:', error);
      // Return minimal valid data
      return {
        entities: [
          { name: 'Document', type: 'CONCEPT', frequency: 1 }
        ],
        relations: []
      };
    }
  }

  async extractRelationsWithAI(text, entities) {
    if (entities.length < 2) return [];

    try {
      const entityNames = entities.map(e => e.name).join(', ');
      
      const message = await anthropic.messages.create({
        model: "claude-3-haiku-20240307",
        max_tokens: 1000,
        temperature: 0,
        system: "You are a knowledge graph expert. Extract relationships between entities from text. Return only JSON array.",
        messages: [{
          role: "user",
          content: `Extract relationships between these entities from the text: ${entityNames}

Text: ${text.substring(0, 2000)}

Return a JSON array of relationships like:
[{"source": "entity1", "target": "entity2", "relationship": "relationship_type"}]

Focus on clear, meaningful relationships. Return empty array if no clear relationships found.`
        }]
      });

      const content = message.content[0].text;
      const jsonMatch = content.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        const relations = JSON.parse(jsonMatch[0]);
        return relations.filter(r => 
          r.source && r.target && r.relationship &&
          entities.find(e => e.name === r.source) &&
          entities.find(e => e.name === r.target)
        );
      }
    } catch (error) {
      console.error('Error extracting relations with AI:', error);
    }

    return this.extractRelationsHeuristic(text, entities);
  }

  extractRelationsHeuristic(text, entities) {
    const relations = [];
    const sentences = text.match(/[^.!?]+[.!?]+/g) || [];
    
    const relationPatterns = [
      { pattern: /(\w+) (?:is|was|are|were) (?:a|an|the)? (\w+)/gi, rel: 'IS_A' },
      { pattern: /(\w+) (?:works|worked) (?:at|for|with) (\w+)/gi, rel: 'WORKS_AT' },
      { pattern: /(\w+) (?:created|founded|established|built) (\w+)/gi, rel: 'CREATED' },
      { pattern: /(\w+) (?:located|based) (?:in|at) (\w+)/gi, rel: 'LOCATED_IN' },
      { pattern: /(\w+) (?:part of|belongs to|member of) (\w+)/gi, rel: 'PART_OF' }
    ];

    sentences.forEach(sentence => {
      const sentenceEntities = entities.filter(e => 
        sentence.toLowerCase().includes(e.name.toLowerCase())
      );

      if (sentenceEntities.length >= 2) {
        for (let i = 0; i < sentenceEntities.length - 1; i++) {
          for (let j = i + 1; j < sentenceEntities.length; j++) {
            relations.push({
              source: sentenceEntities[i].name,
              target: sentenceEntities[j].name,
              relationship: 'RELATED_TO'
            });
          }
        }
      }
    });

    return relations.slice(0, 50);
  }

  calculateTFIDF(documents) {
    documents.forEach(doc => {
      this.tfidf.addDocument(doc);
    });
    return this.tfidf;
  }

  async generateAnswer(question, graphContext) {
    try {
      const message = await anthropic.messages.create({
        model: "claude-3-haiku-20240307",
        max_tokens: 500,
        temperature: 0.7,
        system: "You are a helpful assistant that answers questions based on a knowledge graph. Be concise and accurate.",
        messages: [{
          role: "user",
          content: `Based on this knowledge graph context, answer the question:

Graph Context:
${JSON.stringify(graphContext, null, 2).substring(0, 3000)}

Question: ${question}

Provide a clear, concise answer based on the information available in the graph.`
        }]
      });

      return message.content[0].text;
    } catch (error) {
      console.error('Error generating answer:', error);
      return "I couldn't generate an answer at this time. Please try again.";
    }
  }
}

module.exports = new NLPService();