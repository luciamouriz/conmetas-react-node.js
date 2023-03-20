const express = require("express")
const longGoalsSchema = require("../models/long-goals-model")
const router = express.Router();

router.post('/long-goals', (req, res) => {
    const user = longGoalsSchema(req.body)
    user
        .save()
        .then((data) => res.json(data))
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


module.exports = router