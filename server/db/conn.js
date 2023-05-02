
const uri = process.env.ATLAS_URI;
const mongoose = require("mongoose")
/* mongoose.connection.on('open', () => console.log('db connected')) */


mongoose.connect(uri)
    .then(() => console.log("Conectado a MongoDB Atlas"))
    .catch((error) => console.error(error))

const db = mongoose.connection;

module.exports = db 