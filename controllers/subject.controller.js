import { Subject } from "../models/subject.model.js"


export const addSubject = async (req, res) => {
    try{
        const data = new Subject(req.body)
        const saveData = await data.save()

        res.status(200).json({msg: "Data Saved", saveData})
    }catch(error) {
        console.error(error)
    }
}