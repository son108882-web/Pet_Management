const User = require('../models/users');

const checkUser = async (req, res, next) => {
    const sessionId = req.cookies.sessionId; 
    
    if (sessionId) {
        try {
            const user = await User.findOne({ sessionId });
            if (user) {
                res.locals.user = user; 
                return next();
            }
        } catch (error) {
            console.log("Lỗi tìm user:", error);
        }
    }
    res.locals.user = null; 
    next();
};

const requireAuth = (req, res, next) => {
    if (res.locals.user) {
        next(); 
    } else {
        res.redirect('/login?error=auth'); 
    }
};

module.exports = { checkUser,
                   requireAuth
 };