const express = require("express");

const app = express();
const PORT = 5000;

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

let products = [];

app.get("/", (req, res) => {
    res.render("home");
});

app.get("/product/add", (req, res) => {
    res.render("form", {
        title: "Add Product",
        product: null,
    });
});

app.post("/product/save", (req, res) => {
    const product = {
        id: Date.now(),
        name: req.body.name,
        category: req.body.category,
        quantity: req.body.quantity,
        price: req.body.price,
    };

    products.push(product);
    res.redirect("/inventory");
});

app.get("/inventory", (req, res) => {
    res.render("inventory-all", { products });
});

app.get("/product/:id", (req, res) => {
    const id = Number(req.params.id);
    const product = products.find((p) => p.id === id);
    if (!product) return res.redirect("/inventory");
    res.render("inventory", { product });
});

app.get("/edit/:id", (req, res) => {
    const id = Number(req.params.id);
    const product = products.find((p) => p.id === id);
    if (!product) return res.redirect("/inventory");
    res.render("form", { title: "Update Product", product });
});

app.post("/update/:id", (req, res) => {
    const id = Number(req.params.id);
    products = products.map((product) => {
        if (product.id === id) {
            return {
                ...product,
                name: req.body.name,
                category: req.body.category,
                quantity: req.body.quantity,
                price: req.body.price,
            };
        }
        return product;
    });
    res.redirect("/inventory");
});

app.get("/delete/:id", (req, res) => {
    const id = Number(req.params.id);
    products = products.filter((product) => product.id !== id);
    res.redirect("/inventory");
});

app.listen(PORT, () => {
    console.log(`Server Running On http://localhost:${PORT}`);
});