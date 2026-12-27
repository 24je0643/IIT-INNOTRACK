import express from 'express';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.route.js';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import { connectDB } from './db/connectDB.js';
import path from "path";

import predictionRoutes from './routes/prediction.route.js';
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;
const __dirname=path.resolve();
app.use(cors({ 
  origin: ['http://localhost:5173', 'exp://172.22.59.207:8081','http://localhost:8081'], 
  credentials: true 
}));

app.use(express.json());
app.use(cookieParser());
app.use("/api/auth",authRoutes);
app.use('/api/predictions', predictionRoutes);

if(process.env.NODE_ENV==="production"){
  app.use(express.static(path.join(__dirname,"/frontend/dist")));
  app.get("*",(req,res)=>{
    res.sendFile(path.resolve(__dirname,"frontend","dist","index.html"));
  });
}


app.listen(PORT, () => {
  connectDB();
  console.log('Server is running on port:', PORT);
});



