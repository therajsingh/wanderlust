const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

// const MONGO_URL = 'mongodb://127.0.0.1:27017/wanderlust';
const MONGO_URL = 'mongodb+srv://rajsinghrk7786_db_user:usIxvFFNXu3ArXim@clusterone.1n4hfaj.mongodb.net/wanderlust';

main()
.then(()=>{
    console.log("connected to db...");
}).catch((err)=>{
    console.log(err);
})

async function main() {
  await mongoose.connect(MONGO_URL);
}


const initDB = async()=>{
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj)=>({...obj,owner:"696a2d952f8759069680a73f"}));
    await Listing.insertMany(initData.data);
    console.log("data was initialized");
};

initDB();