const mongoose = require('mongoose');
let {data} = require("./data");
const Listing = require("../models/listing");

const MONGO_URL = "mongodb://127.0.0.1:27017/superNova";

main().then(() => {
    console.log("connected to DB");
})
.catch((err) => {
    console.log(err);
});

async function main() {
  await mongoose.connect(MONGO_URL);
}

const sampleData = async () => {
    await Listing.deleteMany();
    data = data.map((obj) => ({...obj, owner: "69a35caf969b08573c14e59e" }));
    const sampleListings = await Listing.insertMany(data);
    console.log(sampleListings);
}

sampleData();