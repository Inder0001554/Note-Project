import mongoose from "mongoose";

//create a schema 
//create model of that sschema

const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        require: true,
    },
    content:{
        type:String, 
        require: true,
    },
    
},
{timestamps: true} // createdAt, updatedAt
);

const Note = mongoose.model("Note", noteSchema)

export default Note;