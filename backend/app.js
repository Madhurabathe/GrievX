import express from 'express'
const app = express();
import dotenv from 'dotenv'
import {connectDatabase} from './dbConnect.js'
import errorMiddleware from './middlewares/errors.js'
import cookieParser from 'cookie-parser'
import cors from 'cors'



dotenv.config({path:"./config/config.env"});


//Connecting to Database 
connectDatabase();
 
//Handle Uncaugh Exceptions
process.on("uncaughtExceptions", (err)=>{
    console.log(`Error : ${err}`);
    console.log("Shutting down due to uncaught Exception");
    process.exit(1);
});

// allow larger JSON payloads (for optional base64 profile images)
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));
// Enable CORS for frontend and allow credentials (cookies)
app.use(
    cors({
        origin: process.env.FRONTEND_URL,
        credentials: true,
    })
);
app.set('query parser', 'extended');
app.use(cookieParser());



import productRoutes from "./routes/products.js";
import userRoutes from "./routes/users.js";
import complaintRoutes from "./routes/complaints.js";


app.use("/api/v1", productRoutes);
app.use("/api/v1", userRoutes);
app.use("/api/v1", complaintRoutes);



// Error handling 
app.use(errorMiddleware)

const server = app.listen(process.env.PORT, ()=>{
    console.log(`The server is running on the Port ${process.env.PORT} in ${process.env.NODE_ENV} mode`);
});

// Handle Unhandled Promise Rejection
process.on("handledRejection", (err) =>{
    console.log(`Error : ${err}`);
    console.log("Shutting down server due to unhandled Promise Rejection");
    server.close(()=>{
        process.exit(1);
    });
});