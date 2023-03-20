const mongoose = require('mongoose')
const shortGoalsSchema = mongoose.Schema({
    description: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        required: true
    },
    start_time: {
        type: String,
        required: true
    },
    end_time: {
        type: String,
        required: true
    },
    radio: {
        type: String,
        required: true
    },
    idLongGoals: {
        type: String,
        required: true
    }

});

module.exports = mongoose.model('short-goals', shortGoalsSchema) //users es la coleccion de nuestro mongodb de la base de datos conmetas