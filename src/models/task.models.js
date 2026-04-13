const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
    id:{
        type:Number,
        required: true,
        unique:true
    },
    title:{
        type:String,
        required: true
    },
    completed:{
        type:Boolean,
    },
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref: "User"
    }
},{timestamps:true});


const Task = mongoose.model("Task", taskSchema)

module.exports = Task