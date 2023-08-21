const express = require("express")
const bcrypt = require('bcryptjs');
const nodemailer = require('nodemailer');
const router = express.Router();
const userSchema = require("../models/user-model")

// Configura el transporter de nodemailer para enviar correos electrónicos
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'luciamouriz91@gmail.com', // Reemplaza con tus credenciales de correo electrónico
      pass: 'Pclucia150.' // Reemplaza con tu contraseña de correo electrónico
    }
  });

module.exports = function (io) {

    router.post('/login', async (req, res) => {
        const { user, email, password } = req.body;

        try {
            // Busca el usuario en la base de datos por el nombre de usuario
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
        const { user, email, name, surname, password, date } = req.body;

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
                password: hashedPassword,
              
            });

            // Guarda el usuario en la base de datos
            await newUser.save();
            // Envía el correo electrónico de confirmación
            const mailOptions = {
                from: 'luciamouriz91@gmail.com', // Reemplaza con tu correo electrónico
                to: email,
                subject: 'Registro exitoso',
                text: 'Bienvenido a nuestra aplicación. Tu registro ha sido exitoso.'
            };

            transporter.sendMail(mailOptions, (error, info) => {
                if (error) {
                    console.log('Error al enviar el correo electrónico:', error);
                } else {
                    console.log('Correo electrónico enviado:', info.response);
                }
            });
            console.log('Usuario ' + newUser.user + ' se ha añadido correctamente.');
            res.status(201).json(newUser);
        } catch (error) {
            console.error('Error al registrar el usuario:', error);
            res.status(500).json({ message: 'Error al registrar el usuario.', error });
        }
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

    router.patch('/users/:id', (req, res) => {
        const { id } = req.params;
        const { user, name, surname, email, ref_img, ref_panel, ref_links } = userSchema(req.body);
        userSchema
            .findByIdAndUpdate(id, { user, name, surname, email, ref_img, ref_panel, ref_links })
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