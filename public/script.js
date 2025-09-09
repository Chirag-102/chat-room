const socket = io();

const loginDiv = document.getElementById('login');
const chatDiv = document.getElementById('chat');
const usernameInput = document.getElementById('username');
const roomInput = document.getElementById('room');
const joinBtn = document.getElementById('joinBtn');
const sendBtn = document.getElementById('sendBtn');
const messageInput = document.getElementById('messageInput');
const messagesDiv = document.getElementById('messages');
const roomNameSpan = document.getElementById('room-name');
const usersListDiv = document.getElementById('usersList');

let username, room;

joinBtn.addEventListener('click', () => {
  username = usernameInput.value.trim();
  room = roomInput.value.trim();

  if (username && room) {
    socket.emit('joinRoom', { username, room });
    loginDiv.classList.add('hidden');
    chatDiv.classList.remove('hidden');
    roomNameSpan.textContent = room;
  }
});

sendBtn.addEventListener('click', () => {
  const msg = messageInput.value.trim();
  if (msg) {
    socket.emit('message', msg);
    messageInput.value = '';
  }
});

socket.on('message', (data) => {
  const msgEl = document.createElement('div');
  msgEl.textContent = `[${data.time}] ${data.username}: ${data.text}`;
  messagesDiv.appendChild(msgEl);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
});

socket.on('userConnected', (msg) => {
  const msgEl = document.createElement('div');
  msgEl.style.fontStyle = 'italic';
  msgEl.textContent = msg;
  messagesDiv.appendChild(msgEl);
});

socket.on('userDisconnected', (msg) => {
  const msgEl = document.createElement('div');
  msgEl.style.fontStyle = 'italic';
  msgEl.textContent = msg;
  messagesDiv.appendChild(msgEl);
});

socket.on('updateUsers', (users) => {
  usersListDiv.innerHTML = `<strong>Users:</strong> ${users.join(', ')}`;
});
