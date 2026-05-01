const express = require("express");
const path = require("path");
const { MongoClient } = require("mongodb");

const app = express();
const PORT = 3000;

// MongoDB
const MONGO_URI = "mongodb://127.0.0.1:27017";
const DB_NAME = "watchhub";

const client = new MongoClient(MONGO_URI);
let db;

app.use(express.json());

// ✅ Serve static files from root directory
app.use(express.static(__dirname));

// ✅ Serve index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// ✅ Default products (all 12 products with correct image paths)
const defaultProducts = [
  {
    id: 1,
    name: "Apple Watch Series 9",
    price: 33900,
    category: "Smart",
    rating: 4.7,
    reviews: 5642,
    description: "Advanced health monitoring with GPS and cellular.",
    image: "image.png",
  },
  {
    id: 2,
    name: "Rolex Submariner",
    price: 850000,
    category: "Luxury",
    rating: 4.9,
    reviews: 1125,
    description: "Iconic dive watch with premium Swiss craftsmanship.",
    image: "image1.png",
  },
  {
    id: 3,
    name: "Casio Digital Classic",
    price: 2999,
    category: "Digital",
    rating: 4.4,
    reviews: 8931,
    description: "Retro digital watch with alarm, stopwatch, and LED backlight.",
    image: "image2.png",
  },
  {
    id: 4,
    name: "Titan Neo Analog",
    price: 6499,
    category: "Analog",
    rating: 4.3,
    reviews: 2240,
    description: "Elegant analog dial with stainless steel strap.",
    image: "image3.png",
  },
  {
    id: 5,
    name: "Samsung Galaxy Watch 6",
    price: 27999,
    category: "Smart",
    rating: 4.6,
    reviews: 3980,
    description: "Complete wellness tracker with AMOLED display.",
    image: "image4.png",
  },
  {
    id: 6,
    name: "Fossil Gen 6",
    price: 15999,
    category: "Smart",
    rating: 4.2,
    reviews: 1098,
    description: "Powered by Wear OS with premium design.",
    image: "image5.png",
  },
  {
    id: 7,
    name: "Garmin Forerunner 265",
    price: 34999,
    category: "Smart",
    rating: 4.8,
    reviews: 2331,
    description: "GPS running watch with advanced performance metrics.",
    image: "image6.png",
  },
  {
    id: 8,
    name: "TAG Heuer Carrera",
    price: 185000,
    category: "Luxury",
    rating: 4.9,
    reviews: 605,
    description: "Luxury chronograph with iconic Carrera styling.",
    image: "image7.png",
  },
  {
    id: 9,
    name: "Noise ColorFit Pro 4",
    price: 4999,
    category: "Smart",
    rating: 4.1,
    reviews: 7830,
    description: "Affordable smartwatch with bluetooth calling.",
    image: "image8.png",
  },
  {
    id: 10,
    name: "Amazfit Bip U Pro",
    price: 5499,
    category: "Digital",
    rating: 4.2,
    reviews: 4112,
    description: "Lightweight fitness band with excellent battery life.",
    image: "image.png",
  },
  {
    id: 11,
    name: "Diesel Mega Chief",
    price: 12999,
    category: "Analog",
    rating: 4.0,
    reviews: 920,
    description: "Bold analog watch with chronograph features.",
    image: "image1.png",
  },
  {
    id: 12,
    name: "Michael Kors Bradshaw",
    price: 18999,
    category: "Analog",
    rating: 4.5,
    reviews: 1478,
    description: "Designer watch with polished gold-tone finish.",
    image: "image2.png",
  },
];

// ✅ Initialize DB
async function initDB() {
  await client.connect();
  db = client.db(DB_NAME);

  const products = db.collection("products");
  const count = await products.countDocuments();

  if (count === 0) {
    await products.insertMany(defaultProducts);
    console.log("Products inserted");
  }
}

// ✅ API routes
app.get("/api/products", async (req, res) => {
  const data = await db.collection("products").find().toArray();
  res.json(data);
});

app.get("/api/orders", async (req, res) => {
  const orders = await db.collection("orders").find().toArray();
  res.json(orders);
});

app.post("/api/orders", async (req, res) => {
  const order = req.body;
  order.createdAt = new Date();

  const result = await db.collection("orders").insertOne(order);
  res.json({ success: true, id: result.insertedId });
});

app.get("/orders", (req, res) => {
  res.sendFile(path.join(__dirname, "orders.html"));
});

// ✅ Start server
initDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
});