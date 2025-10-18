const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    college: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
        match: [/.+@.+\..+/, 'Please fill a valid email address'] 
    },
    phNo: {
        type: String,
        required: true,
        unique: true,
        // The regex below demands EXACTLY 10 digits (no leading zero, no spaces)
        match: [/^\d{10}$/, 'Phone number must be 10 digits'] 
    },
    password: {
        type: String,
        required: true,
        minlength: 6 
    },
    isVerified: {
        type: Boolean,
        default: false 
    },
    postedItems: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Item'
    }],
    rentalHistory: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Transaction'
    }],
}, { timestamps: true });

// Pre-save hook for password hashing
userSchema.pre('save', async function(next) {
    if (!this.isModified('password')) {
        return next();
    }
    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (err) {
        next(err); 
    }
});

// Method to Compare Password (for Login)
userSchema.methods.comparePassword = async function(candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);