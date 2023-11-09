const express = require("express")
const activitiessSchema = require("../models/activities-model");
const router = express.Router();
const authMiddleware = require('../authMiddleware');

module.exports = function (io) {

    //ACTIVIDADES
    router.get('/activities/:id', authMiddleware, (req, res) => {
        const { id } = req.params;
        activitiessSchema
            .find({ ref_goal: id })
            .then((data) => res.json(data))
            .catch((error) => res.json({ message: error }))
    });

    router.get('/activities', authMiddleware, (req, res) => {
        activitiessSchema
            .find()
            .then((data) => res.json(data))
            .catch((error) => res.json({ message: error }))
    });


    router.post('/activities', async (req, res) => {
        const activity = await activitiessSchema(req.body)
        activity
            .save()
            .then((data) => {
                io.emit('activitiesPost', data)
                console.log("Actividad " + data + " se a añadido.");
                res.json(data)
            })
            .catch((error) => res.json({ message: error }))
    });

    router.patch('/activities/:id', authMiddleware, (req, res) => {
        const { id } = req.params;
        const { title, description, link, ref_file } = activitiessSchema(req.body)
        activitiessSchema
            .findByIdAndUpdate(id, { title, description, link, ref_file })
            .then((data) => {
                io.emit('activitiesPatch', { id: id, data: { description: description, title: title, link: link, ref_file: ref_file } });
                console.log("Actividad con id " + id + " ha sido actualizada.");
                res.json(data)
            })
            .catch((error) => res.json({ message: error }));
    });

    router.delete('/activities/:id', (req, res) => {
        const { id } = req.params;
        activitiessSchema
            .findByIdAndDelete(id)
            .then(() => {
                io.emit('activitiesDelete', id)
                console.log("Actividad con id " + id + " ha sido eliminada.");
                res.json({ message: 'Successfully deletedDDD.' })
            })
            .catch((error) => res.json({ message: error }));
    });

    router.delete('/activities/user/:ref_user', (req, res) => {
        const { ref_user } = req.params;
        activitiessSchema
            .deleteMany({ ref_user: ref_user })
            .then(() => {
                io.emit('activitiesDelete', ref_user)
                console.log("Actividad con id " + ref_user + " ha sido eliminada.");
                res.json({ message: 'Successfully deletedDDD.' })
            })
            .catch((error) => res.json({ message: error }));
    });

    return router
}