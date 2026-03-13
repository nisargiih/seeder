#!/bin/bash

# Smart Seeder Local Testing Script
echo "🧪 Smart Seeder Local Testing Script"
echo "===================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print status
print_status() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

# Check if smart-seeder is installed
if ! command -v smart-seeder &> /dev/null; then
    print_error "smart-seeder is not installed globally"
    echo "Run: npm install -g /path/to/smart-seeder"
    exit 1
fi

print_status "smart-seeder is installed"

# Test basic CLI
echo "Testing CLI commands..."
smart-seeder --version
if [ $? -eq 0 ]; then
    print_status "CLI version check passed"
else
    print_error "CLI version check failed"
fi

smart-seeder --help > /dev/null
if [ $? -eq 0 ]; then
    print_status "CLI help check passed"
else
    print_error "CLI help check failed"
fi

# Test init command
echo "Testing init command..."
mkdir -p test-init
cd test-init
smart-seeder init
if [ -f "seeder.config.js" ]; then
    print_status "Init command created config file"
else
    print_error "Init command failed to create config file"
fi
cd ..
rm -rf test-init

echo ""
echo "🎯 Next Steps for Full Testing:"
echo "================================"
echo "1. PostgreSQL:"
echo "   docker run --name postgres-test -e POSTGRES_PASSWORD=test123 -e POSTGRES_DB=testdb -p 5432:5432 -d postgres:13"
echo "   cp test-examples/seeder-postgres.config.js seeder.config.js"
echo "   smart-seeder schema"
echo "   smart-seeder seed users 10"
echo ""
echo "2. MySQL:"
echo "   docker run --name mysql-test -e MYSQL_ROOT_PASSWORD=test123 -e MYSQL_DATABASE=testdb -p 3306:3306 -d mysql:8"
echo "   cp test-examples/seeder-mysql.config.js seeder.config.js"
echo "   smart-seeder schema"
echo "   smart-seeder seed users 10"
echo ""
echo "3. MongoDB:"
echo "   docker run --name mongo-test -e MONGO_INITDB_ROOT_USERNAME=admin -e MONGO_INITDB_ROOT_PASSWORD=test123 -p 27017:27017 -d mongo:5"
echo "   cp test-examples/seeder-mongo.config.js seeder.config.js"
echo "   smart-seeder schema"
echo "   smart-seeder seed users 10"
echo ""
echo "4. Clean up:"
echo "   docker stop postgres-test mysql-test mongo-test"
echo "   docker rm postgres-test mysql-test mongo-test"

print_status "Basic CLI testing completed!"