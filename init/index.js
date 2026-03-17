const mongoose = require('mongoose');
let {data} = require("./data");
const Listing = require("../models/listing");

const MONGO_URL = "mongodb+srv://p7266634_db_user:ot0DbKy4fHlGmx2B@cluster1.ypivlrg.mongodb.net/?appName=Cluster1";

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
    data = data.map((obj) => ({...obj, owner: "69b721ca71fd8210264222ac" }));
    const sampleListings = await Listing.insertMany(data);
    console.log(sampleListings);
}

sampleData();