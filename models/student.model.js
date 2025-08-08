import mongoose, { Schema } from "mongoose";

const studentSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    class: {
        type: String,
        required: true
    },
    rollNo: {
        type: Number,
        required: true
    },
   classes: [
    {
        type: mongoose.ObjectId,
        ref: 'Clas'
    }
   ],
   subjects: [
    {
        type: mongoose.ObjectId,
        ref: 'Subject'
    }
   ]
}, {timestamps: true})

export const Student = mongoose.model('Student', studentSchema)