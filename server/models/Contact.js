
import mongoose from 'mongoose';

const ContactSchema = new mongoose.Schema({
    firstname: {
        type: String,
        required: true,
        trim: true
    },

    lastname: {
        type: String,
        required: true,
        trim: true
    },

    contactNumber: {
        type: String,
        trim: true,
        default: ''
    },

    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
    },

    message: {
        type: String,
        trim: true,
        default: ''
    }
}, {
    timestamps: true
});

const Contact = mongoose.model('Contact', ContactSchema);

export default Contact;
