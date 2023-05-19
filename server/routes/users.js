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

    router.get('/users/:id', (req, res) => {
        const { id } = req.params;
        userSchema
            .findById(id)
            .then((data) => res.json(data))
            .catch((error) => res.json({ message: error }))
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