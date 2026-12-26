const express = require("express");
const products = require("./data/products");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse incoming JSON requests
app.use(express.json());

// Helper to keep track of next ID
let nextId = products.length > 0 ? Math.max(...products.map((p) => p.id)) + 1 : 1;

// Root route (quick health check)
app.get("/", (req, res) => {
  res.json({
    message: "Smart Home Hardware CRUD API is running",
    endpoints: {
      getAll: "GET /api/products",
      getOne: "GET /api/products/:id",
      create: "POST /api/products",
      update: "PUT /api/products/:id",
      delete: "DELETE /api/products/:id"
    }
  });
});

// 1. GET ALL products (with optional ?category=... or ?search=...)
app.get("/api/products", (req, res) => {
  const { category, search } = req.query;
  let result = products;

  if (category) {
    result = result.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase()
    );
  }

  if (search) {
    result = result.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  res.status(200).json({
    count: result.length,
    data: result
  });
});

// 2. GET product by ID
app.get("/api/products/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  res.status(200).json({ data: product });
});

// 3. CREATE a new product
app.post("/api/products", (req, res) => {
  const { name, category, voltage, price, stockQty } = req.body;

  if (!name || !category || price === undefined) {
    return res.status(400).json({
      error: "name, category, and price are required fields"
    });
  }

  if (typeof price !== "number" || price < 0) {
    return res.status(400).json({
      error: "price must be a non-negative number"
    });
  }

  const quantity = typeof stockQty === "number" && stockQty >= 0 ? stockQty : 0;

  const newProduct = {
    id: nextId++,
    name,
    category,
    voltage: voltage || "N/A",
    price,
    stockQty: quantity,
    inStock: quantity > 0
  };

  products.push(newProduct);

  res.status(201).json({
    message: "Product created successfully",
    data: newProduct
  });
});

// 4. UPDATE a product by ID
app.put("/api/products/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  const { name, category, voltage, price, stockQty } = req.body;

  if (price !== undefined && (typeof price !== "number" || price < 0)) {
    return res.status(400).json({
      error: "price must be a non-negative number"
    });
  }

  if (name !== undefined) product.name = name;
  if (category !== undefined) product.category = category;
  if (voltage !== undefined) product.voltage = voltage;
  if (price !== undefined) product.price = price;
  if (stockQty !== undefined && typeof stockQty === "number" && stockQty >= 0) {
    product.stockQty = stockQty;
    product.inStock = stockQty > 0;
  }

  res.status(200).json({
    message: "Product updated successfully",
    data: product
  });
});

// 5. DELETE a product by ID
app.delete("/api/products/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  const index = products.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Product not found" });
  }

  const deletedProduct = products.splice(index, 1)[0];

  res.status(200).json({
    message: "Product deleted successfully",
    data: deletedProduct
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});