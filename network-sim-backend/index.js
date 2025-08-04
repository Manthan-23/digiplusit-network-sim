


import express from 'express';
import http from 'http';
import cors from 'cors';
import { Server } from 'socket.io';

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
  }
});

// Simulated network routes (adjacency list)
const routes = {
  1: [2, 3],
  2: [4],
  3: [4, 5],
  4: [5],
};

// DFS to find a path from start to end
function findPath(start, end, visited = new Set()) {
  if (start === end) return [start];
  visited.add(start);
  for (let neighbor of routes[start] || []) {
    if (!visited.has(neighbor)) {
      const path = findPath(neighbor, end, visited);
      if (path) return [start, ...path];
    }
  }
  return null;
}

// Simulate transmission
function simulateTransmission(path, socket) {
  let i = 0;
  const interval = setInterval(() => {
    if (i < path.length - 1) {
      socket.emit('packet', { from: path[i], to: path[i + 1] });
      i++;
    } else {
      clearInterval(interval);
      socket.emit('transmission-complete');
    }
  }, 1000);
}

// Socket.io logic
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  socket.on('start-simulation', ({ from, to }) => {
    const path = findPath(from, to);
    if (path) {
      simulateTransmission(path, socket);
    } else {
      socket.emit('transmission-error', 'No route found');
    }
  });
});

server.listen(5000, () => {
  console.log('Server running on http://localhost:5000');
});


