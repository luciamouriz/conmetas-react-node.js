const mongoose = require('mongoose')
const activitiessSchema = mongoose.Schema({
    date: {
        type: String,
        required: true
    },
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    filename: {
        type: String,
        required: true
    },
    link: {
        type: String
    },

    ref_goal: {
        type: String
    },

});

module.exports = mongoose.model('activities', activitiessSchema) //users es la coleccion de nuestro mongodb de la base de datos conmetas