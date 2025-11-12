const Recmodel = require('../models/modelinfo');
const mongoose = require('mongoose');


//Fetching all entries
const getAllEntries = async(req, res) => {
    const recco = await Recmodel.find({});
    res.status(200).json(recco);
}

//Posting an entry
const createEntry = async(req, res) => {
    const{ title,status } = req.body;

    try{
        const newrec = await Recmodel.create({title,status});
        res.status(200).json(newrec);
    }
    catch(error){
        res.status(400).json({ error: error.message });
    }
}

//Deleting an entry
const deleteEntry = async(req,res) => {
    const {id}  = req.params
    const rec = await Recmodel.findOneAndDelete({title});

    if(!rec)
    {
        res.status(404).json({error:"No such entry found"});
    }

    res.status(200).json(rec);
}


const updateEntry= async (req, res) => {
  const { id } = req.params;

  try {
    const updatedTask = await Recmodel.findByIdAndUpdate(
      id,
      req.body,
      { new: true } // returns updated document
    );

    if (!updatedTask) {
      return res.status(404).json({ error: "Task not found" });
    }

    res.status(200).json(updatedTask);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};


module.exports = {createEntry,getAllEntries,deleteEntry,updateEntry};