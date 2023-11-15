const express = require("express")
const bcrypt = require('bcryptjs');
const nodemailer = require('nodemailer');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const router = express.Router();
const userSchema = require("../models/user-model")
const authMiddleware = require('../authMiddleware');

const emailFrom = '"conmetas" <administracion@conmetas.es>'
const URL = "https://conmetas.es";
/* const URL = "http://localhost:5000";  */


/* const emailFrom = "luciamouriz91@gmail.com"
const URL = "http://localhost:5000"; */

// Configura el transporter de nodemailer para enviar correos electrónicos
const transporter = nodemailer.createTransport({
    /* service: 'gmail',
    auth: {
        user: 'luciamouriz91@gmail.com', // Reemplaza con tus credenciales de correo electrónico
        pass: 'fgcb nypw aqka uaam' // Reemplaza con tu contraseña de correo electrónico
    } */
    service: 'smtp', // Puedes usar 'smtp' o 'sendmail' según tu configuración
    host: 'smtp.ionos.es', // Reemplaza con la dirección de tu servidor SMTP
    port: 587, // El puerto SMTP, suele ser 587 o 465 para TLS o SSL
    secure: false, // Cambia a true si estás utilizando SSL
    auth: {
        user: 'administracion@conmetas.es', // Reemplaza con tu dirección de correo
        pass: 'Pclucia150491.', // Reemplaza con tu contraseña
    },
});

