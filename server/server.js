import express from "express";
import cors from "cors";
import dotenv from "dotenv";

//loading env variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

app.get("/api/health",(req,res)=>{
    res.status(200).json({
        success:"true",
        message:"Server is running",
    });
});

//PORT
const PORT=process.env.PORT||5000;

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});

