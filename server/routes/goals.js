const express = require("express")
const longGoalsSchema = require("../models/long-goals-model")
const shortGoalsSchema = require("../models/short-goals-model")
const router = express.Router();


module.exports = function (io) {
    router.post('/long-goals', async (req, res) => {
        const user = await longGoalsSchema(req.body)
        user
            .save()
            .then(data => {
                res.json(data);
            })
            .catch((error) => res.json({ message: error }))
    });

    //GET users
    router.get('/long-goals', (req, res) => {
        longGoalsSchema
            .find()
            .then((data) => res.json(data))
            .catch((error) => res.json({ message: error }))
    });

    //GET 1 user
    router.get('/long-goals/:id', (req, res) => {
        const { id } = req.params;
        longGoalsSchema
            .findById(id)
            .then((data) => res.json(data))
            .catch((error) => res.json({ message: error }))
    });

    router.delete('/long-goals/:id', (req, res) => {
        const { id } = req.params;
        longGoalsSchema
            .findByIdAndDelete(id)
            .then(() => {
                io.emit('goalDeleted', id)
                console.log("Goal with id " + id + " has been deleted.");
                res.json({ message: 'Successfully deleted.' })
            })
            .catch((error) => res.json({ message: error }));
    });


    router.post('/short-goals', (req, res) => {
        const user = shortGoalsSchema(req.body)
        user
            .save()
            .then((data) => res.json(data))
            .catch((error) => res.json({ message: error }))
    });

    //GET users
    router.get('/short-goals', (req, res) => {
        shortGoalsSchema
            .find()
            .then((data) => res.json(data))
            .catch((error) => res.json({ message: error }))
    });

    //GET 1 user
    router.get('/short-goals/:id', (req, res) => {
        const { id } = req.params;
        shortGoalsSchema
            .findById(id)
            .then((data) => res.json(data))
            .catch((error) => res.json({ message: error }))
    });

    router.delete('/short-goals/:id', (req, res) => {
        const { id } = req.params;
        shortGoalsSchema
            .findByIdAndDelete(id)
            .then(() => res.json({ message: 'Successfully deleted.' }))
            .catch((error) => res.json({ message: error }));
    });

    return router
}