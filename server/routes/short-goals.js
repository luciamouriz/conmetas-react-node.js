const express = require("express")
const shortGoalsSchema = require("../models/short-goals-model")
const router = express.Router();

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


module.exports = router