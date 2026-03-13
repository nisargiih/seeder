const configLoader = require('../config/loader');
const databaseWriter = require('../database/writer');

async function reset() {
  try {
    const config = configLoader.load();
    await databaseWriter.reset(config);
    console.log('Database reset successfully.');
  } catch (error) {
    console.error('Error resetting database:', error.message);
  }
}

module.exports = reset;