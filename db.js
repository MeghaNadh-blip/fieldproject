const { MongoClient } = require("mongodb");

async function main() {
  const uri = "mongodb://127.0.0.1:27017";
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const db = client.db("watchhub");
    const users = db.collection("users");

    const result = await users.insertOne({
      name: "Test User",
      email: "test@example.com",
      createdAt: new Date(),
    });

    console.log("Inserted document with id:", result.insertedId);
  } catch (err) {
    console.error("MongoDB error:", err);
  } finally {
    await client.close();
  }
}

main();
