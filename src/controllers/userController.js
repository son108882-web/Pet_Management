const bcrypt = require('bcrypt');
const crypto = require('crypto');
const User = require('../models/users'); 
const { userValidate, loginSchema } = require('../helpers/joiSchema'); 

function showRegister(req, res) {
    res.render('pages/register', { title: 'Đăng ký', error: null, formData: {} });
}

async function register(req, res, next) {
    try {
        const { error, value } = userValidate(req.body);
        if (error) {
            return res.render('pages/register', {
                title: 'Đăng ký',
                error: error.details[0].message,
                formData: req.body
            });
        }
        const userExists = await User.findOne({ email: value.email });
        if (userExists) {
            return res.render('pages/register', {
                title: 'Đăng ký',
                error: 'Email này đã được đăng ký!',
                formData: req.body
            });
        }
        const hashPassword = await bcrypt.hash(value.password, 10);
        await User.create({
            fullName: value.fullName, 
            email: value.email,
            password: hashPassword,
        });
        return res.redirect('/login?success=true');
    } catch (err) {
        next(err); 
    }
}

function showLogin(req, res) {
    const success = req.query.success === 'true' ? 'Đăng ký thành công! Vui lòng đăng nhập.' : null;
    res.render('pages/login', { title: 'Đăng nhập', error: null, success: success, formData: {} });
}

async function login(req, res, next) {
    try {
        console.log(">>> 1. Đã nhận được yêu cầu đăng nhập từ Form");
        const { error, value } = loginSchema(req.body);
        
        if (error) {
            console.log(">>> Lỗi Joi validation:", error.details[0].message);
            return res.render('pages/login', { title: 'Đăng nhập', error: error.details[0].message, success: null, formData: req.body });
        }

        const userData = await User.findOne({ email: value.email });
        console.log(">>> 2. Tìm thấy User trong DB chưa?:", userData ? "Rồi" : "Chưa");

        if (!userData || !(await bcrypt.compare(value.password, userData.password))) {
            return res.render('pages/login', { title: 'Đăng nhập', error: 'Email hoặc mật khẩu không chính xác', success: null, formData: req.body });
        }

        const sessionId = crypto.randomBytes(16).toString('hex');
        console.log(">>> 3. Mã sessionId mới tạo là:", sessionId);

        const result = await User.updateOne({ _id: userData._id }, { $set: { sessionId: sessionId } });
        console.log(">>> 4. Kết quả cập nhật DB:", result);

        res.cookie('sessionId', sessionId, { 
            httpOnly: true, 
            maxAge: 7 * 24 * 60 * 60 * 1000 
        });
        
        console.log(">>> 5. Đã đặt Cookie thành công. Đang chuyển hướng về trang chủ...");
        res.redirect('/');
    } catch (err) {
        console.error(">>> LỖI TẠI HÀM LOGIN:", err);
        next(err);
    }
}

async function logout(req, res) {
    res.clearCookie('sessionId');
    res.redirect('/login');
}

module.exports = { showRegister, 
                   register, 
                   showLogin, 
                   login, 
                   logout };