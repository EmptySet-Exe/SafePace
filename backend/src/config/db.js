import mongoose from "mongoose";


export const connectDB = async () =>
    {
        try
        {
            const conn = await mongoose.connect("mongodb+srv://smezardieu_db_user:pfzR3LybYyEhcGp@safepace.oqygfyq.mongodb.net/");
            // console.log(`MONGODB CONNECTED TO ${conn.connection.host}`);
            console.log("MONGODB CONNECTED TO DB!!!");
        }
        catch(error)
        {
            console.error("Error connecting to MONGODB!!!", error);
            process.exit(1);
        }
    };