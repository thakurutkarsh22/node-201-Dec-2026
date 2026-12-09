const mongoose = require('mongoose');


const UserSchema = new mongoose.Schema({
    name: {
       type: String,
       required: true,
       trim: true,
       minlength: 3,
       maxlength: 50,
    }, 
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
        minlength: 3,
        maxlength: 100,
    },
    age: {
        type: Number,
        required: true,
        min: 18,
        max: 100,
    },
    gender: {
        type: String,
        required: true,
        enum: ['male', 'female', 'other'],
    },
    password: {
        type: String,
        required: true,
        minlength: 8,
        maxlength: 100,
    },
}, { timestamps: true });

// timestamp means when the record is created and updated


const UserModel = mongoose.model('User', UserSchema);

// User it is a real mongo db collection name

module.exports = UserModel;
