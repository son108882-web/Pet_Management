const Joi = require('joi');

// Validator cho thú cưng
const petValidate = (data) => {
    const schema = Joi.object({
        name: Joi.string().required().messages({
            'string.empty': 'Tên thú cưng không được để trống'
        }),
        species: Joi.string().required(),
        lastVaccination: Joi.date().allow(''),
        feedingSchedule: Joi.string().allow('', null),
        image: Joi.string().uri().allow('', null)
    });
    return schema.validate(data);
};

// Validator cho đăng ký
const userValidate = (data) => {
    const schema = Joi.object({
        fullName: Joi.string().min(2).required().messages({
            'string.empty': 'Họ tên không được để trống',
            'string.min': 'Họ tên phải có ít nhất 2 ký tự'
        }),
        email: Joi.string().email().required().messages({
            'string.email': 'Email không hợp lệ'
        }),
        password: Joi.string().min(6).required().messages({
            'string.min': 'Mật khẩu phải từ 6 ký tự trở lên'
        })
    });
    return schema.validate(data);
};

// Validator cho đăng nhập
const loginSchema = (data) => {
    const schema = Joi.object({
        email: Joi.string().email().required().messages({
            'string.empty': 'Email không được để trống',
            'string.email': 'Email không hợp lệ'
        }),
        password: Joi.string().required().messages({
            'string.empty': 'Mật khẩu không được để trống'
        }),
        "remember-me": Joi.string().optional() 
    });
    return schema.validate(data, { abortEarly: false });
};

module.exports = { 
    petValidate, 
    userValidate, 
    loginSchema 
};