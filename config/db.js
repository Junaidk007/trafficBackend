const mongoose = require('mongoose');

const DEFAULT_LOCAL_URI = 'mongodb://127.0.0.1:27017/authdb';

const buildConnectionCandidates = () => {
    const fromEnv = [
        process.env.AUTHDB,
        process.env.LOCAL_AUTHDB,
        process.env.MONGO_URI,
        DEFAULT_LOCAL_URI
    ]
        .filter(Boolean)
        .map((value) => String(value).trim());

    return [...new Set(fromEnv)];
};

let dbConnection = async () => {
    const candidates = buildConnectionCandidates();
    let lastError = null;

    for (const uri of candidates) {
        try {
            await mongoose.connect(uri);
            console.log(`database connection is successful (${uri.includes('127.0.0.1') ? 'local' : 'remote'})`);
            return;
        } catch (error) {
            lastError = error;
            console.warn(`Database connection failed for URI: ${uri}`);
        }
    }

    throw lastError || new Error('Unable to connect to MongoDB');
}

module.exports = dbConnection;