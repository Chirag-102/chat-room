// server.js
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, 'public')));

let users = {}; // socket.id -> { username, room }
let rooms = new Set();

io.on('connection', (socket) => {
  socket.on('joinRoom', ({ username, room }) => {
    users[socket.id] = { username, room };
    socket.join(room);
    rooms.add(room);

    socket.to(room).emit('userConnected', `${username} joined the room.`);
    io.to(room).emit('updateUsers', getUsersInRoom(room));
    io.emit('updateRooms', Array.from(rooms));
  });

  socket.on('message', (msg) => {
    const user = users[socket.id];
    if (user) {
      const timestamp = new Date().toLocaleTimeString();
      io.to(user.room).emit('message', {
        username: user.username,
        text: msg,
        time: timestamp,
      });
    }
  });

  socket.on('disconnect', () => {
    const user = users[socket.id];
    if (user) {
      socket.to(user.room).emit('userDisconnected', `${user.username} left.`);
      delete users[socket.id];
      io.to(user.room).emit('updateUsers', getUsersInRoom(user.room));
    }
  });
});

function getUsersInRoom(room) {
  return Object.values(users).filter(u => u.room === room).map(u => u.username);
}

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
