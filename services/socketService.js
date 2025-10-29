// services/socketService.js
let ioRef = null;

function init(io) {
  ioRef = io;
  io.on('connection', (socket) => {
    console.log('Socket connected:', socket.id);

    socket.on('telemetry', (data) => {
      // opcional: guardar telemetría en BD
      // Re-broadcast a todos los monitores
      io.emit('telemetry', data);
    });

    socket.on('disconnect', () => {
      console.log('Socket disconnected:', socket.id);
    });
  });
}

function emit(event, payload) {
  if (!ioRef) {
    console.warn('Socket not initialized yet');
    return;
  }
  ioRef.emit(event, payload);
}

module.exports = { init, emit };
