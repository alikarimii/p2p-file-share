# P2P File Share (Self-Hosted)

A fully self-hosted peer-to-peer file sharing web app. Includes its own PeerJS signaling server - **no external internet required** after initial build.

## Quick Start

### Using Docker Compose (recommended)

```bash
docker compose up -d
```

Access at: http://localhost:9000

### Using Docker directly

```bash
docker build -t p2p-file-share .
docker run -d -p 9000:9000 p2p-file-share
```

### Custom port

```bash
docker run -d -p 3000:9000 p2p-file-share
```

## How to Use

1. **Sender** opens the page and gets a 6-character code
2. **Receiver** opens the page, enters the code, clicks Connect
3. Once connected, sender selects a file and clicks "Send File"
4. Receiver downloads the file

## Architecture

```
┌─────────────────────────────────────────────┐
│           Your Docker Container              │
│  ┌─────────────────────────────────────────┐│
│  │         Node.js Server (:9000)          ││
│  │  ┌─────────────┐  ┌──────────────────┐  ││
│  │  │ Static HTML │  │ PeerJS Signaling │  ││
│  │  │   + JS      │  │     Server       │  ││
│  │  └─────────────┘  └──────────────────┘  ││
│  └─────────────────────────────────────────┘│
└─────────────────────────────────────────────┘
         │                    │
    Browser A            Browser B
         └───── WebRTC P2P ───┘
              (direct data)
```

- **Signaling server**: Runs inside your container, handles peer discovery
- **File transfer**: Goes directly browser-to-browser via WebRTC
- **No external dependencies**: Once built, works on isolated networks

## Network Requirements

- Browsers need to reach your server on port 9000
- Browsers need to be able to establish WebRTC connections to each other
- For users behind strict NATs, you may need to add a TURN server

## Adding TURN Server (Optional)

If users can't connect (strict firewalls/NATs), edit `public/index.html` and add TURN servers to the Peer config:

```javascript
peer = new Peer(simpleId, {
    host: window.location.hostname,
    port: window.location.port || 80,
    path: '/peerjs',
    config: {
        iceServers: [
            { urls: 'stun:stun.l.google.com:19302' },
            { 
                urls: 'turn:your-turn-server.com:3478',
                username: 'user',
                credential: 'pass'
            }
        ]
    }
});
```

## Notes

- Both users must have the page open simultaneously
- Works best on modern browsers (Chrome, Firefox, Edge, Safari)
- Large files work but may take time depending on connection speed
