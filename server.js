// server.js
require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');
const bodyParser = require('body-parser');
const { postCommand } = require('./controllers/commandsController');
const { init } = require('./services/socketService');

const app = express();
const server = http.createServer(app);
const PORT = process.env.PORT || 5500;

app.use(cors()); // permite peticiones desde cualquier origen
app.use(bodyParser.json());

// Rutas REST
app.post('/api/command', postCommand);

// Health
app.get('/health', (req, res) => res.json({ ok: true }));

// Socket.IO
const { Server } = require('socket.io');
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});
init(io);

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});
