import mongoose from "mongoose";

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  // eslint-disable-next-line no-var
  var __ochMongooseCache: MongooseCache | undefined;
}

const cached: MongooseCache = global.__ochMongooseCache ?? {
  conn: null,
  promise: null,
};

global.__ochMongooseCache = cached;

export async function connectToDatabase(): Promise<typeof mongoose> {
  const mongoUri = process.env.MONGODB_URI;
  const dbName = process.env.MONGODB_DB_NAME || "och_cms";
  if (!mongoUri) {
    throw new Error(
      "MONGODB_URI is not defined. Please configure it in your .env file."
    );
  }

  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(mongoUri, {
        dbName,
        bufferCommands: false,
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 10000,
        socketTimeoutMS: 10000,
        // Vercel pauses this server between visits, which kills idle database
        // connections. Never reuse one that has sat idle: waiting on a dead
        // connection held pages up for the full socket timeout.
        maxIdleTimeMS: 5000,
      })
      .then((m) => m)
      .catch((err) => {
        cached.promise = null;
        throw err;
      });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}
