const express = require("express");
const path = require("path");
const { MongoClient } = require("mongodb");

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017";
const DB_NAME = "watchhub";
const PRODUCTS_COLLECTION = "products";
const ORDERS_COLLECTION = "orders";

const defaultProducts = [
  { id: 1, name: "Apple Watch Series 9", price: 33900, category: "Smart", rating: 4.7, reviews: 5642, description: "Advanced health monitoring with GPS and cellular.", image: "https://m.media-amazon.com/images/I/71jmzS8wDPL._AC_UF1000,1000_QL80_.jpg" },
  { id: 2, name: "Rolex Submariner", price: 850000, category: "Luxury", rating: 4.9, reviews: 1125, description: "Iconic dive watch with premium Swiss craftsmanship.", image: "https://akm-img-a-in.tosshub.com/businesstoday/images/story/202411/6724b9f4bc902-rolex-deepsea-262018744-16x9.jpg?size=948:533" },
  { id: 3, name: "Casio Digital Classic", price: 2999, category: "Digital", rating: 4.4, reviews: 8931, description: "Retro digital watch with alarm, stopwatch, and LED backlight.", image: "https://m.media-amazon.com/images/I/61wzQ5j0GUL._SX522_.jpg" },
  { id: 4, name: "Titan Neo Analog", price: 6499, category: "Analog", rating: 4.3, reviews: 2240, description: "Elegant analog dial with stainless steel strap.", image: "https://m.media-amazon.com/images/I/51XESDZ6wGL._SX522_.jpg" },
  { id: 5, name: "Samsung Galaxy Watch 6", price: 27999, category: "Smart", rating: 4.6, reviews: 3980, description: "Complete wellness tracker with AMOLED display.", image: "https://m.media-amazon.com/images/I/61yL7-07GgL._AC_UY695_.jpg" },
  { id: 6, name: "Fossil Gen 6", price: 15999, category: "Smart", rating: 4.2, reviews: 1098, description: "Powered by Wear OS with premium design.", image: "https://m.media-amazon.com/images/I/81Nd8d6DqmL._AC_UY695_.jpg" },
  { id: 7, name: "Garmin Forerunner 265", price: 34999, category: "Smart", rating: 4.8, reviews: 2331, description: "GPS running watch with advanced performance metrics.", image: "https://m.media-amazon.com/images/I/71iC9fO2MHL._AC_UY695_.jpg" },
  { id: 8, name: "TAG Heuer Carrera", price: 185000, category: "Luxury", rating: 4.9, reviews: 605, description: "Luxury chronograph with iconic Carrera styling.", image: "https://m.media-amazon.com/images/I/71uF0i8+KGL._AC_UY695_.jpg" },
  { id: 9, name: "Noise ColorFit Pro 4", price: 4999, category: "Smart", rating: 4.1, reviews: 7830, description: "Affordable smartwatch with bluetooth calling.", image: "https://m.media-amazon.com/images/I/61DdWr5F1BL._AC_UY695_.jpg" },
  { id: 10, name: "Amazfit Bip U Pro", price: 5499, category: "Digital", rating: 4.2, reviews: 4112, description: "Lightweight fitness band with excellent battery life.", image: "https://m.media-amazon.com/images/I/61ChEoUTlJL._AC_UY695_.jpg" },
  { id: 11, name: "Diesel Mega Chief", price: 12999, category: "Analog", rating: 4.0, reviews: 920, description: "Bold analog watch with chronograph features.", image: "https://m.media-amazon.com/images/I/61z-VlB7b7L._AC_UY695_.jpg" },
  { id: 12, name: "Michael Kors Bradshaw", price: 18999, category: "Analog", rating: 4.5, reviews: 1478, description: "Designer watch with polished gold-tone finish.", image: "https://m.media-amazon.com/images/I/71ZgB2z2SHL._AC_UY695_.jpg" }
];

const client = new MongoClient(MONGO_URI);

app.use(express.json());
app.use(express.static(path.join(__dirname)));

async function initDb() {
  await client.connect();
  const db = client.db(DB_NAME);
  const products = db.collection(PRODUCTS_COLLECTION);
  const count = await products.countDocuments();
  if (count === 0) {
    await products.insertMany(defaultProducts);
    console.log("Seeded default products into MongoDB.");
  }
  return db;
}

let db;

app.get("/api/products", async (req, res) => {
  try {
    const items = await db.collection(PRODUCTS_COLLECTION).find().toArray();
    res.json(items);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Unable to load products." });
  }
});

app.post("/api/orders", async (req, res) => {
  try {
    const order = req.body;
    order.createdAt = new Date();
    const result = await db.collection(ORDERS_COLLECTION).insertOne(order);
    res.json({ insertedId: result.insertedId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Unable to save order." });
  }
});

app.get("/api/orders", async (req, res) => {
  try {
    const orders = await db.collection(ORDERS_COLLECTION).find().sort({ createdAt: -1 }).toArray();
    res.json(orders);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Unable to load orders." });
  }
});

app.get("/orders", (req, res) => {
  res.sendFile(path.join(__dirname, "orders.html"));
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

async function start() {
  db = await initDb();
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

start().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
