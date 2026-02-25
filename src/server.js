import "dotenv/config.js"

import express from "express";
import expressSession from "express-session";
import cookieParser from "cookie-parser";
import MongoStore from "connect-mongo";
import passport from "passport";
import connectDB from "./config/db.js";
import authRoutes from "./routes/auth.js";
import "./config/passport.js";


const app = express()
const PORT = process.env.PORT || 3000;

app.use((req, res, next) => {
    console.log(`${req.method} request to ${req.url}`);
    next();
})

app.use(express.json());
app.use(cookieParser());

// middleware for session
app.use(expressSession({
    name: 'StudentManagement',
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
        mongoUrl: process.env.MONGODB_URI,
        autoRemove: 'native',
        collectionName: 'sessions',
    }),
    cookie: {
        maxAge: 1000 * 60 * 60 * 24,
    },
}))

// Initialize Passport and restore authentication state, if any, from the session
app.use(passport.initialize());
app.use(passport.session());

// register routes
app.use('/auth', authRoutes);

const startServer = async () => {
    try {
        await connectDB()
        app.listen(PORT, () => {
            console.log(`✅ Server is Running at PORT : ${PORT}`);
            console.log(`url ⏩ http://localhost:${PORT} or http://127.0.0.1:${PORT}`);
        })
    } catch (error) {
        console.log("⛔ Failed to connect to MongoDB");
        console.log(error);
    }
}

startServer()