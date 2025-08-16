const sqlite3 = require('sqlite3').verbose();
const path = require('path');

class Database {
  constructor() {
    this.dbPath = path.join(__dirname, 'data', 'english_reader.db');
    this.db = null;
  }

  init() {
    // 确保数据目录存在
    const dataDir = path.dirname(this.dbPath);
    const fs = require('fs');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    this.db = new sqlite3.Database(this.dbPath);
    
    // 创建表
    this.createTables();
  }

  createTables() {
    const createProgressTable = `
      CREATE TABLE IF NOT EXISTS reading_progress (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        file_path TEXT UNIQUE,
        current_position INTEGER DEFAULT 0,
        total_length INTEGER DEFAULT 0,
        last_read_time DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `;

    const createWordsTable = `
      CREATE TABLE IF NOT EXISTS saved_words (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        word TEXT UNIQUE,
        definition TEXT,
        phonetic TEXT,
        example TEXT,
        context TEXT,
        save_time DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `;

    this.db.run(createProgressTable);
    this.db.run(createWordsTable);
  }

  saveProgress(data) {
    return new Promise((resolve, reject) => {
      const { filePath, currentPosition, totalLength } = data;
      const sql = `
        INSERT OR REPLACE INTO reading_progress 
        (file_path, current_position, total_length, last_read_time) 
        VALUES (?, ?, ?, CURRENT_TIMESTAMP)
      `;
      
      this.db.run(sql, [filePath, currentPosition, totalLength], function(err) {
        if (err) {
          reject(err);
        } else {
          resolve({ id: this.lastID });
        }
      });
    });
  }

  loadProgress(filePath) {
    return new Promise((resolve, reject) => {
      const sql = 'SELECT * FROM reading_progress WHERE file_path = ?';
      
      this.db.get(sql, [filePath], (err, row) => {
        if (err) {
          reject(err);
        } else {
          resolve(row);
        }
      });
    });
  }

  saveWord(wordData) {
    return new Promise((resolve, reject) => {
      const { word, definition, phonetic, example, context } = wordData;
      const sql = `
        INSERT OR REPLACE INTO saved_words 
        (word, definition, phonetic, example, context, save_time) 
        VALUES (?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
      `;
      
      this.db.run(sql, [word, definition, phonetic, example, context], function(err) {
        if (err) {
          reject(err);
        } else {
          resolve({ id: this.lastID });
        }
      });
    });
  }

  getSavedWords() {
    return new Promise((resolve, reject) => {
      const sql = 'SELECT * FROM saved_words ORDER BY save_time DESC';
      
      this.db.all(sql, [], (err, rows) => {
        if (err) {
          reject(err);
        } else {
          resolve(rows);
        }
      });
    });
  }

  removeWord(word) {
    return new Promise((resolve, reject) => {
      const sql = 'DELETE FROM saved_words WHERE word = ?';
      
      this.db.run(sql, [word], function(err) {
        if (err) {
          reject(err);
        } else {
          resolve({ changes: this.changes });
        }
      });
    });
  }

  close() {
    if (this.db) {
      this.db.close();
    }
  }
}

module.exports = Database;
