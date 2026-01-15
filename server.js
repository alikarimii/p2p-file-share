const express = require('express');
const { ExpressPeerServer } = require('peer');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 9000;

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Start HTTP server
const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
    console.log(`PeerJS server running on http://0.0.0.0:${PORT}/peerjs`);
});

// Attach PeerJS server
const peerServer = ExpressPeerServer(server, {
    debug: true,
    path: '/',
    allow_discovery: true
});

app.use('/peerjs', peerServer);

// Log peer connections
peerServer.on('connection', (client) => {
    console.log(`Peer connected: ${client.getId()}`);
});

peerServer.on('disconnect', (client) => {
    console.log(`Peer disconnected: ${client.getId()}`);
});
