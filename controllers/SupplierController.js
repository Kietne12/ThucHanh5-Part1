const Supplier = require("../model/Supplier");

// Lấy danh sách supplier
exports.getAllSuppliers = async (req, res) => {
    try {
        const suppliers = await Supplier.find();
        res.status(200).json(suppliers);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Thêm supplier mới
exports.createSupplier = async (req, res) => {
    try {
        const supplier = new Supplier(req.body);
        const savedSupplier = await supplier.save();
        res.status(201).json({ message: "Supplier created successfully", data: savedSupplier });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// Lấy chi tiết supplier
exports.getSupplierById = async (req, res) => {
    try {
        const supplier = await Supplier.findById(req.params.id);
        if (!supplier) return res.status(404).json({ message: "Supplier not found" });
        res.status(200).json(supplier);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Cập nhật supplier
exports.updateSupplier = async (req, res) => {
    try {
        const updatedSupplier = await Supplier.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedSupplier) return res.status(404).json({ message: "Supplier not found" });
        res.status(200).json({ message: "Supplier updated successfully", data: updatedSupplier });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// Xóa supplier
exports.deleteSupplier = async (req, res) => {
    try {
        const deletedSupplier = await Supplier.findByIdAndDelete(req.params.id);
        if (!deletedSupplier) return res.status(404).json({ message: "Supplier not found" });
        res.status(200).json({ message: "Supplier deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
