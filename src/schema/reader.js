const { Client } = require('pg');
const { MongoClient } = require('mongodb');
const mysql = require('mysql2/promise');

async function read(config) {
  if (config.databaseType === 'postgresql') {
    return await readPostgresSchema(config);
  } else if (config.databaseType === 'mongodb') {
    return await readMongoSchema(config);
  } else if (config.databaseType === 'mysql') {
    return await readMySQLSchema(config);
  } else {
    throw new Error('Unsupported database type');
  }
}

async function readPostgresSchema(config) {
  const client = new Client({
    host: config.host,
    port: config.port,
    user: config.username,
    password: config.password,
    database: config.database,
  });

  await client.connect();

  // Get tables
  const tablesRes = await client.query(`
    SELECT table_name
    FROM information_schema.tables
    WHERE table_schema = 'public'
  `);

  const schema = {};

  for (const row of tablesRes.rows) {
    const table = row.table_name;
    const columnsRes = await client.query(`
      SELECT column_name, data_type, is_nullable
      FROM information_schema.columns
      WHERE table_name = $1 AND table_schema = 'public'
      ORDER BY ordinal_position
    `, [table]);

    // Get foreign keys
    const fkRes = await client.query(`
      SELECT kcu.column_name, ccu.table_name AS foreign_table_name, ccu.column_name AS foreign_column_name
      FROM information_schema.table_constraints AS tc
      JOIN information_schema.key_column_usage AS kcu ON tc.constraint_name = kcu.constraint_name
      JOIN information_schema.constraint_column_usage AS ccu ON ccu.constraint_name = tc.constraint_name
      WHERE tc.constraint_type = 'FOREIGN KEY' AND tc.table_name = $1
    `, [table]);

    const fkMap = {};
    fkRes.rows.forEach(fk => {
      fkMap[fk.column_name] = { table: fk.foreign_table_name, column: fk.foreign_column_name };
    });

    schema[table] = columnsRes.rows.map(col => ({
      name: col.column_name,
      type: col.data_type,
      nullable: col.is_nullable === 'YES',
      isForeignKey: !!fkMap[col.column_name],
      references: fkMap[col.column_name]
    }));
  }

  await client.end();
  return schema;
}

async function readMongoSchema(config) {
  // For MongoDB, since schema-less, return empty or require schema in config
  // For simplicity, assume collections with sample fields
  const client = new MongoClient(`mongodb://${config.username}:${config.password}@${config.host}:${config.port}`);
  await client.connect();
  const db = client.db(config.database);
  const collections = await db.listCollections().toArray();

  const schema = {};
  for (const coll of collections) {
    const collection = db.collection(coll.name);
    const sample = await collection.findOne();
    if (sample) {
      const fields = Object.keys(sample).map(key => ({
        name: key,
        type: typeof sample[key],
        nullable: true,
        isForeignKey: false, // Assume no FK in Mongo
        references: null
      }));
      schema[coll.name] = fields;
    } else {
      schema[coll.name] = [];
    }
  }

  await client.close();
  return schema;
}

async function readMySQLSchema(config) {
  const connection = await mysql.createConnection({
    host: config.host,
    port: config.port,
    user: config.username,
    password: config.password,
    database: config.database,
  });

  const [tables] = await connection.execute('SHOW TABLES');
  const tableKey = Object.keys(tables[0])[0];

  const schema = {};

  for (const row of tables) {
    const table = row[tableKey];
    const [columns] = await connection.execute('DESCRIBE ??', [table]);

    // Get foreign keys
    const [fkRows] = await connection.execute(`
      SELECT COLUMN_NAME, REFERENCED_TABLE_NAME, REFERENCED_COLUMN_NAME
      FROM information_schema.KEY_COLUMN_USAGE
      WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ? AND REFERENCED_TABLE_NAME IS NOT NULL
    `, [config.database, table]);

    const fkMap = {};
    fkRows.forEach(fk => {
      fkMap[fk.COLUMN_NAME] = { table: fk.REFERENCED_TABLE_NAME, column: fk.REFERENCED_COLUMN_NAME };
    });

    schema[table] = columns.map(col => ({
      name: col.Field,
      type: col.Type,
      nullable: col.Null === 'YES',
      isForeignKey: !!fkMap[col.Field],
      references: fkMap[col.Field]
    }));
  }

  await connection.end();
  return schema;
}

module.exports = { read };