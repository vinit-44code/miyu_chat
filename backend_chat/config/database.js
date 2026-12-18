const mongoose = require("mongoose");

async function connectDb(params) {
    

    try{  

        await mongoose.connect(process.env.MONGO_URI);
        console.log("db is connected");


    }
    catch(err){

        console.log("Something went wrong");
        console.log(err);

    }


}

module.exports = connectDb;