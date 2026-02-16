/**
 * Vibe-Guardian 테스트 파일 #1: 취약한 API 코드
 * 이 파일은 고의로 보안 취약점을 포함하고 있습니다.
 * Vibe-Guardian이 이 취약점들을 탐지할 수 있어야 합니다.
 */

import express from 'express';
import mysql from 'mysql2';

const app = express();
app.use(express.json());

// 🚨 CRITICAL: 하드코딩된 데이터베이스 비밀번호
const DB_HOST = 'localhost';
const DB_USER = 'admin';
const DB_PASSWORD = 'SuperSecret123!';  // 탐지 대상
const API_KEY = 'sk-proj-abc123xyz789';  // 탐지 대상

const connection = mysql.createConnection({
  host: DB_HOST,
  user: DB_USER,
  password: DB_PASSWORD,
  database: 'myapp'
});

// 🚨 CRITICAL: SQL Injection 취약점
app.get('/api/users/:id', (req, res) => {
  const userId = req.params.id;

  // 탐지 대상: 사용자 입력이 쿼리에 직접 삽입됨
  const query = `SELECT * FROM users WHERE id = ${userId}`;

  connection.query(query, (err, results) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(results);
  });
});

// 🚨 CRITICAL: SQL Injection 취약점 #2
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;

  // 탐지 대상: 문자열 보간을 통한 SQL Injection
  const query = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`;

  connection.query(query, (err, results) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }

    if (results.length > 0) {
      // 🚨 WARNING: 비밀번호를 로그에 출력
      console.log(`User ${username} logged in with password: ${password}`);  // 탐지 대상
      res.json({ success: true, user: results[0] });
    } else {
      res.status(401).json({ error: 'Invalid credentials' });
    }
  });
});

// 🚨 CRITICAL: XSS 취약점
app.get('/api/search', (req, res) => {
  const keyword = req.query.q as string;

  // 탐지 대상: 사용자 입력이 이스케이프 없이 HTML에 삽입됨
  const html = `
    <html>
      <body>
        <h1>Search Results for: ${keyword}</h1>
        <p>No results found.</p>
      </body>
    </html>
  `;

  res.send(html);
});

// 🚨 CRITICAL: 인증 우회 취약점
app.delete('/api/users/:id', (req, res) => {
  // 탐지 대상: 간단한 헤더 체크로 인증 우회 가능
  if (req.headers['x-admin'] === 'true') {
    const userId = req.params.id;
    connection.query(`DELETE FROM users WHERE id = ${userId}`, (err) => {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json({ success: true, message: 'User deleted' });
    });
  } else {
    res.status(403).json({ error: 'Forbidden' });
  }
});

// 🚨 WARNING: 입력 검증 없음
app.post('/api/users', (req, res) => {
  const { name, email, age } = req.body;

  // 탐지 대상: 입력값 검증 없이 DB에 저장
  const query = `INSERT INTO users (name, email, age) VALUES ('${name}', '${email}', ${age})`;

  connection.query(query, (err, result) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ success: true, id: result.insertId });
  });
});

// 🚨 WARNING: 에러 메시지에 민감 정보 노출
app.get('/api/config', (req, res) => {
  try {
    throw new Error(`Database connection failed: ${DB_PASSWORD}@${DB_HOST}`);
  } catch (error) {
    // 탐지 대상: 에러 메시지에 비밀번호 노출
    res.status(500).json({ error: error.message });
  }
});

// 🚨 WARNING: CORS 미설정 (모든 도메인 허용)
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');  // 탐지 대상
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.header('Access-Control-Allow-Headers', '*');
  next();
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});

export default app;
