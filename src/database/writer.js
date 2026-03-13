const { Client } = require('pg');
const { MongoClient } = require('mongodb');
const mysql = require('mysql2/promise');

async function insert(config, table, data, batchSize = 100) {
  if (config.databaseType === 'postgresql') {
    await insertPostgres(config, table, data, batchSize);
  } else if (config.databaseType === 'mongodb') {
    await insertMongo(config, table, data, batchSize);
  } else if (config.databaseType === 'mysql') {
    await insertMySQL(config, table, data, batchSize);
  }
}

async function insertPostgres(config, table, data, batchSize) {
  const client = new Client({
    host: config.host,
    port: config.port,
    user: config.username,
    password: config.password,
    database: config.database,
  });

  await client.connect();

  for (let i = 0; i < data.length; i += batchSize) {
    const batch = data.slice(i, i + batchSize);
    const columns = Object.keys(batch[0]);
    const values = batch.map(record => columns.map(col => record[col]));
    const placeholders = batch.map((_, idx) => `(${columns.map((_, j) => `$${idx * columns.length + j + 1}`).join(', ')})`).join(', ');

    const query = `INSERT INTO ${table} (${columns.join(', ')}) VALUES ${placeholders}`;
    const flatValues = values.flat();
    await client.query(query, flatValues);
  }

  await client.end();
}

async function insertMongo(config, collection, data, batchSize) {
  const client = new MongoClient(`mongodb://${config.username}:${config.password}@${config.host}:${config.port}`);
  await client.connect();
  const db = client.db(config.database);
  const coll = db.collection(collection);

  for (let i = 0; i < data.length; i += batchSize) {
    const batch = data.slice(i, i + batchSize);
    await coll.insertMany(batch);
  }

  await client.close();
}

async function reset(config) {
  if (config.databaseType === 'postgresql') {
    await resetPostgres(config);
  } else if (config.databaseType === 'mongodb') {
    await resetMongo(config);
  } else if (config.databaseType === 'mysql') {
    await resetMySQL(config);
  }
}

async function resetPostgres(config) {
  const client = new Client({
    host: config.host,
    port: config.port,
    user: config.username,
    password: config.password,
    database: config.database,
  });

  await client.connect();

  const tablesRes = await client.query(`
    SELECT table_name
    FROM information_schema.tables
    WHERE table_schema = 'public'
  `);

  for (const row of tablesRes.rows) {
    await client.query(`TRUNCATE TABLE ${row.table_name} CASCADE`);
  }

  await client.end();
}

async function resetMongo(config) {
  const client = new MongoClient(`mongodb://${config.username}:${config.password}@${config.host}:${config.port}`);
  await client.connect();
  const db = client.db(config.database);
  const collections = await db.listCollections().toArray();

  for (const coll of collections) {
    await db.collection(coll.name).deleteMany({});
  }

  await client.close();
}

async function insertMySQL(config, table, data, batchSize) {
  const connection = await mysql.createConnection({
    host: config.host,
    port: config.port,
    user: config.username,
    password: config.password,
    database: config.database,
  });

  for (let i = 0; i < data.length; i += batchSize) {
    const batch = data.slice(i, i + batchSize);
    const columns = Object.keys(batch[0]);
    const values = batch.map(record => columns.map(col => record[col]));
    const placeholders = batch.map(() => `(${columns.map(() => '?').join(', ')})`).join(', ');

    const query = `INSERT INTO ${table} (${columns.join(', ')}) VALUES ${placeholders}`;
    const flatValues = values.flat();
    await connection.execute(query, flatValues);
  }

  await connection.end();
}

async function resetMySQL(config) {
  const connection = await mysql.createConnection({
    host: config.host,
    port: config.port,
    user: config.username,
    password: config.password,
    database: config.database,
  });

  const [tables] = await connection.execute('SHOW TABLES');
  const tableKey = Object.keys(tables[0])[0];

  for (const row of tables) {
    await connection.execute(`TRUNCATE TABLE ${row[tableKey]}`);
  }

  await connection.end();
}

module.exports = { insert, reset };