// controllers/commandsController.js
const { insertCommand } = require('../models/commandModel');
const socketService = require('../services/socketService');

async function postCommand(req, res) {
  try {
    const { command, payload } = req.body;
    if (!command) return res.status(400).json({ error: 'command required' });

    // Guarda en BD
    const id = await insertCommand(command, payload, 'control-web');

    // Emite via WebSocket a todos los clientes (monitor / device)
    socketService.emit('command', { id, command, payload, time: new Date().toISOString() });

    return res.json({ ok: true, id });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'server error' });
  }
}

module.exports = { postCommand };
