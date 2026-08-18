const express = require("express");
const router = express.Router();
const users = require("../data/users");

// =======================
// GET ALL USERS
// =======================
router.get("/users", (req, res) => {
  res.json(users);
});

// =======================
// GET USER BY ID
// =======================
router.get("/users/:id", (req, res) => {
  const id = Number(req.params.id);

  const user = users.find((item) => item.id === id);

  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  res.json(user);
});

// =======================
// ADD NEW USER
// =======================
router.post("/users", (req, res) => {
  const newUser = req.body;

  users.push(newUser);

  res.status(201).json({
    message: "User added successfully",
    user: newUser,
  });
});
// =======================
// DELETE USER
// =======================
router.delete("/users/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = users.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  const deletedUser = users.splice(index, 1);

  res.json({
    message: "User deleted successfully",
    user: deletedUser[0],
  });
});

router.get("/test", (req, res) => {
    res.json({
        message: "User API feature branch is working"
    });
});

module.exports = router;