const fs = require('fs');
const path = require('path');

function init() {
  const configPath = path.join(process.cwd(), 'seeder.config.js');
  if (fs.existsSync(configPath)) {
    console.log('seeder.config.js already exists.');
    return;
  }

  const configContent = `module.exports = {
  databaseType: 'postgresql', // or 'mongodb'
  host: 'localhost',
  port: 5432, // 27017 for mongodb
  username: 'your_username',
  password: 'your_password',
  database: 'your_database',
  batchSize: 100,
  fields: {
    // Custom field generators
    // email: 'email',
    // name: 'name',
    // age: () => Math.floor(Math.random() * 43) + 18
  }
};
`;

  fs.writeFileSync(configPath, configContent);
  console.log('seeder.config.js created. Please edit it with your database credentials.');
}

module.exports = init;