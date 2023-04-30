const { GridFsStorage } = require('multer-gridfs-storage');
const Grid = require('gridfs-stream');
const uri = process.env.ATLAS_URI;

const mongoose = require('mongoose');

// Configurar la conexión a MongoDB Atlas
mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
const db = mongoose.connection;

// Crear un modelo de archivo, para luego cargar y descargar el archivo
let gfs;
db.once('open', () => {
  gfs = Grid(db.db, mongoose.mongo);
  gfs.collection('uploads'); /* new mongoose.mongo.GridFSBucket(db.db, {
    bucketName: 'uploads'
  }); */
}); 

const storage = new GridFsStorage({
  url: uri,
  file: (req, file) => {
    return {
      filename: file.originalname,
      bucketName: 'uploads' 
    };
  }
});


module.exports = {
  storage: storage,
  gfs:gfs
};