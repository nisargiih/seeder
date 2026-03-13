# Smart Seeder 📊

> **Generate realistic test data for your databases in seconds!**

Smart Seeder is a powerful command-line tool that helps developers, testers, and startups quickly populate databases with meaningful fake data. It automatically detects database schemas, handles foreign key relationships, and generates realistic data using the popular Faker.js library.

## ✨ What Makes Smart Seeder Special?

- 🚀 **3 Database Support**: PostgreSQL, MySQL, and MongoDB
- 🔗 **Smart Relationships**: Automatically handles foreign keys and dependencies
- 🎯 **Realistic Data**: Uses Faker.js for lifelike test data
- ⚡ **Batch Processing**: Optimized for performance with large datasets
- 🎨 **Customizable**: Override any field with custom generators
- 🛠️ **Developer Friendly**: Simple CLI with comprehensive options

## 📋 Table of Contents

- [🚀 Quick Start (5 minutes)](#-quick-start-5-minutes)
- [📦 Installation](#-installation)
- [⚙️ Configuration](#️-configuration)
- [💻 Commands Guide](#-commands-guide)
- [📚 Complete Examples](#-complete-examples)
- [🔧 Advanced Features](#-advanced-features)
- [❓ FAQ & Troubleshooting](#-faq--troubleshooting)
- [📖 API Reference](#-api-reference)
- [🤝 Contributing](#-contributing)
- [📚 Additional Resources](#-additional-resources)

---

## 🚀 Quick Start (5 minutes)

### Step 1: Install Smart Seeder

```bash
# Install globally (recommended)
npm install -g smart-seeder

# Or use with npx (no installation needed)
npx smart-seeder --help
```

### Step 2: Set Up Your Database

Install your preferred database locally:

**PostgreSQL:**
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

**MySQL:**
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

**MongoDB:**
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

### Step 3: Create Your Database Schema

**Example PostgreSQL Schema:**
```sql
-- Connect to your database and run:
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

CREATE TABLE comments (
  id SERIAL PRIMARY KEY,
  post_id INTEGER REFERENCES posts(id),
  user_id INTEGER REFERENCES users(id),
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Step 4: Initialize Smart Seeder

```bash
# Create a new project directory
mkdir my-test-project
cd my-test-project

# Initialize configuration
smart-seeder init
```

This creates a `seeder.config.js` file. Edit it with your database details:

```javascript
module.exports = {
  databaseType: 'postgresql',  // Change to 'mysql' or 'mongodb'
  host: 'localhost',
  port: 5432,                  // 3306 for MySQL, 27017 for MongoDB
  username: 'postgres',        // Your database username
  password: 'mypassword',      // Your database password
  database: 'testdb',          // Your database name
  batchSize: 100,              // Records per batch (adjust for performance)
  fields: {}                   // Custom field generators (optional)
};
```

### Step 5: Generate Test Data

```bash
# See your database schema
smart-seeder schema

# Generate 50 users
smart-seeder seed users 50

# Generate 200 posts (automatically creates required users first)
smart-seeder seed posts 200

# Generate 500 comments (handles both user_id and post_id relationships)
smart-seeder seed comments 500
```

### Step 6: Verify Your Data

```bash
# Check if data was created (example for PostgreSQL)
psql -h localhost -U postgres -d testdb -c "SELECT COUNT(*) FROM users;"
psql -h localhost -U postgres -d testdb -c "SELECT * FROM users LIMIT 5;"
```

**Expected Output:**
```
 count
-------
    50
(1 row)

 id |       name        |         email          | age |         created_at
----+-------------------+------------------------+-----+----------------------------
  1 | John Doe         | john.doe@example.com   |  28 | 2024-01-15 10:30:00.123456
  2 | Jane Smith       | jane.smith@example.com |  34 | 2024-01-15 10:30:00.234567
  3 | Bob Johnson      | bob.johnson@example.com|  42 | 2024-01-15 10:30:00.345678
...
```

### Step 7: Clean Up (Optional)

```bash
# Reset all data
smart-seeder reset
```

**🎉 Congratulations!** You've successfully generated test data for your database in under 5 minutes!

---

## 📦 Installation

### Method 1: Global Installation (Recommended)

Install once, use everywhere:

```bash
npm install -g smart-seeder

# Verify installation
smart-seeder --version
# Output: 1.0.0
```

### Method 2: Local Project Installation

Install per project:

```bash
cd your-project
npm install --save-dev smart-seeder

# Use locally
npx smart-seeder --help
```

### Method 3: Direct Usage (No Installation)

Use without installing:

```bash
# Run any command
npx smart-seeder --help
npx smart-seeder init
npx smart-seeder schema
```

### System Requirements

- **Node.js**: Version 18.0.0 or higher
- **Database**: One of:
  - PostgreSQL 9.5+
  - MySQL 5.7+
  - MongoDB 4.0+
- **Memory**: At least 512MB RAM
- **Storage**: Depends on data size (1000 records ≈ 1MB)

---

## ⚙️ Configuration

### Basic Configuration File

After running `smart-seeder init`, you'll get a `seeder.config.js` file:

```javascript
module.exports = {
  // Database connection settings
  databaseType: 'postgresql',  // 'postgresql', 'mysql', or 'mongodb'
  host: 'localhost',
  port: 5432,                  // Default ports: PG=5432, MySQL=3306, MongoDB=27017
  username: 'your_username',
  password: 'your_password',
  database: 'your_database',

  // Performance settings
  batchSize: 100,              // Records inserted per batch (1-1000 recommended)

  // Custom field generators (optional)
  fields: {}
};
```

### Database-Specific Configurations

#### PostgreSQL Configuration
```javascript
module.exports = {
  databaseType: 'postgresql',
  host: 'localhost',
  port: 5432,
  username: 'postgres',
  password: 'secure_password',
  database: 'myapp_db',
  batchSize: 100
};
```

#### MySQL Configuration
```javascript
module.exports = {
  databaseType: 'mysql',
  host: 'localhost',
  port: 3306,
  username: 'root',
  password: 'secure_password',
  database: 'myapp_db',
  batchSize: 100
};
```

#### MongoDB Configuration
```javascript
module.exports = {
  databaseType: 'mongodb',
  host: 'localhost',
  port: 27017,
  username: 'admin',
  password: 'secure_password',
  database: 'myapp_db',
  batchSize: 100
};
```

### Custom Field Generators

Override default data generation:

```javascript
module.exports = {
  // ... other config
  fields: {
    // Use specific Faker methods
    email: 'internet.email',
    name: 'person.fullName',
    phone: 'phone.number',

    // Custom functions
    age: () => Math.floor(Math.random() * 50) + 18,  // 18-67 years old
    status: () => ['active', 'inactive', 'pending'][Math.floor(Math.random() * 3)],
    user_id: () => Math.floor(Math.random() * 1000) + 1,  // For foreign keys

    // Complex custom data
    metadata: () => ({
      created_by: 'system',
      version: '1.0',
      tags: ['test', 'generated']
    }),

    // Conditional data
    is_admin: () => Math.random() < 0.1  // 10% chance of being admin
  }
};
```

### Environment Variables

For security, use environment variables:

```javascript
module.exports = {
  databaseType: process.env.DB_TYPE || 'postgresql',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT) || 5432,
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  batchSize: 100
};
```

Set environment variables:
```bash
export DB_TYPE=postgresql
export DB_HOST=localhost
export DB_PORT=5432
export DB_USER=myuser
export DB_PASSWORD=mypassword
export DB_NAME=myapp_db
```

---

## 💻 Commands Guide

### `smart-seeder init`

**Purpose**: Create initial configuration file

```bash
smart-seeder init
```

**What it does**:
- Creates `seeder.config.js` in current directory
- Pre-fills with default configuration
- Overwrites existing file (backup first!)

**Example Output**:
```
seeder.config.js created. Please edit it with your database credentials.
```

### `smart-seeder schema`

**Purpose**: Display database structure

```bash
smart-seeder schema
```

**What it shows**:
- All tables/collections
- Column names and types
- Foreign key relationships
- Nullable constraints

**Example Output**:
```
Database Schema:

users:
  id (integer) - Primary Key
  name (character varying) - NOT NULL
  email (character varying) - UNIQUE, NOT NULL
  age (integer) - NULL
  created_at (timestamp) - NOT NULL

posts:
  id (integer) - Primary Key
  user_id (integer) -> users.id - NOT NULL
  title (character varying) - NOT NULL
  content (text) - NULL
  published_at (timestamp) - NOT NULL
```

### `smart-seeder seed <table> <count>`

**Purpose**: Generate and insert test data

```bash
# Basic usage
smart-seeder seed users 100

# With custom count
smart-seeder seed products 500
smart-seeder seed orders 1000
```

**Parameters**:
- `table`: Table/collection name (case-sensitive)
- `count`: Number of records to generate (1-1000000)

**Smart Features**:
- Automatically seeds related tables first
- Respects foreign key constraints
- Uses appropriate data types
- Shows progress for large datasets

**Example Output**:
```
Seeded 25 records into categories
Seeded 100 records into users
Seeded 500 records into products
```

### `smart-seeder reset`

**Purpose**: Clear all data from database

```bash
smart-seeder reset
```

**What it does**:
- PostgreSQL: `TRUNCATE CASCADE` all tables
- MySQL: `TRUNCATE` all tables
- MongoDB: `deleteMany({})` on all collections

**⚠️ Warning**: This permanently deletes ALL data!

**Example Output**:
```
Database reset successfully.
```

### Command Summary

| Command | Description | Example |
|---------|-------------|---------|
| `init` | Create config file | `smart-seeder init` |
| `schema` | Show database structure | `smart-seeder schema` |
| `seed <table> <count>` | Generate test data | `smart-seeder seed users 100` |
| `reset` | Clear all data | `smart-seeder reset` |

---

## 📚 Complete Examples

### Example 1: E-commerce Database

**Database Schema**:
```sql
-- PostgreSQL
CREATE TABLE categories (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT
);

CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  category_id INTEGER REFERENCES categories(id),
  name VARCHAR(200) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  stock_quantity INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE customers (
  id SERIAL PRIMARY KEY,
  first_name VARCHAR(50) NOT NULL,
  last_name VARCHAR(50) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  phone VARCHAR(20),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  customer_id INTEGER REFERENCES customers(id),
  order_date TIMESTAMP DEFAULT NOW(),
  total_amount DECIMAL(10,2) NOT NULL,
  status VARCHAR(20) DEFAULT 'pending'
);

CREATE TABLE order_items (
  id SERIAL PRIMARY KEY,
  order_id INTEGER REFERENCES orders(id),
  product_id INTEGER REFERENCES products(id),
  quantity INTEGER NOT NULL,
  unit_price DECIMAL(10,2) NOT NULL
);
```

**Seeder Configuration**:
```javascript
module.exports = {
  databaseType: 'postgresql',
  host: 'localhost',
  port: 5432,
  username: 'postgres',
  password: 'mypassword',
  database: 'ecommerce_db',
  batchSize: 200,
  fields: {
    // Custom product prices
    price: () => Math.floor(Math.random() * 500) + 10,  // $10-$510
    stock_quantity: () => Math.floor(Math.random() * 1000) + 1,  // 1-1000

    // Custom order status
    status: () => ['pending', 'processing', 'shipped', 'delivered'][Math.floor(Math.random() * 4)],

    // Custom order totals
    total_amount: () => Math.floor(Math.random() * 1000) + 50,  // $50-$1050

    // Custom quantities
    quantity: () => Math.floor(Math.random() * 5) + 1  // 1-5 items
  }
};
```

**Seeding Commands**:
```bash
# Step 1: Seed base data first
smart-seeder seed categories 10

# Step 2: Seed products (depends on categories)
smart-seeder seed products 100

# Step 3: Seed customers (no dependencies)
smart-seeder seed customers 50

# Step 4: Seed orders (depends on customers)
smart-seeder seed orders 200

# Step 5: Seed order items (depends on orders and products)
smart-seeder seed order_items 500
```

**Verification**:
```bash
# Check record counts
psql -h localhost -U postgres -d ecommerce_db -c "
SELECT 'categories' as table_name, COUNT(*) as count FROM categories
UNION ALL
SELECT 'products', COUNT(*) FROM products
UNION ALL
SELECT 'customers', COUNT(*) FROM customers
UNION ALL
SELECT 'orders', COUNT(*) FROM orders
UNION ALL
SELECT 'order_items', COUNT(*) FROM order_items;"

# Sample output:
#  table_name  | count
# -------------+-------
#  categories  |    10
#  products    |   100
#  customers   |    50
#  orders      |   200
#  order_items |   500
```

### Example 2: Blog Platform

**MongoDB Configuration**:
```javascript
module.exports = {
  databaseType: 'mongodb',
  host: 'localhost',
  port: 27017,
  username: 'admin',
  password: 'mypassword',
  database: 'blog_db',
  batchSize: 100,
  fields: {
    // Custom blog post data
    title: () => faker.lorem.sentence({ min: 3, max: 8 }),
    content: () => faker.lorem.paragraphs(3),
    tags: () => Array.from({length: Math.floor(Math.random() * 5) + 1}, () => faker.lorem.word()),
    views: () => Math.floor(Math.random() * 10000),
    likes: () => Math.floor(Math.random() * 500),

    // Custom user data
    bio: () => faker.lorem.sentences(2),
    avatar: 'image.avatar',
    website: 'internet.url'
  }
};
```

**Seeding**:
```bash
smart-seeder seed users 20
smart-seeder seed posts 100
smart-seeder seed comments 300
```

### Example 3: SaaS Application

**MySQL with Complex Relationships**:
```javascript
module.exports = {
  databaseType: 'mysql',
  host: 'localhost',
  port: 3306,
  username: 'root',
  password: 'mypassword',
  database: 'saas_app',
  batchSize: 150,
  fields: {
    // Company data
    company_size: () => ['startup', 'small', 'medium', 'enterprise'][Math.floor(Math.random() * 4)],
    monthly_revenue: () => Math.floor(Math.random() * 100000) + 1000,

    // Subscription data
    plan_type: () => ['free', 'basic', 'pro', 'enterprise'][Math.floor(Math.random() * 4)],
    billing_cycle: () => ['monthly', 'yearly'][Math.floor(Math.random() * 2)],
    trial_ends_at: () => faker.date.future({ years: 1 }),

    // User roles
    role: () => ['admin', 'manager', 'user', 'viewer'][Math.floor(Math.random() * 4)]
  }
};
```

---

## 🔧 Advanced Features

### Performance Optimization

**Batch Size Tuning**:
```javascript
module.exports = {
  // For small datasets
  batchSize: 50,

  // For large datasets (recommended)
  batchSize: 500,

  // For very large datasets
  batchSize: 1000
};
```

**Memory Considerations**:
- Large batch sizes use more memory
- Monitor system resources for datasets > 100k records
- Consider splitting large seeds into multiple commands

### Custom Data Generators

**Advanced Custom Functions**:

```javascript
module.exports = {
  fields: {
    // Sequential IDs
    custom_id: (() => {
      let counter = 1000;
      return () => counter++;
    })(),

    // Weighted random selection
    priority: () => {
      const weights = { low: 50, medium: 30, high: 20 };
      const random = Math.random() * 100;
      let sum = 0;
      for (const [key, weight] of Object.entries(weights)) {
        sum += weight;
        if (random <= sum) return key;
      }
      return 'low';
    },

    // Realistic email domains
    business_email: () => {
      const domains = ['company.com', 'business.org', 'corp.net', 'inc.co'];
      const name = faker.person.firstName().toLowerCase();
      const domain = domains[Math.floor(Math.random() * domains.length)];
      return `${name}@${domain}`;
    },

    // JSON data
    settings: () => ({
      theme: ['light', 'dark'][Math.floor(Math.random() * 2)],
      notifications: faker.datatype.boolean(),
      language: ['en', 'es', 'fr', 'de'][Math.floor(Math.random() * 4)]
    }),

    // Date ranges
    birth_date: () => faker.date.birthdate({ min: 18, max: 80, mode: 'age' }),
    future_date: () => faker.date.future({ years: 2 })
  }
};
```

### Integration with Development Workflow

**Package.json Scripts**:
```json
{
  "scripts": {
    "db:seed": "smart-seeder seed",
    "db:reset": "smart-seeder reset",
    "db:seed:all": "smart-seeder reset && smart-seeder seed users 10 && smart-seeder seed posts 50 && smart-seeder seed comments 100",
    "db:schema": "smart-seeder schema",
    "test:setup": "smart-seeder reset && smart-seeder seed users 5 && smart-seeder seed posts 20"
  }
}
```

**Usage**:
```bash
npm run db:seed users 50
npm run db:reset
npm run db:seed:all
npm run test:setup
```

### CI/CD Integration

**GitHub Actions Example**:
```yaml
name: Test Database Seeding
on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:13
        env:
          POSTGRES_PASSWORD: test
          POSTGRES_DB: testdb
        ports:
          - 5432:5432

    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'

      - name: Install Smart Seeder
        run: npm install -g smart-seeder

      - name: Setup test database
        run: |
          psql -h localhost -U postgres -d testdb -c "
            CREATE TABLE users (id SERIAL PRIMARY KEY, name VARCHAR(100), email VARCHAR(100));
            CREATE TABLE posts (id SERIAL PRIMARY KEY, user_id INTEGER REFERENCES users(id), title VARCHAR(200));
          "

      - name: Test seeding
        run: |
          smart-seeder init
          # Configure for test database
          smart-seeder seed users 10
          smart-seeder seed posts 20
          smart-seeder schema
```

---

## ❓ FAQ & Troubleshooting

### Common Issues

**❌ "seeder.config.js not found"**
```
Solution: Run 'smart-seeder init' first
```

**❌ "Connection refused" or "Can't connect to database"**
```
Check:
1. Database service is running (check system services)
2. Correct host/port in config
3. Correct username/password
4. Database exists
5. Firewall allows connections

Test connection manually:
# PostgreSQL
psql -h localhost -U username -d database

# MySQL
mysql -h localhost -u username -p database

# MongoDB
mongosh --username username --password password localhost/database
```

# MongoDB
mongosh mongodb://username:password@localhost:27017/database
```

**❌ "Table 'X' not found"**
```
Check:
1. Table name spelling (case-sensitive)
2. You're in the right database
3. Table exists: smart-seeder schema
```

**❌ "Foreign key constraint violation"**
```
Smart Seeder handles this automatically. If you get this error:
1. Seed dependent tables first manually
2. Check your schema relationships
3. Use smaller batch sizes
```

**❌ "Out of memory" for large datasets**
```
Solutions:
1. Reduce batchSize in config (try 50)
2. Seed in smaller chunks
3. Increase system memory
4. Use --max-old-space-size=4096 with Node.js
```

### Performance Issues

**Slow seeding with large datasets:**
```javascript
// Optimize config
module.exports = {
  batchSize: 500,  // Larger batches for speed
  // ... other config
};
```

**Database connection timeouts:**
```javascript
module.exports = {
  // Add connection options
  connectionTimeoutMillis: 60000,
  query_timeout: 60000,
  // ... other config
};
```

### Data Quality Issues

**Unrealistic data:**
```javascript
module.exports = {
  fields: {
    // Override with more realistic data
    age: () => Math.floor(Math.random() * 50) + 18,
    email: 'internet.email',
    phone: 'phone.number'
  }
};
```

**Missing foreign key relationships:**
```
Smart Seeder automatically handles this. The order should be:
1. Parent tables first (users, categories)
2. Child tables second (posts, products)
```

### Platform-Specific Issues

**Windows Issues:**
- Use Git Bash or WSL for better compatibility
- Check file permissions
- Use forward slashes in paths

**macOS Issues:**
- Install PostgreSQL/MySQL via Homebrew
- Check if services are running: `brew services list`

**Linux Issues:**
- Check database service status: `sudo systemctl status postgresql`
- Verify user permissions in pg_hba.conf

### Getting Help

**Debug Mode:**
```bash
# Enable verbose logging
DEBUG=* smart-seeder schema

# Check Node.js version
node --version

# Check npm version
npm --version
```

**Community Support:**
- 📖 [Documentation](https://github.com/yourusername/smart-seeder)
- 🐛 [Issue Tracker](https://github.com/yourusername/smart-seeder/issues)
- 💬 [Discussions](https://github.com/yourusername/smart-seeder/discussions)

---

## 📖 API Reference

### Programmatic Usage

```javascript
const { program } = require('smart-seeder');

// Access the commander program
program.parse(['seed', 'users', '100']);

// Or create your own interface
const seeder = require('smart-seeder');
seeder.program
  .command('my-custom-seed')
  .action(() => {
    // Your custom logic
  });
```

### Configuration Object

```typescript
interface SeederConfig {
  databaseType: 'postgresql' | 'mysql' | 'mongodb';
  host: string;
  port: number;
  username: string;
  password: string;
  database: string;
  batchSize?: number;  // Default: 100
  fields?: Record<string, string | Function>;
}
```

### Available Faker Methods

Common Faker.js methods you can use in `fields`:

```javascript
fields: {
  // Person
  name: 'person.fullName',
  firstName: 'person.firstName',
  lastName: 'person.lastName',

  // Internet
  email: 'internet.email',
  username: 'internet.username',
  url: 'internet.url',
  password: 'internet.password',

  // Address
  address: 'location.streetAddress',
  city: 'location.city',
  country: 'location.country',
  zipCode: 'location.zipCode',

  // Company
  company: 'company.name',
  jobTitle: 'person.jobTitle',

  // Text
  sentence: 'lorem.sentence',
  paragraph: 'lorem.paragraph',
  words: 'lorem.words',

  // Numbers
  number: 'number.int',  // Use with options: number.int({ min: 1, max: 100 })

  // Date/Time
  date: 'date.past',
  futureDate: 'date.future',
  birthdate: 'date.birthdate',

  // Other
  phone: 'phone.number',
  avatar: 'image.avatar',
  color: 'color.human'
}
```

---

## 📚 Additional Resources

### 📖 Documentation Files

- **[GETTING_STARTED.md](GETTING_STARTED.md)** - Step-by-step beginner's guide (5 minutes)
- **[test-examples/README.md](test-examples/README.md)** - Testing examples and configurations
- **[test-examples/test-script.sh](test-examples/test-script.sh)** - Automated testing script

### 🛠️ Example Configurations

Ready-to-use configuration files in `test-examples/`:

- `seeder-postgres.config.js` - PostgreSQL configuration
- `seeder-mysql.config.js` - MySQL configuration
- `seeder-mongo.config.js` - MongoDB configuration

### 🔗 Useful Links

- [Faker.js Documentation](https://fakerjs.dev/api/) - All available data generators
- [PostgreSQL Documentation](https://www.postgresql.org/docs/) - Database setup and SQL reference
- [MySQL Documentation](https://dev.mysql.com/doc/) - Database setup and SQL reference
- [MongoDB Documentation](https://docs.mongodb.com/) - Database setup and queries

### 📊 Database Setup Quick Reference

#### PostgreSQL
```bash
# Install
sudo apt-get install postgresql postgresql-contrib  # Ubuntu/Debian
brew install postgresql                            # macOS

# Start service
sudo systemctl start postgresql  # Linux
brew services start postgresql   # macOS

# Create database
createdb mydatabase
psql -c "CREATE USER myuser WITH PASSWORD 'mypass';"
psql -c "GRANT ALL PRIVILEGES ON DATABASE mydatabase TO myuser;"
```

#### MySQL
```bash
# Install
sudo apt-get install mysql-server  # Ubuntu/Debian
brew install mysql                 # macOS

# Start service
sudo systemctl start mysql  # Linux
brew services start mysql   # macOS

# Secure installation
sudo mysql_secure_installation

# Create database
mysql -u root -p
CREATE DATABASE mydatabase;
CREATE USER 'myuser'@'localhost' IDENTIFIED BY 'mypass';
GRANT ALL PRIVILEGES ON mydatabase.* TO 'myuser'@'localhost';
```

#### MongoDB
```bash
# Install
# Ubuntu/Debian
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
sudo apt-get update && sudo apt-get install -y mongodb-org

# macOS
brew tap mongodb/brew
brew install mongodb-community

# Start service
sudo systemctl start mongod  # Linux
brew services start mongodb-community  # macOS

# Create user
mongosh
use admin
db.createUser({user: "myuser", pwd: "mypass", roles: ["readWriteAnyDatabase"]})
```

### 🎯 Common Workflows

#### Development Setup
```bash
# 1. Install Smart Seeder
npm install -g smart-seeder

# 2. Set up local database
# (Use the installation instructions from Step 2 above)

# 3. Create project
mkdir my-project && cd my-project
smart-seeder init

# 4. Configure (edit seeder.config.js)
# 5. Create database schema
# 6. Seed data: smart-seeder seed users 100
```

#### Testing Setup
```bash
# Set up local test database
# (Use the installation instructions from Step 2 above)

# Run test script
cd /path/to/smart-seeder/test-examples
./test-script.sh
```

#### CI/CD Integration
```yaml
# .github/workflows/test.yml
name: Test Database Seeding
on: [push]

jobs:
  test:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:13
        env:
          POSTGRES_PASSWORD: test
        ports:
          - 5432:5432
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install -g smart-seeder
      - run: smart-seeder init
      - run: smart-seeder seed users 10
```

---

## 🙏 Acknowledgments

- [Faker.js](https://fakerjs.dev/) - For realistic data generation
- [Commander.js](https://github.com/tj/commander.js) - For CLI interface
- [PostgreSQL](https://www.postgresql.org/) - Database support
- [MySQL](https://www.mysql.com/) - Database support
- [MongoDB](https://www.mongodb.com/) - Database support

---

**Happy Seeding! 🎉**

Have questions? [Open an issue](https://github.com/yourusername/smart-seeder/issues) or [start a discussion](https://github.com/yourusername/smart-seeder/discussions).

## Configuration

The `seeder.config.js` file contains all necessary settings for database connection and data generation.

### Basic Configuration

```javascript
module.exports = {
  databaseType: 'postgresql', // 'postgresql', 'mysql', or 'mongodb'
  host: 'localhost',
  port: 5432, // 3306 for MySQL, 27017 for MongoDB
  username: 'your_username',
  password: 'your_password',
  database: 'your_database',
  batchSize: 100, // Number of records to insert per batch
  fields: {} // Custom field generators
};
```

### Configuration Options

| Option | Type | Description | Default |
|--------|------|-------------|---------|
| `databaseType` | string | Database type: 'postgresql', 'mysql', or 'mongodb' | Required |
| `host` | string | Database host | 'localhost' |
| `port` | number | Database port | 5432 (PG) / 27017 (Mongo) |
| `username` | string | Database username | Required |
| `password` | string | Database password | Required |
| `database` | string | Database name | Required |
| `batchSize` | number | Records per batch insertion | 100 |
| `fields` | object | Custom field generators | {} |

### Custom Field Generators

Override default data generation for specific fields:

```javascript
module.exports = {
  // ... other config
  fields: {
    email: 'internet.email', // Use specific Faker method
    name: 'person.fullName',
    age: () => Math.floor(Math.random() * 43) + 18, // Custom function
    status: () => ['active', 'inactive', 'pending'][Math.floor(Math.random() * 3)], // Random from array
    created_at: 'date.past' // Use Faker date
  }
};
```

Available Faker methods: See [Faker.js documentation](https://fakerjs.dev/api/).

## Commands

### `smart-seeder init`

Initialize the configuration file.

```bash
smart-seeder init
```

Creates `seeder.config.js` in the current directory if it doesn't exist.

### `smart-seeder schema`

Display the database schema.

```bash
smart-seeder schema
```

Output example:
```
Database Schema:

users:
  id (integer)
  name (character varying)
  email (character varying)
  age (integer)
  created_at (timestamp without time zone)

orders:
  id (integer)
  user_id (integer) -> users.id
  product (character varying)
  amount (numeric)
  order_date (date)
```

### `smart-seeder seed <table> <count>`

Generate and insert seed data.

```bash
smart-seeder seed users 50
smart-seeder seed orders 200
```

- `<table>`: Table/collection name
- `<count>`: Number of records to generate

Automatically handles foreign key relationships by seeding dependent tables first.

### `smart-seeder reset`

Reset database content.

```bash
smart-seeder reset
```

- PostgreSQL: Truncates all tables with CASCADE
- MongoDB: Deletes all documents from all collections

## Examples

### Example 1: Basic PostgreSQL Setup

1. Create a PostgreSQL database:
   ```sql
   CREATE DATABASE testdb;
   CREATE TABLE users (
     id SERIAL PRIMARY KEY,
     name VARCHAR(100),
     email VARCHAR(100) UNIQUE,
     age INTEGER,
     created_at TIMESTAMP DEFAULT NOW()
   );
   CREATE TABLE orders (
     id SERIAL PRIMARY KEY,
     user_id INTEGER REFERENCES users(id),
     product VARCHAR(100),
     amount DECIMAL(10,2),
     order_date DATE
   );
   ```

2. Initialize and configure:
   ```bash
   npx smart-seeder init
   # Edit seeder.config.js with your PG credentials
   ```

3. Seed data:
   ```bash
   npx smart-seeder seed users 10
   npx smart-seeder seed orders 50
   ```

### Example 2: MySQL Setup

1. Create a MySQL database:
   ```sql
   CREATE DATABASE testdb;
   USE testdb;
   CREATE TABLE users (
     id INT AUTO_INCREMENT PRIMARY KEY,
     name VARCHAR(100),
     email VARCHAR(100) UNIQUE,
     age INT,
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   );
   CREATE TABLE orders (
     id INT AUTO_INCREMENT PRIMARY KEY,
     user_id INT,
     product VARCHAR(100),
     amount DECIMAL(10,2),
     order_date DATE,
     FOREIGN KEY (user_id) REFERENCES users(id)
   );
   ```

2. Initialize and configure:
   ```bash
   npx smart-seeder init
   # Edit seeder.config.js with your MySQL credentials
   ```

3. Seed data:
   ```bash
   npx smart-seeder seed users 10
   npx smart-seeder seed orders 50
   ```

### Example 3: MongoDB with Custom Fields

1. Create MongoDB database and collections.

2. Configuration:
   ```javascript
   module.exports = {
     databaseType: 'mongodb',
     host: 'localhost',
     port: 27017,
     username: 'admin',
     password: 'password',
     database: 'testdb',
     batchSize: 50,
     fields: {
       email: 'internet.email',
       name: 'person.fullName',
       age: () => faker.number.int({ min: 18, max: 65 }),
       status: () => ['active', 'inactive'][Math.floor(Math.random() * 2)]
     }
   };
   ```

3. Seed data:
   ```bash
   npx smart-seeder seed users 100
   ```

### Example 4: Complex Relationships

For tables with multiple foreign keys:

```bash
# Seed base tables first
npx smart-seeder seed categories 5
npx smart-seeder seed users 20

# Then dependent tables
npx smart-seeder seed products 100  # References categories
npx smart-seeder seed orders 500    # References users and products
```

## Advanced Usage

### Performance Tuning

- Adjust `batchSize` based on your database performance
- For large datasets, increase batch size (e.g., 1000)
- Monitor memory usage for very large seeds

### Custom Data Types

For unsupported data types, use custom generators:

```javascript
fields: {
  json_data: () => ({ key: faker.lorem.word(), value: faker.number.int() }),
  array_field: () => [faker.lorem.words(2), faker.lorem.words(3)],
  uuid: 'string.uuid'
}
```

### Environment Variables

Use environment variables for sensitive data:

```javascript
module.exports = {
  // ...
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
};
```

### Integration with Build Scripts

Add to package.json scripts:

```json
{
  "scripts": {
    "seed": "smart-seeder seed",
    "seed:reset": "smart-seeder reset && smart-seeder seed users 10 && smart-seeder seed posts 50"
  }
}
```

## Features

- ✅ **Automatic Schema Detection**: Reads table structures and relationships
- ✅ **Realistic Fake Data**: Uses Faker.js for varied, realistic data
- ✅ **Relationship Handling**: Resolves foreign key dependencies automatically
- ✅ **Batch Insertion**: Optimized for performance with configurable batch sizes
- ✅ **Custom Generators**: Override defaults with custom functions or Faker methods
- ✅ **Multi-Database Support**: PostgreSQL, MySQL, and MongoDB
- ✅ **CLI Interface**: Simple command-line usage
- ✅ **Configuration File**: Flexible setup with JavaScript config

## Requirements

- **Node.js**: >= 18.0.0
- **Database**: PostgreSQL 9.5+, MySQL 5.7+, or MongoDB 4.0+
- **Dependencies**: Automatically installed via npm

## Troubleshooting

### Connection Issues

**Error: "seeder.config.js not found"**
- Run `smart-seeder init` first
- Ensure you're in the correct directory

**Error: "Connection refused"**
- Check database is running
- Verify host, port, credentials in config
- For PostgreSQL: `psql -h localhost -U username -d database`
- For MongoDB: `mongosh mongodb://username:password@localhost:27017/database`

### Schema Detection Problems

**No tables found**
- Ensure database has tables/collections
- Check user permissions
- For PostgreSQL: Grant SELECT on information_schema

**Foreign keys not detected**
- Ensure constraints are properly defined
- For MongoDB: Relationships are not automatically detected (schema-less)

### Data Generation Issues

**Invalid data types**
- Use custom generators for unsupported types
- Check Faker.js documentation for available methods

**Performance issues**
- Reduce batch size
- Check database indexes
- Monitor system resources

### Common Errors

**"Table does not exist"**
- Verify table name spelling
- Check schema with `smart-seeder schema`

**"Permission denied"**
- Ensure user has INSERT/DELETE permissions
- For PostgreSQL: `GRANT ALL PRIVILEGES ON DATABASE dbname TO username;`

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make changes and add tests
4. Run tests: `npm test`
5. Submit a pull request

## License

MIT License - see [LICENSE](LICENSE) file for details.