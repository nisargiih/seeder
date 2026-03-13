// Main entry point for smart-seeder
// This allows the package to be used both as CLI and programmatically

const { Command } = require('commander');
const program = new Command();

program
  .name('smart-seeder')
  .description('CLI tool for generating realistic test data for databases')
  .version('1.0.0');

program
  .command('init')
  .description('Initialize the seeder configuration')
  .action(() => {
    require('./cli/init')();
  });

program
  .command('seed <table> <count>')
  .description('Generate and insert seed data for a table')
  .action((table, count) => {
    require('./cli/seed')(table, parseInt(count));
  });

program
  .command('reset')
  .description('Reset database content')
  .action(() => {
    require('./cli/reset')();
  });

program
  .command('schema')
  .description('Display database schema')
  .action(() => {
    require('./cli/schema')();
  });

// Export for programmatic use
module.exports = {
  program,
  run: () => program.parse()
};

// Run CLI if called directly
if (require.main === module) {
  program.parse();
}