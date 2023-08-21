const mongoose = require('mongoose')
const userLinksSchema = mongoose.Schema({
    facebook: {
        type: String
    },
    instagram: {
        type: String
    },
    linkedin: {
        type: String
    },
    twitter: {
        type: String
    },
    pinterest: {
        type: String
    },
    youtube: {
        type: String
    },
    github: {
        type: String
    },
    codepen: {
        type: String
    },
    notion: {
        type: String
    },
    ref_user:{
        type: String
    },

});

module.exports = mongoose.model('user-links', userLinksSchema) //users es la coleccion de nuestro mongodb de la base de datos conmetas