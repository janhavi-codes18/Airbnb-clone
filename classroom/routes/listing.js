const express = require("express");
const router = express.Router();

const wrapasync = require("../../utils/wrapasync.js");
const Expresserror = require("../../utils/expresserror.js");
const { listingSchema } = require("../../schema.js");

const listing = require("../../module/listening.js");

// Validation
const validateListing = (req, res, next) => {
    const { error } = listingSchema.validate(req.body);
    if (error) {
        throw new Expresserror(400, error.details[0].message);
    }
    next();
};

// INDEX
router.get("/", wrapasync(async (req, res) => {
    const Alllisting = await listing.find({});
    res.render("listing/index.ejs", { Alllisting });
}));

// NEW
router.get("/new", (req, res) => {
    res.render("listing/new.ejs");
});

// SHOW
router.get("/:id", wrapasync(async (req, res) => {
    const { id } = req.params;
    const listing1 = await listing.findById(id).populate("reviews");
    res.render("listing/show.ejs", { listing1 });
}));

// CREATE
router.post("/", validateListing, wrapasync(async (req, res) => {
    const newlisting = new listing(req.body.listing);

    newlisting.image = {
        url: req.body.listing.image || "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        filename: "listingimage"
    };

    await newlisting.save();
    res.redirect("/listing");
}));

// EDIT
router.get("/:id/edit", wrapasync(async (req, res) => {
    const { id } = req.params;
    const listing1 = await listing.findById(id);
    res.render("listing/edit.ejs", { listing1 });
}));

// UPDATE
router.put("/:id", validateListing, wrapasync(async (req, res) => {
    const { id } = req.params;

    let updatedData = { ...req.body.listing };

    updatedData.image = {
        url: req.body.listing.image || "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        filename: "listingimage"
    };

    await listing.findByIdAndUpdate(id, updatedData);
    res.redirect(`/listing/${id}`);
}));

// DELETE
router.delete("/:id", wrapasync(async (req, res) => {
    const { id } = req.params;
    await listing.findByIdAndDelete(id);
    res.redirect("/listing");
}));

module.exports = router;