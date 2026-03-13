const jwt = require('jsonwebtoken');

module.exports.userVerification = (req, res, next) => {
    // Frontend should send token like:
    // Authorization: Bearer your_jwt_token
    const authHeader = req.headers['authorization'];

    if (!authHeader) {
        return res.status(403).json({message: 'Unauthorized, JWT token is required'});
    }

    try {
        // Verify JWT and save decoded user data in req.user
        const decoded = jwt.verify(authHeader, process.env.TOKEN_KEY);
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(403).json({message: 'Unauthorized, JWT token is wrong or expired'});
    }
};
