function resolve(schema, targetTable) {
  const graph = {};
  const visited = new Set();
  const dependencies = [];

  // Build graph: table -> tables it references
  for (const table in schema) {
    graph[table] = [];
    schema[table].forEach(col => {
      if (col.isForeignKey) {
        graph[table].push(col.references.table);
      }
    });
  }

  function dfs(table) {
    if (visited.has(table)) return;
    visited.add(table);
    if (graph[table]) {
      for (const dep of graph[table]) {
        dfs(dep);
      }
    }
    if (table !== targetTable) {
      dependencies.push(table);
    }
  }

  dfs(targetTable);
  return dependencies.reverse(); // So dependencies first
}

module.exports = { resolve };