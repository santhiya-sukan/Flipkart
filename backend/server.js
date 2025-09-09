const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const mysql = require("mysql2/promise");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

// MySQL connection pool
const pool = mysql.createPool({
  host: "localhost",
  user: "root",       // your MySQL username
  password: "root",   // your MySQL password
  database: "flipkart_clone",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// ===================== CRUD Endpoints =====================

// ✅ Get all products
app.get("/api/products", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM products");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Database error" });
  }
});

// ✅ Get single product by ID
app.get("/api/products/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  try {
    const [rows] = await pool.query("SELECT * FROM products WHERE id = ?", [id]);
    if (rows.length === 0) return res.status(404).json({ message: "Product not found" });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Database error" });
  }
});

// ✅ Add new product
app.post("/api/products", async (req, res) => {
  const { title, img, price, description } = req.body;
  if (!title || !img || !price) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  try {
    const [result] = await pool.query(
      "INSERT INTO products (title, img, price, description) VALUES (?, ?, ?, ?)",
      [title, img, price, description]
    );
    const [newProduct] = await pool.query("SELECT * FROM products WHERE id = ?", [result.insertId]);
    res.status(201).json(newProduct[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Database error" });
  }
});

// ✅ Update existing product
app.put("/api/products/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  const { title, img, price, description } = req.body;

  try {
    const [result] = await pool.query(
      "UPDATE products SET title = ?, img = ?, price = ?, description = ? WHERE id = ?",
      [title, img, price, description, id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ message: "Product not found" });

    const [updatedProduct] = await pool.query("SELECT * FROM products WHERE id = ?", [id]);
    res.json(updatedProduct[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Database error" });
  }
});

// ✅ Delete product
app.delete("/api/products/:id", async (req, res) => {
  const id = parseInt(req.params.id);

  try {
    const [result] = await pool.query("DELETE FROM products WHERE id = ?", [id]);
    if (result.affectedRows === 0) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Database error" });
  }
});

// =========================================================

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});






// const express = require("express");
// const cors = require("cors");
// const bodyParser = require("body-parser");

// // Import products
// const mobilesProducts = require("./products");

// const app = express();
// const PORT = 5000;

// app.use(cors());
// app.use(bodyParser.json());

// // In-memory OTP store
// const otpStore = {};

// // OTP endpoints
// app.post("/api/request-otp", (req, res) => {
//   const { emailOrPhone } = req.body;
//   if (!emailOrPhone) return res.status(400).json({ message: "Missing emailOrPhone" });

//   const otp = Math.floor(100000 + Math.random() * 900000).toString();
//   otpStore[emailOrPhone] = otp;

//   console.log(`OTP for ${emailOrPhone}: ${otp}`);
//   res.json({ message: "OTP sent", otp });
// });

// app.post("/api/verify-otp", (req, res) => {
//   const { emailOrPhone, otp } = req.body;
//   if (!emailOrPhone || !otp) return res.status(400).json({ message: "Missing fields" });

//   if (otpStore[emailOrPhone] === otp) {
//     delete otpStore[emailOrPhone];
//     return res.json({ message: "Login successful" });
//   } else {
//     return res.status(400).json({ message: "Invalid OTP" });
//   }
// });

// // ===== Products endpoints =====

// // Get all products
// app.get("/api/products", (req, res) => {
//   res.json(mobilesProducts);
// });

// // Get single product by ID
// app.get("/api/products/:id", (req, res) => {
//   const id = parseInt(req.params.id);
//   const product = mobilesProducts.find((p) => p.id === id);
//   if (!product) return res.status(404).json({ message: "Product not found" });
//   res.json(product);
// });

// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });
