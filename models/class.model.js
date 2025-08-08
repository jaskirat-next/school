import mongoose, { Schema } from "mongoose";

const classSchema = new Schema({
    teacherName: {
        type: String,
        required: true
    },
    startTime: {
        type: Date,
        default: null
    },
    endTime: {
        type: Date,
        default: null
}
}, {timestamps: true})

export const Clas = mongoose.model('Clas', classSchema) 