const express = require("express")
const router = express.Router();
const rrssSchema = require("../models/rrss-model")

module.exports = function (io) {

    router.post('/rrss', (req, res) => {
        const rrss = rrssSchema(req.body)
        rrss
            .save()
            .then((data) => {
                /*  io.emit('shortGoalPost', data) */
                console.log("RRSS " + data + " se a añadido.");
                res.json(data)
            })
            .catch((error) => res.json({ message: error }))
    });

    //GET users
    router.get('/rrss', (req, res) => {
        rrssSchema
            .find()
            .then((data) => res.json(data))
            .catch((error) => res.json({ message: error }))
    });

   

    return router
}