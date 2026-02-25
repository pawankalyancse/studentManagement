import mongoose from "mongoose";

export const connectDB = async () => {
    if (mongoose.connection.readyState === mongoose.ConnectionStates.connected) {
        console.log('⏩ Already connected to MongoDB');
        return;
    }
    try {
        console.log('➕ New Connection...');
        await mongoose.connect(process.env.MONGODB_URI);
    } catch (err) {
        console.error('⛔ Error connecting to MongoDB');
    }
};



mongoose.connection.on('connected', () => {
    console.log('✅ Mongoose connected to DB 🔗');
});

mongoose.connection.on('disconnected', () => {
    console.warn('⚠️ Mongoose disconnected. Attempting to reconnect...');
});


mongoose.connection.on('reconnected', () => {
    console.log('⌛ Mongoose Reconnected to DB 🔗');
});

mongoose.connection.on('error', (err) => {
    console.error('⛔ Mongoose connection error:', err);
});

