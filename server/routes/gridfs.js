const multer = require('multer');
const uri = process.env.ATLAS_URI;
const { GridFsStorage } = require('multer-gridfs-storage');
const express = require("express")
const router = express.Router();
const crypto = require("crypto")
const path = require('path');
const mongoose = require('mongoose');
const conn = require("../db/conn");
const sharp = require('sharp');

// Definir el esquema y modelo para la colección "uploads.files"
const fileSchema = new mongoose.Schema({
  title: String,
  filename: String,
  contentType: String,
  length: Number,
  uploadDate: Date,
  metadata: Object
}, { collection: 'uploads.files' });

const file = mongoose.model('file', fileSchema);


// Configuración de Multer con GridFS
/* const storage = new GridFsStorage({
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
}); */
const storage = new GridFsStorage({
  url: uri,
  options: { useNewUrlParser: true, useUnifiedTopology: true },
  file: (req, file) => {
    // Definir cómo se guardan los archivos en GridFS
    return {
      filename: file.originalname, // Usa el nombre original del archivo como nombre en GridFS
      bucketName: 'uploads',
    };
  },
});


const upload = multer({ storage });

function setupRoutes(io, gfs) {

  // Ruta para subir archivos
  router.post('/upload', upload.single('file'), (req, res) => {
    /*   const filename = req.file.filename; */
    const id = req.file.id;
    res.json({ id });

  });


  // Ruta para subir archivos
  router.post('/upload-panel', upload.single('file'), (req, res) => {
    const originalBuffer = req.file.buffer;

  // Redimensionar la imagen a baja resolución usando 'sharp'
  sharp(originalBuffer)
    .resize(200, 200)
    .toBuffer((err, resizedBuffer) => {
      if (err) {
        console.error('Error resizing image:', err);
        return res.status(500).json({ error: 'Error resizing image' });
      }

      const writeStream = gfs.createWriteStream({
        filename: req.file.originalname,
        metadata: {
          resolution: 'low',
        },
      });

      writeStream.on('close', file => {
        res.json({ id: file._id });
      });

      // Escribir la imagen redimensionada en GridFS
      writeStream.write(resizedBuffer);
      writeStream.end();
    });
    
  });

  router.get('/upload/:id', async (req, res) => {
    const id = req.params.id;
    try {
      const files = await file.findOne({ _id: id }).exec();

      if (!files || files.length === 0) {
        return res.json({ exists: false });
      }

      return res.json(files);

    } catch (err) {
      console.error(err);
      res.status(500).send('Error interno del servidor');
    }
  })

  router.delete('/upload/:id', async (req, res) => {
    const id = req.params.id;
    try {
      const files = await file.findOne({ _id: id }).exec();

      if (!files || files.length === 0) {
        return res.json({ exists: false });
      }

      gfs.delete(new mongoose.Types.ObjectId(id), (err) => {
        if (err) {
          console.error(err);
          return res.status(500).json({ message: 'Error al eliminar el archivo de GridFS' });
        }

        return res.json({ message: 'Archivo eliminado exitosamente' });
      });

    } catch (err) {
      console.error(err);
      res.status(500).send('Error interno del servidor');
    }
  })


  //Visualizar imagenes
  router.get('/view/:id', (req, res) => {
    const id = req.params.id;
    const readstream = gfs.openDownloadStream(new mongoose.Types.ObjectId(id));
    readstream.pipe(res);

  })

  //Descargar archivos
  router.get('/download/:id', async (req, res) => {
    const id = req.params.id;
    /* const readstream = gfs.openDownloadStream(new mongoose.Types.ObjectId(id));
    readstream.pipe(res); */

    try {
      const archivo = await file.findOne({ _id: id }).exec();

      if (!archivo) {
        return res.status(404).send('Archivo no encontrado');
      }

      // Establecer el tipo de contenido de la respuesta
      res.contentType(archivo.contentType);

      // Establecer el encabezado Content-Disposition para indicar la descarga del archivo
      res.setHeader('Content-Disposition', `attachment; filename="${archivo.filename}"`);

      // Obtener el flujo del archivo desde GridFS y enviarlo como respuesta
      const readstream = gfs.openDownloadStream(new mongoose.Types.ObjectId(archivo._id));
      readstream.pipe(res);

    } catch (err) {
      console.error(err);
      res.status(500).send('Error interno del servidor');
    }
  });


  /* // Ruta para descargar archivos
  router.get('/download/filename/:filename', async (req, res) => {

    //Busqueda del filename que es el archivo nombre + extension.
    //Se descarga perfectamente mediante la ruta /file/download/filename, 
    //asi que añadimos la URL en el cliente y ya.
    const filename = req.params.filename;

    try {
      const archivo = await file.findOne({ filename: filename }).exec();

      if (!archivo) {
        return res.status(404).send('Archivo no encontrado');
      }

      // Establecer el tipo de contenido de la respuesta
      res.contentType(archivo.contentType);

      // Establecer el encabezado Content-Disposition para indicar la descarga del archivo
      res.setHeader('Content-Disposition', `attachment; filename="${archivo.filename}"`);

      // Obtener el flujo del archivo desde GridFS y enviarlo como respuesta
      const readstream = gfs.openDownloadStream(new mongoose.Types.ObjectId(archivo._id));
      readstream.pipe(res);

    } catch (err) {
      console.error(err);
      res.status(500).send('Error interno del servidor');
    }
  });  */


}


module.exports = function (io) {
  //Conexion a GridFSBucket, se asignamos el bucket uploads que son las colecciones que manejara GridsFS
  conn.once('open', () => {
    const gridfsBucket = new mongoose.mongo.GridFSBucket(conn.db, { bucketName: 'uploads' });
    setupRoutes(io, gridfsBucket);
  });


  return router

};

