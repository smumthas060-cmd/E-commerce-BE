require('dotenv').config();
const jwt = require('jsonwebtoken');

const getVerifyAuth = async (req, res ) => {

    const authHeader = req.headers.authorization;
    console.log("Auth Header: ", req.headers.authorization);

   if (!authHeader || !authHeader.startsWith('Bearer')) {
        return res.status(400).json({ message: "user no authorized" });
    }

    const token = authHeader.split(' ')[1];
    try {

        const decode = jwt.verify(token, process.env.JWT_SECERT_KEY);
        req.body = {...req.body, decode};
        req.user = decode;
        next();
        
    } catch (error) {

        return res.status(500).json({ message: 'user not authorized' })
        
    }
}

module.exports = {
    getVerifyAuth
}