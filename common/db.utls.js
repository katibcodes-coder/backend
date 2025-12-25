const mongoose = require("mongoose");
const dotenv = require("dotenv")
dotenv.config();
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.DB_CONNECT);
        console.log("DB connected successfyl");
    } catch (e) {
        console.log(e.message);
    }
}
module.exports =  connectDB ;