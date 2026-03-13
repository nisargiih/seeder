// Test configuration for PostgreSQL
module.exports = {
  databaseType: 'postgresql',
  host: 'localhost',
  port: 5432,
  username: 'postgres',
  password: 'test123',
  database: 'testdb',
  batchSize: 50,
  fields: {
    // Test custom field
    email: 'internet.email',
    name: 'person.fullName'
  }
};