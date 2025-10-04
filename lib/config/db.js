import mongoose from "mongoose";

export const connectDB = async () =>{
  await mongoose.connect('mongodb+srv://gjanuar776_db_user:007007007@cluster0.s5raftx.mongodb.net/blog-app');
  console.log("DB Connected");
  
}