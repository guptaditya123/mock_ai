import dotenv from 'dotenv';
import mongoose from 'mongoose';

dotenv.config();

export const connectDb=async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI as string);
        console.log("mongodb connected")
    }catch(error){
        console.error('Error connecting to the database:', error);
        process.exit(1);
    }
}