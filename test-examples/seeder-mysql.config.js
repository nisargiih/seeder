// Test configuration for MySQL
module.exports = {
  databaseType: 'mysql',
  host: 'localhost',
  port: 3306,
  username: 'root',
  password: 'test123',
  database: 'testdb',
  batchSize: 50,
  fields: {
    email: 'internet.email',
    phone: 'phone.number'
  }
};