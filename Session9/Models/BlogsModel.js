const mongoose = require('mongoose');
const validatorPackage = require('validator');

const BlogSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        minlength: 3,
        maxlength: 100,
        validate: (value) => {
            //  "title": "$^$#%&$%&%#$&$%&#$&#$%&$#%&$#%&$#%&$#", 
            // value = $^#$%&$%&%#$&$%&#$&#$%&$#%&$#%&$#%&$#


            for(let i = 0; i < value.length; i++) {
                const char = value[i];

                if( char === ' ' || 
                    (char >= 'a' && char <= 'z') || 
                    (char >= 'A' && char <= 'Z') ||
                   (char >= '0' && char <= '9')
                ) {
                    continue;
                } else {
                    return false;
                }
            }

            return true;

        }
    },
    content: {
        type: String,
        minlength: 10,
        maxlength: 1000,
        required: true,
        validate : (value) => {
            const result = validatorPackage.isAlphanumeric(value);
            return result;
        }
    },
    author: {   
        type: String,
        required: true,
        minlength: 3,
        maxlength: 50,
    }
}, { timestamps: true });

const BlogModel = mongoose.model('Blog', BlogSchema);

module.exports = BlogModel;