const express = require("express");
const router = express.Router();
const Product = require("../model/Product");
const Supplier = require("../model/Supplier");

// [GET] Danh sách Products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find().populate("supplierId"); // lấy thêm tên supplier
    res.render("products/index", { products });
  } catch (err) {
    res.status(500).send("Lỗi server: " + err.message);
  }
});

// [GET] Form thêm mới
router.get("/new", async (req, res) => {
  try {
    const suppliers = await Supplier.find(); // để chọn supplier
    res.render("products/new", { suppliers });
  } catch (err) {
    res.status(500).send("Lỗi khi load form thêm mới");
  }
});

// [POST] Thêm mới Product
router.post("/", async (req, res) => {
  try {
    const { name, price, quantity, supplierId } = req.body;
    await Product.create({ name, price, quantity, supplierId });
    res.redirect("/products");
  } catch (err) {
    res.status(500).send("Lỗi thêm mới: " + err.message);
  }
});

// [GET] Form sửa Product
router.get("/:id/edit", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    const suppliers = await Supplier.find();
    res.render("products/edit", { product, suppliers });
  } catch (err) {
    res.status(500).send("Không tìm thấy sản phẩm");
  }
});

// [PUT] Cập nhật Product
router.put("/:id", async (req, res) => {
  try {
    const { name, price, quantity, supplierId } = req.body;
    await Product.findByIdAndUpdate(req.params.id, {
      name,
      price,
      quantity,
      supplierId,
    });
    res.redirect("/products");
  } catch (err) {
    res.status(500).send("Lỗi cập nhật: " + err.message);
  }
});

// [DELETE] Xóa Product
router.delete("/:id", async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.redirect("/products");
  } catch (err) {
    res.status(500).send("Lỗi xóa: " + err.message);
  }
});

module.exports = router;
