const jwt = require('jsonwebtoken');
const User = require('../model/user.model');

const authUser = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        let token = null;

        if (authHeader && authHeader.startsWith('Bearer ')) {
            token = authHeader.split(' ')[1];
        } else if (req.cookies && req.cookies.token) {
            token = String(req.cookies.token).trim();
        }

        if (!token) {
            return res.status(401).json({ message: 'Unauthorized: Missing token' });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const userId = decoded && decoded.id;

        const user = await User.findById(userId).select('-password');
        if (!user) {
            return res.status(401).json({ message: 'Unauthorized: Invalid token' });
        }

        req.user = user;
        next();
    } catch (err) {
        console.log(err.message);
        return res.status(401).json({ message: 'Unauthorized: Invalid token' });
    }
};

module.exports = authUser;