module.exports = function (io) {

    router.get('/logout', (req, res) => {
        res.clearCookie('myToken');
        res.redirect('/');
    });

    router.post('/login', async (req, res) => {
        const { user, email, password } = req.body;

        try {
            // Busca el usuario en la base de datos por el nombre de usuario o email
            const existingUser = await userSchema.findOne({ user });
            const existingEmail = await userSchema.findOne({ email });

            if (!existingUser && !existingEmail) {
                return res.status(401).json({ message: 'Usuario no encontrado' });
            }
            // Verifica si el correo electrónico está verificado
            const userToCheck = existingUser || existingEmail;

            if (!userToCheck.isEmailVerified) {

                return res.status(401).json({ resendLink: true });
            }

            // Compara la contraseña proporcionada con el hash almacenado usando bcrypt
            const isMatch = await bcrypt.compare(password, !existingUser ? existingEmail.password : existingUser.password);

            if (!isMatch) {
                return res.status(401).json({ message: 'Contraseña incorrecta' });
            }
            // Genera un token JWT
            const expInSeconds = Math.floor(Date.now() / 1000) + (7 * 24 * 60 * 60);
            const token = jwt.sign({ user: user }, '150491191195', { expiresIn: expInSeconds });
            res.cookie('myToken', token, {
                httpOnly: true,
                /*  domain: "localhost",
                 path: '/', // Reemplaza con la ruta deseada */
            });


            res.status(200).json({
                id: userToCheck._id,
                user: userToCheck.user
            });

        } catch (error) {
            res.status(500).json({ message: 'Error al iniciar sesión.', error });
        }
    });


    router.post('/users', async (req, res) => {
        const { user, email, name, surname, password, date, ref_links, ref_img, ref_panel, phrase_motivational } = req.body;

        try {
            // Verifica si el usuario ya existe en la base de datos
            const existingUser = await userSchema.findOne({ user });
            const existingEmail = await userSchema.findOne({ email });

            if (existingUser) { //El usuario ya existe
                return res.status(400).json({ message: "errUser" });
            }
            if (existingEmail) { //El email ya existe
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
                ref_img,
                ref_panel,
                phrase_motivational,
                password: hashedPassword,

            });

            // Guarda el usuario en la base de datos
            await newUser.save();

            // Genera el token de confirmación
            const token = jwt.sign({ email: email }, '150491191195', { expiresIn: '24h' });
            const htmlContent = `
            <html>

            <head>
                <style>
                    table {
                        margin: 0;
                        padding: 0;
                        font-size: 20px;
                        font-family: arial, helvetica, sans-serif;
                        text-align: center;
                        color: #000;
                    }
            
                    .header {
                        width: 100%;
                        background-color: #80ded97e;
                        height: 250px;
                        border-radius: 0 0 30% 30%;
                    }
            
                    .footer{
                        width: 100%;
                        background-color: #805EAB;
                        color: #ffffff;
                        margin-top: 30px;
                    }

                    img {
                        margin-top: 30px;
                    }
            
                    .container {
                        text-align: center;
                        width: 100%;
            
                    }
            
                    .boton {
                        text-decoration: none;
                        color:#ffffff;
                        background-color: #805EAB;
                        padding: 15px 35px;
                        border-radius: 5px;
                        border: 1px solid transparent;
            
                    }
            
            
                    p {
                        line-height: 30px;
                    }

                    
                </style>
            </head>
            
            <body>
                <table class="header">
                    <tbody>
                        <tr>
                            <td>
                                 <img src="https://i.imgur.com/jeJJYfV.png" alt="Imagen logo conmetas">
                            </td>
                        </tr>
                    </tbody>
                </table>
                <table class='container'>
                    <tr>
                        <td>
                            <h1>¡Bienvenido/a a conmetas!</h1>
                        </td>
                    </tr>
                </table>
                <table class='container'>
                    <tr>
                        <td>
                            <p>Gracias por crearte una cuenta con nosotros. ¡Ya estas un paso mas cerca para cumplir tus metas!</p>
                        </td>
                    </tr>
                </table>
                <table class='container'>
                    <tr>
                        <td>
                            <p>Haz click en el siguiente botón para verificar tu correo electrónico</p>
                        </td>
                    </tr>
                </table>
                <table class='container'>
                    <tr>
                        <td>
                            <a class='boton' href="${URL}/api/verify-email/${token}" style="color:#ffffff">VERIFICAR CORREO ELECTRÓNICO</a>
                        </td>
                    </tr>
                </table>
                <table class='container'>
                    <tr>
                        <td>
                            <p>Si no funciona el botón copia y pega el siguiente enlace en una ventana del navegador</p>
                        </td>
                    </tr>
                </table>
                <table class='container'>
                    <tr>
                        <td>
                            <a href='${URL}/api/verify-email/${token}'>${URL}/api/verify-email/${token}</a></p>
                        </td>
                    </tr>
                </table>
                <table class="footer">
                    <tr>
                        <td>
                            <p>&copy; 2023 conmetas. Todos los derechos reservados</p>
                        </td>
                    </tr>
                </table>
            </body>
            
            </html>
          `;
            // Configura el correo de confirmación
            const mailOptions = {
                from: emailFrom,
                to: email,
                subject: 'Confirma tu registro en conmetas.es',
                html: htmlContent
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


    router.post('/resend-confirmation-email', async (req, res) => {
        const { email } = req.body;
        const { user } = req.body;

        try {
            // Busca al usuario por su dirección de correo electrónico
            const emailData = await userSchema.findOne({ email });
            const userData = await userSchema.findOne({ user });
            let token;

            if (!userData && !emailData) {
                // El usuario no existe, maneja este caso según tus necesidades
                return res.status(404).send('Usuario no encontrado.');
            }

            if (emailData) {
                // Genera un nuevo token de confirmación
                token = jwt.sign({ email: email }, '150491191195', { expiresIn: '24h' });
            } else {
                // Genera un nuevo token de confirmación
                token = jwt.sign({ email: userData.email }, '150491191195', { expiresIn: '24h' });

            }


            const htmlContent = `
            <html>

            <head>
                <style>
                    table {
                        margin: 0;
                        padding: 0;
                        font-size: 20px;
                        font-family: arial, helvetica, sans-serif;
                        text-align: center;
                        color: #000;
                    }
            
                    .header {
                        width: 100%;
                        background-color: #80ded97e;
                        height: 250px;
                        border-radius: 0 0 30% 30%;
                    }
            
                    img {
                        margin-top: 30px;
                    }
            
                    .container {
                        text-align: center;
                        width: 100%;
            
                    }
            
                    .boton {
                        text-decoration: none;
                        color:#ffffff;
                        background-color: #805EAB;
                        padding: 15px 35px;
                        border-radius: 5px;
                        border: 1px solid transparent;
            
                    }
            
            
                    p {
                        line-height: 30px;
                    }

                    
                </style>
            </head>
            
            <body>
                <table class="header">
                    <tbody>
                        <tr>
                            <td>
                                 <img src="https://i.imgur.com/jeJJYfV.png" alt="Imagen logo conmetas">
                            </td>
                        </tr>
                    </tbody>
                </table>
                <table class='container'>
                    <tr>
                        <td>
                            <h1>¡Bienvenido/a a conmetas!</h1>
                        </td>
                    </tr>
                </table>
                <table class='container'>
                    <tr>
                        <td>
                            <p>Gracias por crearte una cuenta con nosotros. ¡Ya estas un paso mas cerca para cumplir tus metas!</p>
                        </td>
                    </tr>
                </table>
                <table class='container'>
                    <tr>
                        <td>
                            <p>Haz click en el siguiente botón para verificar tu correo electrónico</p>
                        </td>
                    </tr>
                </table>
                <table class='container'>
                    <tr>
                        <td>
                            <a class='boton' href="${URL}/api/verify-email/${token}" style="color:#ffffff">VERIFICAR CORREO ELECTRÓNICO</a>
                        </td>
                    </tr>
                </table>
                <table class='container'>
                    <tr>
                        <td>
                            <p>Si no funciona el botón copia y pega el siguiente enlace en una ventana del navegador</p>
                        </td>
                    </tr>
                </table>
                <table class='container'>
                    <tr>
                        <td>
                            <a href='${URL}/api/verify-email/${token}'>${URL}/api/verify-email/${token}</a></p>
                        </td>
                    </tr>
                </table>
            </body>
            
            </html>
          `;
            // Configura el correo de confirmación
            const mailOptions = {
                from: emailFrom,
                to: emailData ? email : userData.email,
                subject: 'Confirma tu registro en conmetas.es',
                html: htmlContent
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

            res.status(200).json({ message: 'Correo de confirmación reenviado con éxito.' });
        } catch (error) {
            console.log('Error al reenviar el correo de confirmación:', error);
            res.status(500).send('Error al reenviar el correo de confirmación.');
        }
    });


    router.get('/verify-email/:token',  (req, res) => {
        const token = req.params.token;

        jwt.verify(token, '150491191195', async (err, decoded) => {
            if (err) {
                console.log('Error al verificar el token de confirmación: ' + err);
                res.status(403).send('Token de confirmación no válido.');
            } else {
                // Decodifica el token para obtener la dirección de correo electrónico
                const email = decoded.email;

                try {
                    // Busca el usuario por su dirección de correo electrónico
                    const user = await userSchema.findOne({ email });

                    if (!user) {
                        // Si no se encuentra el usuario, puedes manejarlo de acuerdo a tus necesidades
                        return res.status(404).send('Usuario no encontrado.');
                    }

                    // Actualiza la propiedad isEmailVerified a true
                    user.isEmailVerified = true;

                    // Guarda el usuario actualizado en la base de datos
                    await user.save();

                    res.status(200).send('Registro confirmado con éxito.');

                } catch (error) {
                    console.log('Error al actualizar el usuario:', error);
                    res.status(500).send('Error al confirmar el registro.');
                }
            }
        });
    });

    const generateRandomPassword = (length) => {
        const charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
        let password = '';
        for (let i = 0; i < length; i++) {
            const randomIndex = crypto.randomInt(charset.length);
            password += charset.charAt(randomIndex);
        }
        return password;
    }

    router.post('/recover-password', async (req, res) => {
        const { email } = req.body;
        const { user } = req.body;

        try {
            // Busca al usuario por su dirección de correo electrónico
            const emailData = await userSchema.findOne({ email });
            const userData = await userSchema.findOne({ user });


            if (!userData && !emailData) {
                // El usuario no existe, maneja este caso según tus necesidades
                return res.status(404).send('Usuario no encontrado.');
            }

            const newPassword = generateRandomPassword(8);
            // Genera un hash seguro de la contraseña usando bcrypt
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(newPassword, salt);

            if (emailData) {
                emailData.password = hashedPassword
                await emailData.save();
            } else {
                userData.password = hashedPassword;
                await userData.save();
            }

            const htmlContent = `
            <html>

            <head>
                <style>
                    table {
                        margin: 0;
                        padding: 0;
                        font-size: 20px;
                        font-family: arial, helvetica, sans-serif;
                        text-align: center;
                        color: #000;
                    }
            
                    .header {
                        width: 100%;
                        background-color: #80ded97e;
                        height: 250px;
                        border-radius: 0 0 30% 30%;
                    }
            
                    img {
                        margin-top: 30px;
                    }
            
                    .container {
                        text-align: center;
                        width: 100%;
            
                    }
            
            
                    p {
                        line-height: 30px;
                    }

                    
                </style>
            </head>
            
            <body>
                <table class="header">
                    <tbody>
                        <tr>
                            <td>
                                 <img src="https://i.imgur.com/jeJJYfV.png" alt="Imagen logo conmetas">
                            </td>
                        </tr>
                    </tbody>
                </table>
                <table class='container'>
                    <tr>
                        <td>
                            <h1>Restablece tu contraseña</h1>
                        </td>
                    </tr>
                </table>
                <table class='container'>
                    <tr>
                        <td>
                            <p>Tu contraseña nueva es: ${newPassword}</p>
                        </td>
                    </tr>
                </table>
               
            </body>
            
            </html>
          `;
            // Configura el correo de confirmación
            const mailOptions = {
                from: emailFrom,
                to: emailData ? email : userData.email,
                subject: 'Restablece tu contraseña conmetas.es',
                html: htmlContent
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

            res.status(200).json({ message: 'Correo de confirmación reenviado con éxito. Mira en la bandeja de entrada.' });
        } catch (error) {
            console.log('Error al reenviar el correo de confirmación:', error);
            res.status(500).json({ message: 'Error al reenviar el correo de confirmación.' });
        }
    });


    router.get('/verify-email/:token', authMiddleware, (req, res) => {
        const token = req.params.token;

        jwt.verify(token, '150491191195', async (err, decoded) => {
            if (err) {
                console.log('Error al verificar el token de confirmación: ' + err);
                res.status(403).send('Token de confirmación no válido.');
            } else {
                // Decodifica el token para obtener la dirección de correo electrónico
                const email = decoded.email;

                try {
                    // Busca el usuario por su dirección de correo electrónico
                    const user = await userSchema.findOne({ email });

                    if (!user) {
                        // Si no se encuentra el usuario, puedes manejarlo de acuerdo a tus necesidades
                        return res.status(404).send('Usuario no encontrado.');
                    }

                    // Actualiza la propiedad isEmailVerified a true
                    user.isEmailVerified = true;

                    // Guarda el usuario actualizado en la base de datos
                    await user.save();

                    res.status(200).send('Registro confirmado con éxito.');

                } catch (error) {
                    console.log('Error al actualizar el usuario:', error);
                    res.status(500).send('Error al confirmar el registro.');
                }
            }
        });
    });

    //GET users
    router.get('/users', authMiddleware, (req, res) => {
        userSchema
            .find()
            .then((data) => res.json(data))
            .catch((error) => res.json({ message: error }))
    });

    router.get('/users/:id', authMiddleware, (req, res) => {
        const { id } = req.params;
        userSchema
            .findById(id)
            .then((data) => res.json(data))
            .catch((error) => res.json({ message: error }))
    });

    router.get('/users/user/:user', authMiddleware, (req, res) => {
        const { user } = req.params;
        userSchema
            .find({ user: user })
            .then((data) => res.json(data))
            .catch((error) => res.json({ message: error }))
    });

    router.get('/users/email/:email', authMiddleware, (req, res) => {
        const { email } = req.params;
        userSchema
            .find({ email: email })
            .then((data) => res.json(data))
            .catch((error) => res.json({ message: error }))
    });

    router.patch('/users/:id', authMiddleware, async (req, res) => {
        const { id } = req.params;
        const { user, name, password, surname, email, phrase_motivational, ref_links, ref_img, ref_panel } = userSchema(req.body);

        // Si hay una contraseña que queremos cambiar , se generara otro hash para esta contraseña sino se queda igual
        if (password) {
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);
            userSchema
                .findByIdAndUpdate(id, { user, name, password: hashedPassword, surname, email, phrase_motivational, ref_links, ref_img, ref_panel })
                .then((data) => {
                    console.log("Usuario id " + id + " ha sido actualizada.");
                    res.json(data)
                })
                .catch((error) => res.json({ message: error }));
        } else {
            userSchema
                .findByIdAndUpdate(id, { user, name, password, surname, email, phrase_motivational, ref_links, ref_img, ref_panel })
                .then((data) => {
                    console.log("Usuario id " + id + " ha sido actualizada.");
                    res.json(data)
                })
                .catch((error) => res.json({ message: error }));
        }


    });

    router.delete('/users/:id', (req, res) => {
        const { id } = req.params;
        userSchema
            .findByIdAndDelete(id)
            .then(() => {
                console.log("Usuario con id " + id + " ha sido eliminada.");
                res.json({ message: 'Successfully deletedDDD.' })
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