import { Clas } from "../models/class.model.js"


export const addClass = async (req, res) => {
    try{
        const data = new Clas(req.body)
        const saveData = await data.save()

        res.status(200).json({msg: "Data Saved", saveData})
    }catch(error) {
        console.error(error)
    }
}