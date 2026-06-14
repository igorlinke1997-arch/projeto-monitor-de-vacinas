const { MongoClient } = require("mongodb");

const client = new MongoClient("mongodb://localhost:27017");

async function teste() {
    try {
        await client.connect();
        console.log("MongoDB conectado!");
        await client.close();
    } catch (e) {
        console.log(e);
    }
}

teste();