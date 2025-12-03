// ПРОСТОЙ СЕРВЕР ДЛЯ НАЧАЛА
const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('🚀 Сервер работает!');
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'online', message: 'Roblox Unblock Server' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Сервер запущен на порту ${PORT}`);
});