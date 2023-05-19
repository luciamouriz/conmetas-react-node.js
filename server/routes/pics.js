const express = require("express")
const router = express.Router();
const picsSchema = require("../models/pics-model")

module.exports = function (io) {

    router.post('/pics', (req, res) => {
        const panel = picsSchema(req.body)
        panel
            .save()
            .then((data) => {
                /*  io.emit('shortGoalPost', data) */
                console.log("PIC " + data + " se a añadido.");
                res.json(data)
            })
            .catch((error) => res.json({ message: error }))
    });

    //GET users
    router.get('/pics', (req, res) => {
        picsSchema
            .find()
            .then((data) => res.json(data))
            .catch((error) => res.json({ message: error }))
    });

   

    return router
}