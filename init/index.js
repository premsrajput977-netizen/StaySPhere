const mongoose =require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing");
MONGO_URL ="mongodb://127.0.0.1:27017/StaySphere";


async function main(){
    await mongoose.connect(MONGO_URL);
}

main()
.then(() =>{
    console.log("connected to db");

})
.catch((err) =>{
    console.log(err);
});
const initDB = async() =>{
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj) =>({...obj,owner:"6a43723e24342093ed1d8718"}));
    await Listing.insertMany(initData.data);
    console.log("data was initialised");
   
};
initDB();