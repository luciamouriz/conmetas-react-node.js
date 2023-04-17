const mongoose = require('mongoose')
const longGoalsSchema = mongoose.Schema({
    description: {
        type: String,
        required: true
    },
    date: {
        type: String,
        required: true
    },
    color: {
        type: String,
        required: true
    },
    ref_user: {
        type: String
    }

});

module.exports = mongoose.model('long-goals', longGoalsSchema) //users es la coleccion de nuestro mongodb de la base de datos conmetas