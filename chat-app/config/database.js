const mongoose = require('mongoose');

const connectDB = async () => {
    const isVercel = process.env.VERCEL === '1';
    if (isVercel) {
        console.log('在 Vercel 环境中运行，使用本地存储');
        return null;
    }

    const mongoURI = process.env.MONGODB_URI;
    if (!mongoURI) {
        throw new Error('MONGODB_URI is required');
    }

    const conn = await mongoose.connect(mongoURI);
    console.log(`MongoDB 连接成功: ${conn.connection.host}`);
    return conn;
};

module.exports = connectDB;
