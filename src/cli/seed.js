const configLoader = require('../config/loader');
const schemaReader = require('../schema/reader');
const dataGenerator = require('../generators');
const relationshipResolver = require('../utils/relationshipResolver');
const databaseWriter = require('../database/writer');

async function seed(table, count) {
  try {
    const config = configLoader.load();
    const schema = await schemaReader.read(config);
    if (!schema[table]) {
      throw new Error(`Table ${table} not found in schema.`);
    }

    const dependencies = relationshipResolver.resolve(schema, table);
    const allTables = [table, ...dependencies];

    // Generate data for dependencies first
    for (const tbl of allTables) {
      if (tbl !== table) {
        // Assume count for dependencies, or calculate based on relationships
        const depCount = Math.max(count, 10); // simple assumption
        const data = dataGenerator.generate(schema[tbl], depCount, config.fields);
        await databaseWriter.insert(config, tbl, data, config.batchSize);
        console.log(`Seeded ${depCount} records into ${tbl}`);
      }
    }

    // Generate data for the target table
    const data = dataGenerator.generate(schema[table], count, config.fields);
    await databaseWriter.insert(config, table, data, config.batchSize);
    console.log(`Seeded ${count} records into ${table}`);
  } catch (error) {
    console.error('Error seeding data:', error.message);
  }
}

module.exports = seed;