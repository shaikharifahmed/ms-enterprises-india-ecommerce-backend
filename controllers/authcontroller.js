const User = require("../models/user.js");
const generateToken = require("../models/utils");


// =======================
// LOGIN
// =======================
async function login(req, res) {

    const { email, password } = req.body;

    console.log("email", email);
    console.log("password", password);

    if (!email || !password) {
        return res.status(400).send("Missing credentials");
    }

    const findUser = await User.findOne({ email: email });

    if (!findUser) {
        return res.status(400).send("Wrong credentials");
    }

    if (findUser.password !== password) {
        return res.status(400).send("Password not match");
    }

    const token = generateToken(findUser);

    return res.status(200).json({
        message: "Successfully login",
        token: token
    });
}


// =======================
// SIGNUP
// =======================
async function signup(req, res) {

    const {
        name,
        email,
        age,
        password,
        phone,
        city,
        gender
    } = req.body;

    if (!name || !email || !age || !password || !phone || !city || !gender) {
        return res.status(400).send("All fields are required");
    }

    const existingUser = await User.findOne({ email: email });

    if (existingUser) {
        return res.status(400).send("Email already registered");
    }

    const newUser = await User.create({
        name,
        email,
        age,
        password,
        phone,
        city,
        gender
    });

    const token = generateToken(newUser);

    return res.status(201).json({
        message: "Signup successful",
        user: newUser,
        token: token
    });
}


// =======================
// LOGOUT
// =======================
async function logout(req, res) {

    return res.status(200).json({
        message: "Successfully logout"
    });
}


// =======================
// EXPORT
// =======================
module.exports = {
    login,
    signup,
    logout
};