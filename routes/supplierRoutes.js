const express = require("express");
const router = express.Router();
const Supplier = require("../model/Supplier");

// [GET] Danh sách Supplier
router.get("/", async (req, res) => {
  try {
    const suppliers = await Supplier.find();
    res.render("suppliers/index", { suppliers });
  } catch (err) {
    res.status(500).send("Lỗi server: " + err.message);
  }
});

// [GET] Form thêm mới
router.get("/new", (req, res) => {
  res.render("suppliers/new");
});

// [POST] Thêm mới Supplier
router.post("/", async (req, res) => {
  try {
    const { name, address, phone } = req.body;
    await Supplier.create({ name, address, phone });
    res.redirect("/suppliers");
  } catch (err) {
    res.status(500).send("Lỗi thêm mới: " + err.message);
  }
});

// [GET] Form sửa
router.get("/:id/edit", async (req, res) => {
  try {
    const supplier = await Supplier.findById(req.params.id);
    res.render("suppliers/edit", { supplier });
  } catch (err) {
    res.status(500).send("Không tìm thấy supplier");
  }
});

// [POST] Cập nhật (dùng method-override)
router.put("/:id", async (req, res) => {
  try {
    const { name, address, phone } = req.body;
    await Supplier.findByIdAndUpdate(req.params.id, { name, address, phone });
    res.redirect("/suppliers");
  } catch (err) {
    res.status(500).send("Lỗi cập nhật");
  }
});

// [DELETE] Xóa Supplier
router.delete("/:id", async (req, res) => {
  try {
    await Supplier.findByIdAndDelete(req.params.id);
    res.redirect("/suppliers");
  } catch (err) {
    res.status(500).send("Lỗi xóa");
  }
});

module.exports = router;
