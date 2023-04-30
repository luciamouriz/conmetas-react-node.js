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
    fileId: {
        type: String,
        required: true
    },
    link: {
        type: String
    },

    ref_short_goals: {
        type: String
    },

});

module.exports = mongoose.model('activities', activitiessSchema) //users es la coleccion de nuestro mongodb de la base de datos conmetas