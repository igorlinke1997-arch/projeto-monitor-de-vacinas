const { MongoClient } = require("mongodb");

const url = "mongodb://localhost:27017";

const client = new MongoClient(url);

async function conectar() {
    try {
        await client.connect();
        console.log("✅ Conectado ao MongoDB!");

        const db = client.db("smart_city_health");
        console.log("Banco:", db.databaseName);

        await client.close();
    } catch (err) {
        console.log(err);
    }
}

conectar();