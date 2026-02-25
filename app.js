import express from 'express'
import 'dotenv/config'
import { getToken, getUserProfile } from './helper.js'
const app = express()


app.get('/google/signin', (_, res) => {
    const url = 'https://accounts.google.com/o/oauth2/v2/auth'
    const queryParams = {
        client_id: process.env.GOOGLE_CLIENT_ID,
        prompt: 'select_account',
        redirect_uri: process.env.GOOGLE_CALLBACK_URL,
        response_type: 'code',
        scope: 'openid+email+profile',
        login_hint: 'csepawankalyan@gmail.com'
    }
    const queryParamsString = Object.keys(queryParams).map(key => `${key}=${queryParams[key]}`).join('&')
    res.redirect(`${url}?${queryParamsString}`)
})

app.get('/auth/google/callback', async (req, res) => {
    const { code } = req.query
    if (!code) {
        return res.status(400).send({ message: "code is Missing" })
    }
    try {
        const { access_token: accessToken } = await getToken(code)
        const userProfile = await getUserProfile(accessToken)
        // const {data : userProfile} = await getUserProfile(accessToken) #"if we send total response from helper.js then only we access like this (data)"
        return res.send(userProfile)
        // res.redirect()
    } catch (error) {
        console.log(error);
        return res.status(500).send({ message: error.message })
    }
})

app.listen(1234)



