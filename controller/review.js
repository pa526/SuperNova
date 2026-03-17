const Listing = require("../models/listing");
const Review = require("../models/review");

module.exports.createReview = async(req, res) => {
    let {id} = req.params;
    const listing = await Listing.findById(id);
    
    const newReview = new Review(req.body.review);
    newReview.author = req.user._id;
    listing.reviews.push(newReview);

    await newReview.save();
    await listing.save();
    req.flash("success", "New Review Created!");
    res.redirect(`/listings/${id}`);
};

module.exports.deleteReview = async(req, res) => {
    let {id, reviewId} = req.params;
    let deletedListing = await Listing.findByIdAndUpdate(id, {$pull: {reviews: reviewId}});
    let deletedReview = await Review.findByIdAndDelete(reviewId);
    console.log(deletedReview);
    req.flash("success", "Review Deleted!");
    res.redirect(`/listings/${id}`);
};