const express = require("express")
const longGoalsSchema = require("../models/long-goals-model")
const shortGoalsSchema = require("../models/short-goals-model")
const router = express.Router();
const authMiddleware = require('../authMiddleware');

module.exports = function (io) {

    router.post('/long-goals', authMiddleware, async (req, res) => {
        const goals = await longGoalsSchema(req.body)
        goals
            .save()
            .then((data) => {
                io.emit('longGoalPost', data)
                console.log("Meta " + data + " se a añadido.");
                res.json(data)
            })
            .catch((error) => res.json({ message: error }))
    });

    //GET users
    router.get('/long-goals', authMiddleware, (req, res) => {
        longGoalsSchema
            .find()
            .then((data) => res.json(data))
            .catch((error) => res.json({ message: error }))
    });

    //GET 1 user
    router.get('/long-goals/:id', authMiddleware, (req, res) => {
        const { id } = req.params;
        longGoalsSchema
            .findById(id)
            .then((data) => res.json(data))
            .catch((error) => res.json({ message: error }))
    });

    //GET 1 user
    router.get('/long-goals/user/:id', authMiddleware, (req, res) => {
        const { id } = req.params;
        longGoalsSchema
            .find({ ref_user: id })
            .then((data) => res.json(data))
            .catch((error) => res.json({ message: error }))
    });


    router.delete('/long-goals/:id', authMiddleware, (req, res) => {
        const { id } = req.params;
        longGoalsSchema
            .findByIdAndDelete(id)
            .then(() => {
                io.emit('longGoalDelete', id)
                console.log("Meta Long con id " + id + " ha sido eliminada.");
                res.json({ message: 'Successfully deletedDDD.' })
            })
            .catch((error) => res.json({ message: error }));
    });

    router.delete('/long-goals/user/:ref_user', authMiddleware, (req, res) => {
        const { ref_user } = req.params;
        longGoalsSchema
            .deleteMany({ ref_user: ref_user })
            .then(() => {
                io.emit('longGoalDelete', ref_user)
                console.log("Meta Long con id " + ref_user + " ha sido eliminada.");
                res.json({ message: 'Successfully deletedDDD.' })
            })
            .catch((error) => res.json({ message: error }));
    });

    router.patch('/long-goals/:id', authMiddleware, (req, res) => {
        const { id } = req.params;
        const { description } = longGoalsSchema(req.body);
        longGoalsSchema
            .findByIdAndUpdate(id, { description })
            .then((data) => {
                io.emit('longGoalPatch', { id: id, data: { description } });
                console.log("Meta Long con id " + id + " ha sido actualizada.");
                res.json(data)
            })
            .catch((error) => res.json({ message: error }));
    });


    //SHORT GOALS
    router.post('/short-goals', authMiddleware, (req, res) => {
        const goals = shortGoalsSchema(req.body)
        goals
            .save()
            .then((data) => {
                io.emit('shortGoalPost', data)
                console.log("Meta " + data + " se a añadido.");
                res.json(data._id)
            })
            .catch((error) => res.json({ message: error }))
    });

    //GET users
    router.get('/short-goals', authMiddleware, (req, res) => {
        shortGoalsSchema
            .find()
            .then((data) => res.json(data))
            .catch((error) => res.json({ message: error }))
    });

    router.get('/short-goals/user/:id', authMiddleware, (req, res) => {
        const { id } = req.params;
        shortGoalsSchema
            .find({ ref_user: id })
            .then((data) => res.json(data))
            .catch((error) => res.json({ message: error }))
    });

    //GET 1 user
    router.get('/short-goals/:id', authMiddleware, (req, res) => {
        const { id } = req.params;
        shortGoalsSchema
            .findById(id)
            .then((data) => res.json(data))
            .catch((error) => res.json({ message: error }))
    });

    router.delete('/short-goals/:id', authMiddleware, (req, res) => {
        const { id } = req.params;
        shortGoalsSchema
            .findByIdAndDelete(id)
            .then(() => {
                io.emit('shortGoalDelete', id)
                console.log("Meta Short con id " + id + " ha sido eliminada.");
                res.json({ message: 'Successfully deleted.' })
            })
            .catch((error) => res.json({ message: error }));
    });

    router.delete('/short-goals/user/:ref_user', authMiddleware, (req, res) => {
        const { ref_user } = req.params;
        shortGoalsSchema
            .deleteMany({ ref_user: ref_user })
            .then(() => {
                io.emit('shortGoalDelete', ref_user)
                console.log("Meta Short con id " + ref_user + " ha sido eliminada.");
                res.json({ message: 'Successfully deleted.' })
            })
            .catch((error) => res.json({ message: error }));
    });

    router.patch('/short-goals/:id', authMiddleware, (req, res) => {
        const { id } = req.params;
        const { description, start_time, end_time, ref_long_goals } = shortGoalsSchema(req.body)
        shortGoalsSchema
            .findByIdAndUpdate(id, { description, start_time, end_time, ref_long_goals })
            .then((data) => {
                io.emit('shortGoalPatch', { id: id, data: { description: description, start_time: start_time, end_time: end_time, ref_long_goals: ref_long_goals } });
                console.log("Meta Short con id " + id + " ha sido actualizada.");
                res.json(data)
            })
            .catch((error) => res.json({ message: error }));
    });

    return router
}