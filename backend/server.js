import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import cookieParser from "cookie-parser";
import connectDb from "./utils/db.js";
import router from "./routes/index.js";
import cloudinary from 'cloudinary';
import cartRoutes from './routes/cartRoute.js'
import paymentRoutes from './routes/orderRoute.js'
import authRoutes from './routes/auth.js'


const PORT = 5000;

const app = express();


dotenv.config({}); 


//Cloudinary configuration
cloudinary.v2.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET,
  });


const corsOptions = {
    origin: 'http://localhost:5173',
    credentials: true // Correct spelling
};

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser())

connectDb();

app.use(cors(corsOptions));

app.use("/api/cart", cartRoutes); // More specific path first
app.use("/api", router); // General API routes second
app.use("/api", paymentRoutes); // General API routes second
app.use('/api/auth',authRoutes);




app.listen(PORT , ()=>{
    console.log(`Server running at port ${PORT}`);
    
})