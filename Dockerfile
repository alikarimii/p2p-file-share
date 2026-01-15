FROM node:20-alpine

WORKDIR /app

# Install wget
#RUN apk add --no-cache wget

# Copy package files
COPY package.json ./

# Install dependencies
RUN npm install --production

# Copy application files
COPY server.js ./
COPY public ./public

# Download PeerJS client library
#RUN wget -O public/peerjs.min.js https://unpkg.com/peerjs@1.5.5/dist/peerjs.min.js

# Expose port
EXPOSE 9000

# Run the server
CMD ["node", "server.js"]
