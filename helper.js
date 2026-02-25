import axios from "axios";

export const getToken = async (code) => {
    const params = new URLSearchParams({
        client_id: process.env.GOOGLE_CLIENT_ID,
        client_secret: process.env.GOOGLE_CLIENT_SECRET,
        code,
        grant_type: "authorization_code",
        redirect_uri: process.env.GOOGLE_CALLBACK_URL
    });

    const tokenRes = await axios.post(
        "https://oauth2.googleapis.com/token",
        params.toString(),
        { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
    );

    return tokenRes.data
}

export const getUserProfile = async (accessToken) => {
    const res = await axios.get('https://openidconnect.googleapis.com/v1/userinfo', {
        headers: { Authorization: `Bearer ${accessToken}` }
    });
    return res.data;
}

// export const getUserProfile = (accessToken) => axios.get('https://openidconnect.googleapis.com/v1/userinfo', {
//     headers: { Authorization: `Bearer ${accessToken}` }
// });

