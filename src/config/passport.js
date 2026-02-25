import passport from 'passport';
import userModel from '../models/user.js';
import connectDB from './db.js';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';

const googleStrategy = new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: process.env.GOOGLE_CALLBACK_URL,
}, async (accessToken, refreshToken, profile, done) => {
    try {
        await connectDB();
        console.dir(profile);
        const email = profile?.emails[0]?.value;
        if (!email) {
            return done(null, false, { message: 'Email not provided' });
        }
        let user = await userModel.findOne({ email });
        if (!user) {
            return done(null, false, { message: 'User not found' });
        }
        if (user?.profileImage !== profile?.photos[0]?.value) {
            try {
                await userModel.findByIdAndUpdate(user?.id, {
                    $set: {
                        profileImage: profile?.photos[0]?.value,
                        name: profile?.displayName,
                    }
                });
            } catch (err) { }
        }
        done(null, user);
    } catch (err) {
        done(err, false, { message: err });
    }
})

passport.use(googleStrategy);

passport.serializeUser((user, done) => {
    done(null, user._id);
});

passport.deserializeUser(async (id, done) => {
    try {
        await connectDB();
        const user = await userModel.findById(id);
        if (!user) {
            return done(null, false, { message: 'User not found' });
        }
        done(null, user);
    } catch (err) {
        done(err, false, { message: err?.message || err });
    }
});