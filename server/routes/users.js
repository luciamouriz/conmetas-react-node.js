const express = require("express")
const router = express.Router();
const userSchema = require("../models/user-model")

module.exports = function (io) {

    router.post('/users', (req, res) => {
        const user = userSchema(req.body)
        user
            .save()
            .then((data) => {
                /*  io.emit('shortGoalPost', data) */
                console.log("Usuario " + data + " se a añadido.");
                res.json(data)
            })
            .catch((error) => res.json({ message: error }))
    });

    //GET users
    router.get('/users', (req, res) => {
        userSchema
            .find()
            .then((data) => res.json(data))
            .catch((error) => res.json({ message: error }))
    });

    router.get('/users/:user', (req, res) => {
        const { user } = req.params;
        userSchema.findOne({ user })
            .then((user) => {
                if (!user) {
                    res.status(404).send(`Usuario \${username} no encontrado`);
                } else {
                    res.send(user);
                }
            })
            .catch((error) => {
                res.status(500).send(`Error interno del servidor: \${error}`);
            });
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