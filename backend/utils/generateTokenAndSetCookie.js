import jwt from 'jsonwebtoken';

export const generateTokenAndSetCookie = (res,userId) => {
    const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
        expiresIn: "7d",
    });

    const options = {
        // expires: new Date(
        //     Date.now() + process.env.JWT_COOKIE_EXPIRE * 24 * 60 * 60 * 1000
        // ),
        httpOnly: true,//XSS attacks
        sameSite:"strict",
        maxAge:7*24*60*60*1000,
        secure:process.env.NODE_ENV === 'production'

    };
    res.cookie('token', token, options);
    return token;
}