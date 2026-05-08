const mongoose = require('mongoose');
const petSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: [true, 'Tên thú cưng không được để trống'], 
        trim: true,
        minlength: [2, 'Tên phải có ít nhất 2 ký tự'],
        maxlength: [50, 'Tên không được quá 50 ký tự']
    },
    species: { 
        type: String, 
        required: [true, 'Vui lòng nhập loài thú cưng (VD: Chó, Mèo...)'],
        trim: true 
    },
    image: { type: String, default: ''         
    },
    feedingSchedule: { 
        type: String, 
        default: 'Chưa có lịch ăn cụ thể', 
        trim: true 
    },
    lastVaccination: { 
        type: Date,
        default: Date.now, 
        validate: {
            validator: function(v) {
                return v <= new Date();
            },
            message: 'Ngày đã tiêm phòng không thể lớn hơn ngày hiện tại!'
        }
    }
}, { 
    timestamps: true
});
module.exports = mongoose.model('Pet', petSchema);