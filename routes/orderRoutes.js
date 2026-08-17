const express = require("express");
const router = express.Router();

const orders = require("../data/orders");

// =======================
// GET ALL ORDERS
// =======================
router.get("/orders", (req, res) => {
  res.json(orders);
});

// =======================
// GET ORDER BY ID
// =======================
router.get("/orders/:id", (req, res) => {
  const id = Number(req.params.id);

  const item = orders.find((orderItem) => orderItem.id === id);

  if (!item) {
    return res.status(404).json({
      message: "Order not found",
    });
  }

  res.json(item);
});

// =======================
// POST ORDER
// =======================
router.post("/orders", (req, res) => {
  const newOrder = req.body;

  orders.push(newOrder);

  res.status(201).json({
    message: "Order added successfully",
    order: newOrder,
  });
});

// =======================
// PUT ORDER
// =======================
router.put("/orders/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = orders.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "Order not found",
    });
  }

  orders[index] = {
    id: id,
    ...req.body,
  };

  res.json({
    message: "Order updated successfully",
    order: orders[index],
  });
});

// =======================
// DELETE ORDER
// =======================
router.delete("/orders/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = orders.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "Order not found",
    });
  }

  const deletedOrder = orders.splice(index, 1);

  res.json({
    message: "Order deleted successfully",
    order: deletedOrder[0],
  });
});

module.exports = router;