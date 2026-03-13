const path = require('path');

function load() {
  const configPath = path.join(process.cwd(), 'seeder.config.js');
  try {
    const config = require(configPath);
    return config;
  } catch (error) {
    throw new Error('seeder.config.js not found. Run "smart-seeder init" first.');
  }
}

module.exports = { load };