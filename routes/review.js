const express = require("express");
const router = express.Router({mergeParams: true});
const wrapAsync = require("../utils/wrapAsync");
const Review = require('../models/review');
const Listing = require('../models/listing');
const {isLoggedIn, isOwner, validateReview, isReviewAuthor} = require("../middleware");

const reviewController = require("../controller/review");

//Review
router.post("/", isLoggedIn, validateReview, wrapAsync(reviewController.createReview));

router.delete("/:reviewId", isLoggedIn, isReviewAuthor, wrapAsync(reviewController.deleteReview));

module.exports = router;