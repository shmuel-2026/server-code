import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { INITIAL_PRODUCTS } from "./src/data";
import { Product, Order, Review } from "./src/types";

// Start Express APP
const app = express();
const PORT = 3000;
const DB_PATH = path.join(process.cwd(), "db.json");

// Express JSON parsing middleware
app.use(express.json());

// Helper function to read from DB (JSON-file persistence)
function readDB(): { products: Product[]; orders: Order[] } {
  try {
    if (!fs.existsSync(DB_PATH)) {
      const initialData = { products: INITIAL_PRODUCTS, orders: [] };
      fs.writeFileSync(DB_PATH, JSON.stringify(initialData, null, 2), "utf8");
      return initialData;
    }
    const raw = fs.readFileSync(DB_PATH, "utf8");
    return JSON.parse(raw);
  } catch (error) {
    console.error("Error reading database file, returning default data:", error);
    return { products: INITIAL_PRODUCTS, orders: [] };
  }
}

// Helper function to write to DB
function writeDB(data: { products: Product[]; orders: Order[] }) {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), "utf8");
  } catch (error) {
    console.error("Error writing database file:", error);
  }
}

// Ensure database file is initialized at startup
readDB();

/**
 * ============================================================================
 * EXPOSED BACKEND REST API ENDPOINTS
 * ============================================================================
 */

// 1. Get all products
app.get("/api/products", (req, res) => {
  const db = readDB();
  res.json(db.products);
});

// 2. Add product (owner access)
app.post("/api/products", (req, res) => {
  const db = readDB();
  const newProduct: Product = req.body;
  
  // Quick validation
  if (!newProduct.id || !newProduct.name || !newProduct.price) {
    res.status(400).json({ error: "מידע חסר עבור הוספת פריט חדש." });
    return;
  }

  // Check if product with this ID already exists, if so overwrite or return error
  const existsIdx = db.products.findIndex((p) => p.id === newProduct.id);
  if (existsIdx > -1) {
    db.products[existsIdx] = newProduct;
  } else {
    db.products.unshift(newProduct); // Add to the beginning
  }

  writeDB(db);
  res.status(201).json(newProduct);
});

// 3. Update existing product (owner access)
app.put("/api/products/:id", (req, res) => {
  const db = readDB();
  const { id } = req.params;
  const updatedProduct: Product = req.body;

  const idx = db.products.findIndex((p) => p.id === id);
  if (idx === -1) {
    res.status(404).json({ error: "המוצר המבוקש לא נמצא בקטלוג." });
    return;
  }

  db.products[idx] = { ...db.products[idx], ...updatedProduct };
  writeDB(db);
  res.json(db.products[idx]);
});

// 4. Delete product from catalog (owner access)
app.delete("/api/products/:id", (req, res) => {
  const db = readDB();
  const { id } = req.params;

  const originalLength = db.products.length;
  db.products = db.products.filter((p) => p.id !== id);

  if (db.products.length === originalLength) {
    res.status(404).json({ error: "המוצר למחיקה לא נמצא." });
    return;
  }

  writeDB(db);
  res.json({ success: true, message: "המוצר נמחק בהצלחה מהקטלוג." });
});

// 5. Submit individual review for product
app.post("/api/products/:id/reviews", (req, res) => {
  const db = readDB();
  const { id } = req.params;
  const newReview: Review = req.body;

  if (!newReview.author || !newReview.rating || !newReview.comment) {
    res.status(400).json({ error: "מידע חוות דעת לא תקין." });
    return;
  }

  const idx = db.products.findIndex((p) => p.id === id);
  if (idx === -1) {
    res.status(404).json({ error: "המוצר המבוקש לא נמצא." });
    return;
  }

  const product = db.products[idx];
  product.reviews = [newReview, ...(product.reviews || [])];
  
  // Recalculate average rating
  const totalRating = product.reviews.reduce((sum, rev) => sum + rev.rating, 0);
  product.rating = Number((totalRating / product.reviews.length).toFixed(1));

  writeDB(db);
  res.status(201).json(product);
});

// 6. Get all placed orders
app.get("/api/orders", (req, res) => {
  const db = readDB();
  res.json(db.orders);
});

// 7. Place a new order
app.post("/api/orders", (req, res) => {
  const db = readDB();
  const newOrder: Order = req.body;

  if (!newOrder.id || !newOrder.items || !newOrder.customerDetails) {
    res.status(400).json({ error: "פרטי הזמנה לא מלאים או לא תקינים." });
    return;
  }

  db.orders.unshift(newOrder); // Add to beginning of orders list
  writeDB(db);
  res.status(201).json(newOrder);
});

// 8. Update status of existing order (owner access)
app.put("/api/orders/:id/status", (req, res) => {
  const db = readDB();
  const { id } = req.params;
  const { status } = req.body;

  const idx = db.orders.findIndex((o) => o.id === id);
  if (idx === -1) {
    res.status(404).json({ error: "ההזמנה המבוקשת לא נמצאה." });
    return;
  }

  db.orders[idx].status = status;
  writeDB(db);
  res.json(db.orders[idx]);
});

// 9. Reset database to starting defaults
app.post("/api/reset", (req, res) => {
  const defaultDB = { products: INITIAL_PRODUCTS, orders: [] };
  writeDB(defaultDB);
  res.json({ success: true, message: "הקטלוג שוחזר למצבו המקורי." });
});


/**
 * ============================================================================
 * VITE DEVELOPMENT OR PRODUCTION FILE SERVING MIDDLEWARES
 * ============================================================================
 */
async function startViteMiddleware() {
  if (process.env.NODE_ENV !== "production") {
    // Development mode
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production mode
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Boutique full-stack server running on http://localhost:${PORT}`);
  });
}

startViteMiddleware();
