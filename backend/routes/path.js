const express = require('express');
const router = express.Router();
const {createEntry,getAllEntries,deleteEntry,updateEntry}  = require('../controllers/recontroller');
const { updateMany } = require('../models/modelinfo');

// Sample route for getting all workouts
router.get('/', getAllEntries);

// Sample route for posting all workouts
router.post('/', createEntry);

// Sample route for getting all workouts
router.delete('/:title', deleteEntry);

// Sample route for updating a workout
router.patch('/:id', updateEntry);
module.exports = router;