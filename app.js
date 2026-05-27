const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");

const Expresserror = require("./utils/expresserror.js");

const listings = require("./classroom/routes/listing.js");
const reviews = require("./classroom/routes/review.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

async function main() {
    await mongoose.connect(MONGO_URL);
    console.log("Connected to DB");
}
main().catch(err => console.log(err));

app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
    res.redirect("/listing");
});

// ✅ FIXED HERE
app.use("/listing", listings);
app.use("/listing/:id/reviews", reviews);

// 404
app.use((req, res, next) => {
    next(new Expresserror(404, "Page Not Found"));
});

// ✅ FIXED HERE
app.use((err, req, res, next) => {
    let { statusCode = 500, message = "Something went wrong" } = err;
    res.status(statusCode).render("error.ejs", { message });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});