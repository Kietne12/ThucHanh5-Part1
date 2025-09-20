const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const methodOverride = require("method-override");
const dotenv = require("dotenv");


dotenv.config();

const app = express();

// Middleware
app.use(bodyParser.json()); // để nhận JSON từ Postman
app.use(bodyParser.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static("public"));

// Set view engine (nếu bạn có dùng EJS để render UI)
app.set("view engine", "ejs");

// Routes
const supplierRoutes = require("./routes/supplierRoutes");
const productRoutes = require("./routes/productRoutes");

app.use("/suppliers", supplierRoutes);
app.use("/products", productRoutes);
// Home route
app.get("/", (req, res) => {
    res.render("home");
});

// Connect DB & Start server
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => {
    console.log("✅ MongoDB connected");
    app.listen(process.env.PORT || 3000, () => {
        console.log(`🚀 Server running on http://localhost:${process.env.PORT || 3000}`);
    });
})
.catch(err => console.error("❌ MongoDB connection error:", err));
