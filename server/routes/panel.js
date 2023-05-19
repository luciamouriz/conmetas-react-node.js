const express = require("express")
const router = express.Router();
const panelSchema = require("../models/panel-model")

module.exports = function (io) {

    router.post('/panel-pics', (req, res) => {
        const panel = panelSchema(req.body)
        panel
            .save()
            .then((data) => {
                /*  io.emit('shortGoalPost', data) */
                console.log("PANEL " + data + " se a añadido.");
                res.json(data)
            })
            .catch((error) => res.json({ message: error }))
    });

    //GET users
    router.get('/panel-pics', (req, res) => {
        panelSchema
            .find()
            .then((data) => res.json(data))
            .catch((error) => res.json({ message: error }))
    });

    router.patch('/panel-pics/:id', (req, res) => {
        const { id } = req.params;
        const { ref_pics } = panelSchema(req.body);

        panelSchema
            .findById(id)
            .then((panel) => {
                if (!panel) {
                    return res.status(404).json({ error: 'No se encontró el panel con el ID proporcionado' });
                }

                // Comprobar si el id ya existe en el array ref_pics
                const index = panel.ref_pics.findIndex(filename => filename === id);

                if (index !== -1) {
                    // El id ya existe, enviar respuesta de error
                    return res.status(400).json({ error: 'El ID ya existe en el array ref_pics' });
                }

                // Buscar un hueco en el array ref_pics
                const emptyIndex = panel.ref_pics.findIndex(filename => !filename);

                if (emptyIndex !== -1) {
                    // Hay un hueco en el array, actualizar el filename
                    panel.ref_pics[emptyIndex] = id;
                } else {
                    // No hay hueco en el array, agregar el filename al final
                    panel.ref_pics.push(id);
                }

                // Guardar los cambios en el panel
                return panel.save();
            })
            .then((data) => {
                /* io.emit('shortGoalPatch', { id: id, data: { description: description, start_time: start_time, end_time: end_time, ref_long_goals: ref_long_goals } }); */
                console.log("PANEL con ID " + id + " ha sido actualizado.");
                res.json(data);
            })
            .catch((error) => res.json({ message: error }));
    });

    return router
}