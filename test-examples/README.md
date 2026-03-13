# Example Project Structure

This directory contains example configurations and test scripts for Smart Seeder.

## Files Included:

- `test-script.sh` - Automated testing script for basic CLI functionality
- `seeder-postgres.config.js` - Example PostgreSQL configuration
- `seeder-mysql.config.js` - Example MySQL configuration
- `seeder-mongo.config.js` - Example MongoDB configuration

## Quick Test Commands:

```bash
# Run automated tests
./test-script.sh

# Test with PostgreSQL
cp seeder-postgres.config.js ../seeder.config.js
cd ..
smart-seeder schema

# Test with MySQL
cp test-examples/seeder-mysql.config.js seeder.config.js
smart-seeder schema

# Test with MongoDB
cp test-examples/seeder-mongo.config.js seeder.config.js
smart-seeder schema
```

## Database Setup Examples:

### PostgreSQL (Local Installation):
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
sudo -u postgres createdb testdb

# macOS
brew install postgresql
brew services start postgresql
createdb testdb

# Windows: Download installer from postgresql.org
```

### MySQL (Local Installation):
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install mysql-server
sudo systemctl start mysql
sudo mysql_secure_installation

# macOS
brew install mysql
brew services start mysql

# Windows: Download installer from mysql.com
```

### MongoDB (Local Installation):
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install mongodb
sudo systemctl start mongodb

# macOS
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community

# Windows: Download installer from mongodb.com
```

## Example Schema for Testing:

```sql
-- PostgreSQL/MySQL
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100) UNIQUE,
  age INTEGER,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE posts (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  title VARCHAR(200),
  content TEXT,
  published_at TIMESTAMP DEFAULT NOW()
);
```

After setting up your database and running the schema creation, you can test seeding:

```bash
smart-seeder seed users 10
smart-seeder seed posts 25
```