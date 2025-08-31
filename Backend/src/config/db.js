import mongoose from "mongoose";

export const connectdb = async () =>{
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("DATABASE connected");
    }catch(error){
      console.error("Error connecting to DATABASE", error);
      process.exit(1); // exit with failure (if exit with 0 means success)
    }
}




// mongodb+srv://ij653588_db_user:dxoWgUjOE3mSbh1j@cluster0.dtpf2yu.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0