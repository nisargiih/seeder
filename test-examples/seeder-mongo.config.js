// Test configuration for MongoDB
module.exports = {
  databaseType: 'mongodb',
  host: 'localhost',
  port: 27017,
  username: 'admin',
  password: 'test123',
  database: 'testdb',
  batchSize: 50,
  fields: {
    email: 'internet.email',
    age: () => Math.floor(Math.random() * 50) + 18
  }
};