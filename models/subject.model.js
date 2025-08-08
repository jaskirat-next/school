import mongoose, { Schema } from "mongoose";

const subjectSchema = new Schema({
    subjectName: {
        type: String,
        required: true
    }
},{timestamps: true})

export const Subject = mongoose.model('Subject', subjectSchema)