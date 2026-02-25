import passport from "passport";
import { Router } from "express";

const authRouter = Router();

authRouter.get('/google', passport.authenticate('google', {
    prompt: ['select_account'],
    scope: ['openid', 'email', 'profile']
}))

authRouter.get('/google/callback', passport.authenticate('google', {
    failureRedirect: '/auth/unauthorized',
    failureMessage: true
}), (_, res) => {
    res.redirect(`${process.env.UI_BASE_URL}/`);
});

authRouter.get('/unauthorized', (req, res) => {
    const errorMessage = req.session.messages ? req?.session?.messages[0] : 'You are not authorized to access this website.';
    req.session.messages = [];
    return res.status(401).send({ message: errorMessage });
})

export default authRouter;