import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('test.db');
db.exec(`
  CREATE TABLE IF NOT EXISTS test (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT);
`);
db.prepare('INSERT INTO test (name) VALUES (?)').run('Project Wala DB test');
const rows = db.prepare('SELECT * FROM test').all();
console.log('Built-in SQLite Result:', rows);
