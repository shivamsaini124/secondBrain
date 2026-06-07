import dotenv from "dotenv";
import express from "express"
import router from "./routes.js";
import mongoose from "mongoose";
import cors from "cors";

dotenv.config();

const app = express();

app.use(express.json());

//Add routes here
app.use(cors());
app.use("/api/v1", router);

async function start(){
    const mongoURL = process.env.MONGODB_URL;
    if(mongoURL === undefined){
        console.log("Failed to Load MongoDB URL\n Exiting");
        return;
    }

    let port = process.env.PORT;
    if(port === undefined){
        console.log("Failed to Load port, fallback to 3000");
        port = "3000";
    }
    mongoose.connect(mongoURL);
    app.listen(port, () => 
        {console.log(`server running at ${port}`)}
    );
}

if(process.env.mode === "dev"){
    start();
}

export default app;