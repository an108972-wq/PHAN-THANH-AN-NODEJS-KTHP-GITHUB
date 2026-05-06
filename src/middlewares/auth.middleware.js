const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
    const token = req.cookies.token;
    if (!token) {
        return res.redirect('/login');
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'BiMatCuaTravelMate123');
        req.user = decoded;
        next();
    } catch (err) {
        res.redirect('/login');
    }
};

module.exports = authMiddleware;