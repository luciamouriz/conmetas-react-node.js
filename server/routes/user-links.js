const express = require("express")
const router = express.Router();
const userLinksSchema = require("../models/user-links-model")
const authMiddleware = require('../authMiddleware');

module.exports = function (io) {

    router.post('/user-links', authMiddleware, (req, res) => {
        const rrss = userLinksSchema(req.body)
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
    router.get('/user-links', authMiddleware, (req, res) => {
        userLinksSchema
            .find()
            .then((data) => res.json(data))
            .catch((error) => res.json({ message: error }))
    });


    router.get('/user-links/:id', authMiddleware, (req, res) => {
        const { id } = req.params;
        userLinksSchema
            .find({ ref_user: id })
            .then((data) => res.json(data))
            .catch((error) => res.json({ message: error }))
    });

    router.patch('/user-links/:id', authMiddleware, (req, res) => {
        const { id } = req.params;
        const { facebook, instagram, lindedin, twitter, pinterest, youtube, github, codepen, notion } = userLinksSchema(req.body);
        userLinksSchema
            .findByIdAndUpdate(id, { facebook, instagram, lindedin, twitter, pinterest, youtube, github, codepen, notion })
            .then((data) => {
                /*  io.emit('longGoalPatch', { id: id, data: { user, name, surname } }); */
                console.log("Enlaces de usuario id " + id + " ha sido actualizada.");
                res.json(data)
            })
            .catch((error) => res.json({ message: error }));
    });

    return router
}