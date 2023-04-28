
const db = process.env.ATLAS_URI;
const mongoose = require("mongoose")
/* mongoose.connection.on('open', () => console.log('db connected')) */


mongoose.connect(db)
    .then(() => console.log("Conectado a MongoDB Atlas"))
    .catch((error) => console.error(error))
   

module.exports = mongoose