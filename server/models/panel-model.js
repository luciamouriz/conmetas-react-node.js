const mongoose = require('mongoose')
const panelSchema = mongoose.Schema({
    
    ref_pics: {
        type: Array
    },
    descriptions: {
        type: Array
    },
    

});

module.exports = mongoose.model('panel-pics', panelSchema) //users es la coleccion de nuestro mongodb de la base de datos conmetas