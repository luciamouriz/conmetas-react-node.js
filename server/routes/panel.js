const express = require("express")
const router = express.Router();
const panelSchema = require("../models/panel-model")

module.exports = function (io) {

    router.post('/panel', (req, res) => {
        const panel = panelSchema(req.body)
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
    router.get('/panel', (req, res) => {
        panelSchema
            .find()
            .then((data) => res.json(data))
            .catch((error) => res.json({ message: error }))
    });

   

    return router
}