const express = require("express")
const router = express.Router();
const panelSchema = require("../models/panel-model")

module.exports = function (io) {

    router.post('/panel-pics', async (req, res) => {
        const { ref_pics, position } = req.body;

        try {
            const newPanel = new panelSchema({
                ref_pics: Array.from({ length: position }).fill("") // Crea un array con posiciones vacías
            });

            newPanel.ref_pics[position] = ref_pics; // Agrega el elemento en la posición especificada

            const savedPanel = await newPanel.save();

            console.log(`PANEL ${savedPanel} se ha creado con elemento en posición ${position}.`);
            res.json(savedPanel);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    });

    //GET 
    router.get('/panel-pics', (req, res) => {
        panelSchema
            .find()
            .then((data) => res.json(data))
            .catch((error) => res.json({ message: error }))
    });

    router.get('/panel-pics/:id', (req, res) => {
        const { id } = req.params;
        panelSchema
            .findById(id)
            .then((data) => res.json(data))
            .catch((error) => res.json({ message: error }))
    });

    router.patch('/panel-pics/:id', (req, res) => {
        const { id } = req.params;
        const { ref_pics, position } = req.body;

        panelSchema
            .findById(id)
            .then((panel) => {

                if (!panel) {
                    return res.status(404).json({ error: 'No se encontró el panel con el ID proporcionado' });
                }

                panel.ref_pics[position] = ref_pics;

                // Guardar los cambios en el panel
                return panel.save();
            })

            .then((data) => {
                /* io.emit('shortGoalPatch', { id: id, data: { description: description, start_time: start_time, end_time: end_time, ref_long_goals: ref_long_goals } }); */
                console.log("PANEL con ID " + id + " ha sido actualizado. Posicion " + position);
                res.json(data);
            })
            .catch((error) => res.json({ message: error }));
    });

    router.delete('/panel-pics/:id/:position', (req, res) => {
        const { id, position } = req.params;

        panelSchema
            .findById(id)
            .then((panel) => {
                if (!panel) {
                    return res.status(404).json({ error: 'No se encontró el panel con el ID proporcionado' });
                }

                panel.ref_pics[position] = "";

                // Guardar los cambios en el panel
                return panel.save();
            })
            .then((data) => {
                console.log(`Elemento en posición ${position} de PANEL con ID ${id} ha sido eliminado.`);
                res.json(data);
            })
            .catch((error) => res.json({ message: error }));
    });
    return router
}