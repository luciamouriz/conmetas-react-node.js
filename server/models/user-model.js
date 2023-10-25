const mongoose = require('mongoose')
const userSchema = mongoose.Schema({
    user: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    name: {
        type: String,
        required: true
    },
    surname: {
        type: String
    },
    password: {
        type: String,
        required: true
    },
    date: {
        type: String,
        required: true
    },
    isEmailVerified: {
        type: Boolean,
        default: false
    },
    phrase_motivational: {
        type: String
    },
    ref_img: {
        type: String
    },
    ref_panel: {
        type: String
    },
    ref_links: {
        type: String
    }

});


module.exports = mongoose.model('users', userSchema) //users es la coleccion de nuestro mongodb de la base de datos conmetas