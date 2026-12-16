const mongoose = require('mongoose');

let memoryServer = null;
let usingMemoryFallback = false;

function hasRealMongoUri(uri) {
  return Boolean(uri && !uri.includes('<username>') && !uri.includes('<password>'));
}

async function connectDB() {
  let uri = process.env.MONGODB_URI;
  const isProd = process.env.NODE_ENV === 'production';

  if (process.env.USE_IN_MEMORY_DB === 'true' || (!isProd && !hasRealMongoUri(uri))) {
    const { MongoMemoryServer } = require('mongodb-memory-server');
    memoryServer = await MongoMemoryServer.create();
    uri = memoryServer.getUri();
    usingMemoryFallback = true;
  }

  if (!hasRealMongoUri(uri) && !usingMemoryFallback) {
    throw new Error('A valid MONGODB_URI environment variable is required in production.');
  }

  mongoose.set('strictQuery', true);
  const conn = await mongoose.connect(uri);
  console.log(
    `MongoDB connected: ${conn.connection.host}${
      usingMemoryFallback ? ' (local in-memory development DB)' : ''
    }`
  );
  return { conn, usingMemoryFallback };
}

async function disconnectDB() {
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
  usingMemoryFallback = false;
}

module.exports = { connectDB, disconnectDB };
