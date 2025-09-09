const db = require("../models");
const Product = db.products;

// ➤ Create a new product
exports.create = async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ➤ Get all products
exports.findAll = async (req, res) => {
  try {
    const products = await Product.findAll();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ➤ Get product by id
exports.findOne = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (product) res.json(product);
    else res.status(404).json({ message: "Product not found" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ➤ Update product
exports.update = async (req, res) => {
  try {
    const num = await Product.update(req.body, { where: { id: req.params.id } });
    if (num[0] === 1) res.json({ message: "Product updated successfully" });
    else res.status(404).json({ message: "Product not found or no changes made" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ➤ Delete product
exports.delete = async (req, res) => {
  try {
    const num = await Product.destroy({ where: { id: req.params.id } });
    if (num === 1) res.json({ message: "Product deleted successfully" });
    else res.status(404).json({ message: "Product not found" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
