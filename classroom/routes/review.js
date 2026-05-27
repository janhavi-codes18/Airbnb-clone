const express = require("express");
const router = express.Router({ mergeParams: true });

const wrapasync = require("../../utils/wrapasync.js");
const Expresserror = require("../../utils/expresserror.js");
const { reviewSchema } = require("../../schema.js");

const listing = require("../../module/listening.js");
const review = require("../../module/review.js");

// ✅ FIXED VALIDATION (ONLY CHANGE)
const validatereview = (req, res, next) => {
    const { error } = reviewSchema.validate(req.body);
    if (error) {
        throw new Expresserror(400, error.details[0].message);
    }
    next();
};
// CREATE REVIEW
router.post("/", validatereview, wrapasync(async (req, res) => {
    const { id } = req.params;

    const listing1 = await listing.findById(id);
    if (!listing1) {
        throw new Expresserror(404, "Listing not found");
    }

    const newReview = new review(req.body.review);

    listing1.reviews.push(newReview);

    await newReview.save();
    await listing1.save();

    res.redirect(`/listing/${id}`);
}));

// DELETE REVIEW
router.delete("/:reviewId", wrapasync(async (req, res) => {
    const { id, reviewId } = req.params;

    await listing.findByIdAndUpdate(id, {
        $pull: { reviews: reviewId }
    });

    await review.findByIdAndDelete(reviewId);

    res.redirect(`/listing/${id}`);
}));

module.exports = router;