import { Student } from "../models/student.model.js"


export const addStudent = async (req, res) => {
    try {
        const data = new Student(req.body)
        const saveData = await data.save()

        res.status(200).json({ msg: "Data Saved", saveData })
    } catch (error) {
        console.error(error)
    }
}

export const subjectList = async (req, res) => {
    try {
        const { search = '' } = req.query;
        const list = await Student.aggregate([
            {
                $match: {
                    name: { $regex: search, $options: "i" }
                }
            },
            {
                $lookup: {
                    from: "subjects",
                    localField: "subjects",
                    foreignField: "_id",
                    as: "subjectName"
                }
            },
            // {
            //     $unwind: "$subjectName",
            // },
            {
                $project: {
                    name: 1,
                    subjectName: "$subjectName.subjectName"
                }
            }
        ])
        res.status(200).json(list)
    } catch (error) {
        console.error(error)
    }
}