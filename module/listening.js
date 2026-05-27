const mongoose = require("mongoose");
const { Schema } = mongoose;
const review = require("./review");

const listingSchema = new Schema({
    title: String,
    description: String,
    price: Number,
    image: {
        url: String,
        filename: String
    },

    // ✅ FIXED HERE
    reviews: [{ type: Schema.Types.ObjectId, ref: "Review" }]
});

// Cascade delete
listingSchema.post("findOneAndDelete", async function(listing) {
    if (listing) {
        await review.deleteMany({ _id: { $in: listing.reviews } }); // ✅ FIXED
    }
});

const Listing = mongoose.model("Listing", listingSchema);

module.exports = Listing;