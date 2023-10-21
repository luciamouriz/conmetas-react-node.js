const express = require("express")
const bcrypt = require('bcryptjs');
const nodemailer = require('nodemailer');
const jwt = require('jsonwebtoken');
const router = express.Router();
const userSchema = require("../models/user-model")
import imgLogin from "../../client/src/assets/logo-login.svg"

// Configura el transporter de nodemailer para enviar correos electrónicos
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'luciamouriz91@gmail.com', // Reemplaza con tus credenciales de correo electrónico
        pass: 'fgcb nypw aqka uaam' // Reemplaza con tu contraseña de correo electrónico
    }
});

module.exports = function (io) {

    router.post('/login', async (req, res) => {
        const { user, email, password } = req.body;

        try {
            // Busca el usuario en la base de datos por el nombre de usuario o email
            const existingUser = await userSchema.findOne({ user });
            const existingEmail = await userSchema.findOne({ email });

            // Compara la contraseña proporcionada con el hash almacenado usando bcrypt
            const isMatch = await bcrypt.compare(password, !existingUser ? existingEmail.password : existingUser.password);

            if (!isMatch) {
                return res.status(401).json({ message: false });
            }

            // Aquí el inicio de sesión es exitoso
            // Puedes devolver la información del usuario o un token de autenticación si estás utilizando JWT
            res.status(200).json({ id: !existingUser ? existingEmail._id : existingUser._id, user: !existingUser ? existingEmail.user : existingUser.user });
        } catch (error) {
            res.status(500).json({ message: 'Error al iniciar sesión.', error });
        }
    });


    router.post('/users', async (req, res) => {
        const { user, email, name, surname, password, date, ref_links } = req.body;

        try {
            // Verifica si el usuario ya existe en la base de datos
            const existingUser = await userSchema.findOne({ user });
            const existingEmail = await userSchema.findOne({ email });

            if (existingUser) {
                return res.status(400).json({ message: "errUser" });
            }
            if (existingEmail) {
                return res.status(400).json({ message: "errEmail" });
            }

            // Genera un hash seguro de la contraseña usando bcrypt
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);

            // Crea un nuevo usuario con la contraseña hasheada
            const newUser = new userSchema({
                user,
                email,
                name,
                surname,
                date,
                ref_links,
                password: hashedPassword,

            });

            // Guarda el usuario en la base de datos
            await newUser.save();

            // Genera el token de confirmación
            const token = jwt.sign({ email: email }, 'secret', { expiresIn: '24h' });
            const htmlContent = `
            <html>
              <head>
                <style>
                  
                </style>
              </head>
              <body>
                <div class="container">
                  <img src="../../client/src/assets/logo-login.svg" alt="Imagen de ejemplo" width="300" height="200">
                  <p>Gracias por crearte una cuenta con nosotros.</p>
                  <p>¡Ya estas un paso mas cerca para cumplir tus metas!</p>
                  
                  <p>Haz click en el siguiente botón para verificar tu correo electrónico</p>
                  <a href="http://localhost:5173/token/${token}">VERIFICAR CORREO ELECTRÓNICO</a>
                  <p>Si no funciona el botón copia y pega el siguiente enlace en una ventana del navegador</p>
                  <p>http://localhost:5173/token/${token}</p>
                </div>
              </body>
            </html>
          `;
            // Configura el correo de confirmación
            const mailOptions = {
                from: 'luciamouriz@gmail.com',
                to: email,
                subject: 'Confirma tu registro',
                html: `Por favor, haz clic en el siguiente enlace para confirmar tu registro: <a href="http://localhost:5173/token/${token}">Confirmar registro</a>`
            };

            // Envía el correo de confirmación
            transporter.sendMail(mailOptions, (error, info) => {
                if (error) {
                    console.log('Error al enviar el correo de confirmación: ' + error);
                    res.status(500).send('Error al enviar el correo de confirmación.');
                } else {
                    console.log('Correo de confirmación enviado: ' + info.response);
                    res.status(200).send('Por favor, verifica tu correo electrónico para confirmar tu registro.');
                }
            });
            console.log('Usuario ' + newUser.user + ' se ha añadido correctamente.');
            res.status(201).json(newUser);
        } catch (error) {
            console.error('Error al registrar el usuario:', error);
            res.status(500).json({ message: 'Error al registrar el usuario.', error });
        }
    });


    router.get('/token/:token', (req, res) => {
        const token = req.params.token;

        jwt.verify(token, 'secret', (err, decoded) => {
            if (err) {
                console.log('Error al verificar el token de confirmación: ' + err);
                res.status(403).send('Token de confirmación no válido.');
            } else {
                // Marca al usuario como confirmado en la base de datos
                // ...
                res.status(200).send('Registro confirmado con éxito.');
            }
        });
    });

    //GET users
    router.get('/users', (req, res) => {
        userSchema
            .find()
            .then((data) => res.json(data))
            .catch((error) => res.json({ message: error }))
    });

    router.get('/users/:id', (req, res) => {
        const { id } = req.params;
        userSchema
            .findById(id)
            .then((data) => res.json(data))
            .catch((error) => res.json({ message: error }))
    });

    router.get('/users/user/:user', (req, res) => {
        const { user } = req.params;
        userSchema
            .find({ user: user })
            .then((data) => res.json(data))
            .catch((error) => res.json({ message: error }))
    });

    router.get('/users/email/:email', (req, res) => {
        const { email } = req.params;
        userSchema
            .find({ email: email })
            .then((data) => res.json(data))
            .catch((error) => res.json({ message: error }))
    });

    router.patch('/users/:id', async (req, res) => {
        const { id } = req.params;
        const { user, name, password, surname, email, ref_img, ref_panel, ref_links } = userSchema(req.body);

        // Genera un hash seguro de la contraseña usando bcrypt
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        userSchema
            .findByIdAndUpdate(id, { user, name, surname, password: hashedPassword, email, ref_img, ref_panel, ref_links })
            .then((data) => {
                /*  io.emit('longGoalPatch', { id: id, data: { user, name, surname } }); */
                console.log("Usuario id " + id + " ha sido actualizada.");
                res.json(data)
            })
            .catch((error) => res.json({ message: error }));
    });

    /* router.get('/users/:email', (req, res) => {
            const { email } = req.params;
            userSchema
                .findById(email)
                .then((data) => res.json(data))
                .catch((error) => res.json({ message: error }))
        }); */
    return router
}