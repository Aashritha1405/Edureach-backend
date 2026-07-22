import express from "express";
import cors from "cors";
import chatRoutes from './routes/chat.routes.js';
import errorhandler from './middleware/error-handler.middleware.js';

const app = express();
app.use(cors({
    origin:process.env.CLIENT_URL || "http://localhost:5000/api",
    credentials:true,
    methods:["POST"],
    allowedHeaders:["Content-Type"],
}))

app.use(express.json({limit:"10mb"}));
app.use('/api/chat',chatRoutes);
app.use((req,res)=> {
    res.status(404).json({success:false,message:"Route not found"});
})
export default app;
