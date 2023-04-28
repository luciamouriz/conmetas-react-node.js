const { GridFsStorage } = require('multer-gridfs-storage');
const uri = process.env.ATLAS_URI;

const mongoose = require('mongoose');

// Configurar la conexión a MongoDB Atlas
mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
const db = mongoose.connection;

// Crear un modelo de archivo, para luego cargar y descargar el archivo
let gfs;
db.once('open', () => {
  gfs = new mongoose.mongo.GridFSBucket(db.db, {
    bucketName: 'uploads'
  });
}); 

const storage = new GridFsStorage({
  url: uri,
  file: (req, file) => {
    return {
      filename: file.originalname
    };
  }
});


module.exports = {
  storage: storage
};