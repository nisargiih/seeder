const configLoader = require('../config/loader');
const schemaReader = require('../schema/reader');

async function schema() {
  try {
    const config = configLoader.load();
    const schema = await schemaReader.read(config);
    console.log('Database Schema:');
    for (const table in schema) {
      console.log(`\n${table}:`);
      schema[table].forEach(col => {
        console.log(`  ${col.name} (${col.type})`);
      });
    }
  } catch (error) {
    console.error('Error reading schema:', error.message);
  }
}

module.exports = schema;