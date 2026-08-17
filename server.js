const express = require("express");

const productRoutes = require("./routes/productRoutes");
const products = require("./data/products");
const userRoutes = require("./routes/userRoutes");
const cartRoutes = require("./routes/cartRoutes");
const orderRoutes = require("./routes/orderRoutes");
const authRoutes = require("./routes/authroutes");

const app = express();
const PORT = 3000;


app.use(express.json());
app.use(authRoutes);
app.use(productRoutes);
app.use(userRoutes);
app.use(cartRoutes);
app.use(orderRoutes);

// =======================
// SERVER
// =======================
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});