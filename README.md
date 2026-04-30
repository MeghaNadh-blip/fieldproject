# WatchHub

A simple watch store app with a MongoDB-backed Node.js backend.

## What it includes

- `index.html` store front-end UI
- `server.js` Express backend
- `orders.html` admin page for saved orders
- MongoDB integration via `mongodb` driver
- `/api/products` and `/api/orders` endpoints
- `db.js` sample script to insert a test document

## Run locally

1. Start MongoDB locally:
   - `brew services start mongodb-community`
   - or `mongod --dbpath ~/mongodb-data`

2. Install dependencies:
   - `cd /Users/meghanadh/Fp`
   - `npm install`

3. Start the backend:
   - `npm start`

4. Open the app:
   - `http://localhost:3000`

5. View saved orders:
   - `http://localhost:3000/orders`

## Notes

- The backend seeds default product data into MongoDB automatically.
- Orders created from the front-end are saved to the `watchhub.orders` collection.
- If MongoDB is not available, the front-end will still use the built-in product list.
