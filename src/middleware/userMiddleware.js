const User = require('../models/users'); // Sửa lại thành 'users' cho đúng với file trong thư mục models của chị

const requireAuth = async (req, res, next) => {
    try {
        const sessionId = req.cookies.sessionId;
        
        if (!sessionId) {
            return res.redirect('/login'); 
        }

        const user = await User.findOne({ sessionId }).select('-password');
        
        if (!user) {
            res.clearCookie('sessionId'); 
            return res.redirect('/login');
        }

        req.user = user;
        next();
    } catch (err) {
        console.error("Lỗi Middleware:", err);
        next(err); 
    }
};

module.exports = { requireAuth };