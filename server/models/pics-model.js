const mongoose = require('mongoose')
const picsSchema = mongoose.Schema({
    title: {
        type: String
    },

    filename: {
        type: String,
        required: true
    }
    

});

module.exports = mongoose.model('pics', picsSchema) //users es la coleccion de nuestro mongodb de la base de datos conmetas