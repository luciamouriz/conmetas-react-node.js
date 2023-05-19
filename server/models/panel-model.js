const mongoose = require('mongoose')
const panelSchema = mongoose.Schema({
    title: {
        type: String
    },
    filename: {
        type: String,
        required: true
    }

});

module.exports = mongoose.model('panel-pics', panelSchema) //users es la coleccion de nuestro mongodb de la base de datos conmetas