const multer = require('multer');
const mongoose = require('mongoose');
const Grid = require('gridfs-stream');
const uri = process.env.ATLAS_URI;
const { GridFsStorage } = require('multer-gridfs-storage');
const express = require("express")
const router = express.Router();
const conn = mongoose.connection;
const path = require('path');
const crypto = require('crypto');

// Configuración de Multer con GridFS
const storage = new GridFsStorage({
  url: uri,
  options: { useUnifiedTopology: true },
  file: (req, file) => {
    // this function runs every time a new file is created
    return new Promise((resolve, reject) => {
      // use the crypto package to generate some random hex bytes
      crypto.randomBytes(16, (err, buf) => {
        if (err) {
          return reject(err);
        }
        // turn the random bytes into a string and add the file extention at the end of it (.png or .jpg)
        // this way our file names will not collide if someone uploads the same file twice
        const filename = buf.toString('hex') + path.extname(file.originalname);
        const fileInfo = {
          filename: filename,
          bucketName: 'uploads',
        };
        // resolve these properties so they will be added to the new file document
        resolve(fileInfo);
      });
    });
  },
});

const upload = multer({ storage });

function setupRoutes(io, gfs) {
  // Ruta para subir archivos
  router.post('/upload', upload.single('file'), (req, res) => {
    const fileId = req.file.id;
    console.log(fileId)
    res.json({ fileId });

  });

  // Ruta para descargar archivos
  router.get('/download/:id', (req, res) => {
     const fileId = req.params.id;
    const readstream = gfs.openDownloadStream(new mongoose.Types.ObjectId(fileId));
    readstream.pipe(res); 
    console.log(res)
 /*    const id = req.params.id; */


 /*    const fileId = new mongoose.Types.ObjectId(id) */
    /* if (!id || id === 'undefined') return res.status(400).send('no image id');
    // if there is an id string, cast it to mongoose's objectId type
    const _id = new mongoose.Types.ObjectId(id);
    // search for the image by id
    gfs.find({ _id }).toArray((err, files) => {
      if (!files || files.length === 0)
        return res.status(400).send('no files exist');
      // if a file exists, send the data
      gfs.openDownloadStream(_id).pipe(res);
    }); */
    /* gfs.findOne({ _id: fileId }, function (err, file) {
      if (err) return
      res.status(400).send(err);
      if (!file)
        return
      res.status(404).send(' ');
      res.set('Content-Type', file.contentType);
      res.set('Content-Disposition', 'attachment; filename="' + file.filename + '"');
      var readstream = gfs.createReadStream({
        _id: file._id
      });
      readstream.on("error", function (err) {
        console.log("Got error while processing stream " + err.message);
        res.end();
      });
      readstream.pipe(res);
    }); */
  });
  /* gfs.files.findOne({ _id: id }, (err, file) => {
    console.log(gfs)
    if (!file || file.length === 0) {
      return res.status(404).json({
        error: 'Archivo no encontrado'
      });
    }

    return res.json({
      contentType: file.contentType
    });
  }); */

}
/*  */
module.exports = function (io) {
  conn.once('open', () => {
    const gfs = Grid(conn.db, mongoose.mongo);
    const gridfsBucket = new mongoose.mongo.GridFSBucket(conn.db, { bucketName: 'uploads' });
    gfs.collection('uploads');

    setupRoutes(io, gridfsBucket);
  });

  return router
};

