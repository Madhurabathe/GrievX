
export default (user, statusCode, res)=>{
    
    // Create JWT TOKEN
    const token = user.getJwtToken();

    //Options for Cookie
    const isProd = process.env.NODE_ENV === 'production';
    const options = {
        expires : new Date(
            Date.now() + process.env.COOKIE_EXPIRES_TIME * 24 * 60 * 60 * 1000
        ),
        httpOnly : true,
        secure: isProd,
        sameSite: isProd ? 'None' : 'Lax',
    };

    res.status(statusCode).cookie("token", token, options).json({
        token,
    });
};