# 🚀 Smart Seeder - Getting Started Guide

Welcome! This guide will walk you through your first experience with Smart Seeder in **5 simple steps**.

## Step 1: Install Smart Seeder

Choose one of these installation methods:

### Option A: Global Installation (Recommended)
```bash
npm install -g smart-seeder
```

### Option B: Use with npx (No Installation)
```bash
npx smart-seeder --help
```

**Expected Output:**
```
Usage: smart-seeder [options] [command]

CLI tool for generating realistic test data for databases

Options:
  -V, --version   output the version number
  -h, --help      display help for command

Commands:
  init            Initialize the seeder configuration
  seed <table> <count>  Generate and insert seed data for a table
  reset           Reset database content
  schema          Display database schema
  help [command]  display help for command
```

## Step 2: Set Up a Database

Choose your preferred database and install it locally:

### PostgreSQL Setup

**Windows:**
- Download from: https://www.postgresql.org/download/windows/
- Run the installer and follow the setup wizard
- Remember your password!

**macOS:**
```bash
brew install postgresql
brew services start postgresql
createdb testdb
```

**Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
sudo -u postgres createdb testdb
```

### MySQL Setup

**Windows:**
- Download from: https://dev.mysql.com/downloads/mysql/
- Run the installer and follow the setup wizard

**macOS:**
```bash
brew install mysql
brew services start mysql
mysql -u root -p
CREATE DATABASE testdb;
```

**Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install mysql-server
sudo systemctl start mysql
sudo mysql_secure_installation
mysql -u root -p
CREATE DATABASE testdb;
```

### MongoDB Setup

**Windows:**
- Download from: https://www.mongodb.com/try/download/community
- Run the installer and follow the setup wizard

**macOS:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install mongodb
sudo systemctl start mongodb
```

## Step 3: Create Database Tables

Connect to your database and create test tables:

### PostgreSQL
```bash
# Connect to database
psql -U postgres -d testdb

# Run this SQL:
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  age INTEGER,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE posts (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  title VARCHAR(200) NOT NULL,
  content TEXT,
  published_at TIMESTAMP DEFAULT NOW()
);

\q
```

### MySQL
```bash
# Connect to database
mysql -u root -p testdb

# Run this SQL:
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  age INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE posts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  title VARCHAR(200) NOT NULL,
  content TEXT,
  published_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

EXIT;
```

### MongoDB
MongoDB is schema-less, so no table creation needed! Just make sure the database exists.

## Step 4: Configure Smart Seeder

```bash
# Create a new directory for your project
mkdir smart-seeder-test
cd smart-seeder-test

# Initialize Smart Seeder configuration
smart-seeder init
```

Edit the created `seeder.config.js` file:

### PostgreSQL Config
```javascript
module.exports = {
  databaseType: 'postgresql',
  host: 'localhost',
  port: 5432,
  username: 'postgres',
  password: 'your_password_here',
  database: 'testdb',
  batchSize: 100,
  fields: {
    // Custom examples (optional)
    age: () => Math.floor(Math.random() * 50) + 18,  // 18-67 years old
    title: 'lorem.sentence'  // Use Faker.js
  }
};
```

### MySQL Config
```javascript
module.exports = {
  databaseType: 'mysql',
  host: 'localhost',
  port: 3306,
  username: 'root',
  password: 'your_password_here',
  database: 'testdb',
  batchSize: 100,
  fields: {
    age: () => Math.floor(Math.random() * 50) + 18,
    title: 'lorem.sentence'
  }
};
```

### MongoDB Config
```javascript
module.exports = {
  databaseType: 'mongodb',
  host: 'localhost',
  port: 27017,
  username: '',  // Leave empty if no auth
  password: '',  // Leave empty if no auth
  database: 'testdb',
  batchSize: 100,
  fields: {
    age: () => Math.floor(Math.random() * 50) + 18,
    title: 'lorem.sentence'
  }
};
```

## Step 5: Generate Test Data

```bash
# First, let's see the database schema
smart-seeder schema
```

**Expected Output (PostgreSQL/MySQL):**
```
Database Schema:

users:
  id (integer/serial)
  name (character varying/varchar)
  email (character varying/varchar)
  age (integer/int)
  created_at (timestamp/datetime)

posts:
  id (integer/serial)
  user_id (integer/int) -> users.id
  title (character varying/varchar)
  content (text)
  published_at (timestamp/datetime)
```

**Expected Output (MongoDB):**
```
Database Schema:

users:
  _id (object)
  name (string)
  email (string)
  age (number)
  created_at (date)

posts:
  _id (object)
  user_id (string)
  title (string)
  content (string)
  published_at (date)
```

```bash
# Generate 5 users
smart-seeder seed users 5
```

**Expected Output:**
```
Seeded 5 records into users
```

```bash
# Generate 10 posts (Smart Seeder will create users if needed)
smart-seeder seed posts 10
```

**Expected Output:**
```
Seeded 10 records into posts
```

## Step 6: Verify Your Data

### PostgreSQL/MySQL Verification
```bash
# Connect and check users
psql -U postgres -d testdb -c "SELECT id, name, email, age FROM users LIMIT 3;"

# Or for MySQL:
mysql -u root -p testdb -e "SELECT id, name, email, age FROM users LIMIT 3;"
```

**Expected Output:**
```
 id |       name        |         email          | age
----+-------------------+------------------------+-----
  1 | John Doe         | john.doe@example.com   |  28
  2 | Jane Smith       | jane.smith@example.com |  34
  3 | Bob Johnson      | bob.johnson@example.com|  42
```

```bash
# Check posts
psql -U postgres -d testdb -c "SELECT id, user_id, title FROM posts LIMIT 3;"

# Or for MySQL:
mysql -u root -p testdb -e "SELECT id, user_id, title FROM posts LIMIT 3;"
```

### MongoDB Verification
```bash
# Connect to MongoDB
mongosh testdb

# Check users
db.users.find().limit(3).pretty()

# Check posts
db.posts.find().limit(3).pretty()

# Exit
exit
```

## 🎉 Congratulations!

You've successfully:
- ✅ Installed Smart Seeder
- ✅ Set up a local database
- ✅ Created database schema
- ✅ Configured Smart Seeder
- ✅ Generated realistic test data
- ✅ Verified the data was created correctly

## Next Steps

- Try different data types and custom generators
- Experiment with different database sizes
- Test with other database types
- Integrate into your development workflow

## Clean Up (Optional)

When you're done testing:

```bash
# Remove test directory
cd ..
rm -rf smart-seeder-test

# Optional: Drop test database
# PostgreSQL: dropdb testdb
# MySQL: mysql -u root -p -e "DROP DATABASE testdb;"
# MongoDB: mongosh --eval "db.dropDatabase()"
```

## Need Help?

- 📖 [Full Documentation](../README.md)
- 🐛 [Report Issues](https://github.com/yourusername/smart-seeder/issues)
- 💬 [Discussions](https://github.com/yourusername/smart-seeder/discussions)

**Happy seeding! 🌱**