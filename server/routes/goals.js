const express = require("express")
const longGoalsSchema = require("../models/long-goals-model")
const shortGoalsSchema = require("../models/short-goals-model")
const userSchema = require("../models/user-model")
const activitiessSchema = require("../models/activities-model");
const router = express.Router();

module.exports = function (io) {

    //ACTIVIDADES
    router.get('/activities/:id', (req, res) => {
        const { id } = req.params;
        activitiessSchema
            .find({ ref_goal: id })
            .then((data) => res.json(data))
            .catch((error) => res.json({ message: error }))
    });

    router.get('/activities', (req, res) => {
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
                console.log("Actividad " + data + " se a añadido.");
                res.json(data)
            })
            .catch((error) => res.json({ message: error }))
    });

    router.patch('/activities/:id', (req, res) => {
        const { id } = req.params;
        const { title , description,  link } = activitiessSchema(req.body)
        activitiessSchema
            .findByIdAndUpdate(id, { title , description,  link })
            .then((data) => {
               /*  io.emit('shortGoalPatch', { id: id, data: { description: description, start_time: start_time, end_time: end_time, ref_long_goals: ref_long_goals } }); */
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
              /*   io.emit('longGoalDelete', id) */
                console.log("Actividad con id " + id + " ha sido eliminada.");
                res.json({ message: 'Successfully deletedDDD.' })
            })
            .catch((error) => res.json({ message: error }));
    });

    ////GOALS////////////////////////////////////////////////////////
    router.post('/long-goals', async (req, res) => {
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
                io.emit('longGoalDelete', id)
                console.log("Meta Long con id " + id + " ha sido eliminada.");
                res.json({ message: 'Successfully deletedDDD.' })
            })
            .catch((error) => res.json({ message: error }));
    });

    router.patch('/long-goals/:id', (req, res) => {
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
    router.post('/short-goals', (req, res) => {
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
            .then(() => {
                io.emit('shortGoalDelete', id)
                console.log("Meta Short con id " + id + " ha sido eliminada.");
                res.json({ message: 'Successfully deleted.' })
            })
            .catch((error) => res.json({ message: error }));
    });

    router.patch('/short-goals/:id', (req, res) => {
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