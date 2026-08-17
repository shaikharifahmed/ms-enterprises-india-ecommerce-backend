const Product = require("../models/product");

// GET ALL PRODUCTS
async function getProducts(req, res) {
    try {
        const products = await Product.find();

        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch products",
            error: error.message
        });
    }
}


// GET PRODUCT BY ID
async function getProductById(req, res) {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json(product);

    } catch (error) {
        res.status(400).json({
            message: "Invalid product ID"
        });
    }
}


// ADD NEW PRODUCT
async function addProduct(req, res) {
    try {
        const {
            name,
            price,
            category,
            stock,
            description,
            brand
        } = req.body;

        if (
            name === undefined ||
            price === undefined ||
            category === undefined ||
            stock === undefined
        ) {
            return res.status(400).json({
                message: "Name, price, category and stock are required"
            });
        }

        if (typeof name !== "string" || name.trim() === "") {
            return res.status(400).json({
                message: "Name must be a valid string"
            });
        }

        if (typeof category !== "string" || category.trim() === "") {
            return res.status(400).json({
                message: "Category must be a valid string"
            });
        }

        if (typeof price !== "number" || !Number.isFinite(price)) {
            return res.status(400).json({
                message: "Price must be a valid number"
            });
        }

        if (price <= 0) {
            return res.status(400).json({
                message: "Price must be greater than 0"
            });
        }

        if (typeof stock !== "number" || !Number.isFinite(stock)) {
            return res.status(400).json({
                message: "Stock must be a valid number"
            });
        }

        if (stock < 0) {
            return res.status(400).json({
                message: "Stock cannot be negative"
            });
        }

        const product = await Product.create({
            name: name.trim(),
            price,
            category: category.trim(),
            stock,
            description,
            brand
        });

        res.status(201).json({
            message: "Product added successfully",
            product
        });

    } catch (error) {
        res.status(400).json({
            message: "Failed to add product",
            error: error.message
        });
    }
}
// UPDATE PRODUCT
async function updateProduct(req, res) {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json({
            message: "Product updated successfully",
            product: product
        });

    } catch (error) {
        res.status(400).json({
            message: "Failed to update product",
            error: error.message
        });
    }
}


// DELETE PRODUCT
async function deleteProduct(req, res) {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json({
            message: "Product deleted successfully",
            product: product
        });

    } catch (error) {
        res.status(400).json({
            message: "Failed to delete product",
            error: error.message
        });
    }
}


module.exports = {
    getProducts,
    getProductById,
    addProduct,
    updateProduct,
    deleteProduct
};