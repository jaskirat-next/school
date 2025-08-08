import express from "express";
import { addClass } from "../controllers/class.controller.js";
import { addSubject } from "../controllers/subject.controller.js";
import { addStudent, subjectList } from "../controllers/student.controller.js";

const route = express.Router();

route.post('/addClass', addClass)
route.post('/addSubject', addSubject)
route.post('/addStudent', addStudent)
route.get('/subjectList', subjectList)
export default route