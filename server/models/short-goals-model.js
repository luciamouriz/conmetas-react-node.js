const mongoose = require('mongoose')
const shortGoalsSchema = mongoose.Schema({
    description: {
        type: String,
        required: true
    },
    date: {
        type: String,
        required: true
    },
    start_time: {
        type: String
    },
    end_time: {
        type: String
    },
    radio: {
        type: String,
        required: true
    },
    color: {
        type: String
    },
    ref_long_goals: {
        type: String,
        required: true
    },
    ref_user: {
        type: String
    }

});

module.exports = mongoose.model('short-goals', shortGoalsSchema) //users es la coleccion de nuestro mongodb de la base de datos conmetas