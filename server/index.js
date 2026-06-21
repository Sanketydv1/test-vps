import express from "express";
import cors from "cors";

const app = express();

app.use(express.json());
app.use(cors(
   {
     origin : [
        "http://localhost:5173",
        "http://localhost:5174",
        "http://localhost:3000",
        "http://157.173.220.211:5173"
    ],
    credentials : true,
    // methods : ["GET", "POST" , "PUT" , "DELETE"],
    // allowedHeaders : ["Content-Type" , "Authorization"]
   }
));

//API Route
app.get("/api/message" , (req,res) => {
    res.json({message : "Hello from sanket server"})
})

const PORT = 4004 ;

app.listen(PORT , "0.0.0.0" , () => {
    console.log(`Server is running at ${PORT}`);   
});