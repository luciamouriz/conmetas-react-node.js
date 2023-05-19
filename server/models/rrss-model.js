const mongoose = require('mongoose')
const RRSSSchema = mongoose.Schema({
    link: {
        type: String
    }

});

module.exports = mongoose.model('rrss', RRSSSchema) //users es la coleccion de nuestro mongodb de la base de datos conmetas