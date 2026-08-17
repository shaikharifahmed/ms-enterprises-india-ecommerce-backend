const express = require("express");
const router = express.Router();

const cart = require("../data/cart");

router.get("/cart", (req, res) => {
  res.json(cart);
});

router.get("/cart/:id", (req, res) => {
  const id = Number(req.params.id);

  const item = cart.find((cartItem) => cartItem.id === id);

  if (!item) {
    return res.status(404).json({
      message: "Cart item not found",
    });
  }

  res.json(item);
});

router.post("/cart", (req, res) => {
  const newItem = req.body;

  cart.push(newItem);

  res.status(201).json({
    message: "Item added to cart successfully",
    cart: newItem,
  });
});

router.put("/cart/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = cart.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "Cart item not found",
    });
  }

  cart[index] = {
    id: id,
    ...req.body,
  };

  res.json({
    message: "Cart updated successfully",
    cart: cart[index],
  });
});

router.delete("/cart/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = cart.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "Cart item not found",
    });
  }

  const deletedItem = cart.splice(index, 1);

  res.json({
    message: "Cart item deleted successfully",
    cart: deletedItem[0],
  });
});

module.exports = router;