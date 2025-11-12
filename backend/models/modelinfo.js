const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const model_schema = new Schema({
    title:{type:String,required:true},
    status:{type:String,default:"Pending"},
},{timestamps:true});


module.exports = mongoose.model('To-do',model_schema);