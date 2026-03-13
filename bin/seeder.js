#!/usr/bin/env node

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
    require('../src/cli/init')();
  });

program
  .command('seed <table> <count>')
  .description('Generate and insert seed data for a table')
  .action((table, count) => {
    require('../src/cli/seed')(table, parseInt(count));
  });

program
  .command('reset')
  .description('Reset database content')
  .action(() => {
    require('../src/cli/reset')();
  });

program
  .command('schema')
  .description('Display database schema')
  .action(() => {
    require('../src/cli/schema')();
  });

program.parse();