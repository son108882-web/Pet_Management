require('dotenv').config(); 
const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const session = require('express-session');

// Import Router và Middleware
const indexRouter = require('./routes/index'); 
const { checkUser } = require('./middleware/authMiddleware'); 

const app = express();

// --- DATABASE ---
const dbURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/PetManagementDB';
mongoose.connect(dbURI)
    .then(() => console.log("✅ DB Connected!"))
    .catch(err => {
        console.error("❌ LỖI KẾT NỐI DB:", err.message);
        process.exit(1); 
    });

// --- CẤU HÌNH VIEW ENGINE ---
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// --- CÁC MIDDLEWARE ---
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

// --- CẤU HÌNH COOKIE VÀ SESSION ---
app.use(cookieParser()); 

app.use(session({
    secret: process.env.SESSION_SECRET || 'secret_key',
    resave: false,
    saveUninitialized: false,
    cookie: { 
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 ngày
        httpOnly: true 
    }
}));

app.use(checkUser); 

// --- ROUTES ---
app.use('/', indexRouter); 

// --- XỬ LÝ LỖI ---
// Lỗi 404
app.use((req, res, next) => {
    const err = new Error('Không tìm thấy trang này');
    err.statusCode = 404;
    next(err);
});

// Lỗi 500
app.use((err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    res.status(statusCode).render('pages/error', { 
        title: 'Lỗi',
        statusCode: statusCode, 
        message: err.message || 'Đã xảy ra lỗi hệ thống'
    });
});

module.exports = app;