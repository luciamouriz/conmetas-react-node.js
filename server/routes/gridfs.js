const multer = require('multer');
const uri = process.env.ATLAS_URI;
const { GridFsStorage } = require('multer-gridfs-storage');
const express = require("express")
const router = express.Router();
const mongoose = require('mongoose');
const conn = require("../db/conn");
const { Image } = require('image-js');
const sharp = require('sharp');
const authMiddleware = require('../authMiddleware');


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
  router.post('/upload', upload.single('file'), authMiddleware, (req, res) => {
    /*   const filename = req.file.filename; */
    const id = req.file.id;
    res.json({ id });

  });


  // Ruta para subir archivos
  router.post('/upload-panel', upload.single('file'), async (req, res) => {
    const id = req.file.id;
    res.json({ id });

  });

  router.get('/upload/:id', authMiddleware, async (req, res) => {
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


  //Borrar la imagen pasando el ID
  router.delete('/upload/:id', authMiddleware, async (req, res) => {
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
  router.get('/view/:id', authMiddleware, async (req, res) => {
    const id = req.params.id;
    try {
      const readstream = gfs.openDownloadStream(new mongoose.Types.ObjectId(id));
      const imageData = await new Promise((resolve, reject) => {
        const chunks = [];
        readstream.on('data', chunk => chunks.push(chunk));
        readstream.on('end', () => resolve(Buffer.concat(chunks)));
        readstream.on('error', error => reject(error));
      });

      // Apply compression to the image data
      const compressedImageData = await sharp(imageData)
        .resize({ width: 600 })
        .jpeg({ quality: 60 })
        .toBuffer();

      res.setHeader('Content-Type', 'image/jpeg');
      res.send(compressedImageData);

    } catch (error) {
      console.error('Error fetching and compressing image:', error);
      res.status(500).json({ message: 'Internal server error' });
    }

  })

  //Descargar archivos
  router.get('/download/:id', authMiddleware, async (req, res) => {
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
      
      // Suponiendo que archivo.filename contiene el nombre del archivo
      const nombreArchivoLimpio = archivo.filename.replace(/[^a-zA-Z0-9.\-_]/g, '_');
      res.setHeader('Content-Disposition', `attachment; filename="${nombreArchivoLimpio}"`);

      // Obtener el flujo del archivo desde GridFS y enviarlo como respuesta
      const readstream = gfs.openDownloadStream(new mongoose.Types.ObjectId(archivo._id));
      readstream.pipe(res);

    } catch (err) {
      console.error(err);
      res.status(500).send('Error interno del servidor');
    }
  });

  router.get('/upload', async (req, res) => {

    try {
      const files = await file.find();

      if (!files || files.length === 0) {
        return res.json({ exists: false });
      }

      return res.json(files);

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

