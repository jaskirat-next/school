import express, { urlencoded } from "express";
import dotenv from "dotenv"
import mongoose from "mongoose";
import route from "./routes/school.js";

const app = express();

dotenv.config();
app.use(express.json());
app.use(urlencoded({extended: true}));


app.use('/school', route)
const PORT = process.env.PORT;
const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI).then( () =>  {
    console.log("Database connected successfully");
    app.listen(PORT, () =>{
        console.log("PORT is connected on", PORT);
    })
}).catch( (error) => {
    console.error(error)
})
