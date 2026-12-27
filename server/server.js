const { PeerServer } = require('peer');

const port = process.env.PORT || 9000;

const server = PeerServer({
  port,
  path: '/peerjs',
  proxied: true,
  allow_discovery: false
});

server.on('connection', client => {
  console.log('Peer connected:', client.getId());
});

server.on('disconnect', client => {
  console.log('Peer disconnected:', client.getId());
});

console.log(`APEX DASH server listening on ${port}`);
