const express = require("express");
const router = express.Router({mergeParams: true});
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const Review = require("../models/review.js");
const Listing= require("../models/listing.js");
const review = require("../models/review.js");
const {validateReview, isLoggedIn, isReviewAuthor} = require("../middleware.js");

const reviewControllerv = require("../controllers/reviews.js");



// Create Reviews route
router.post("/",
    isLoggedIn,
    validateReview,
    wrapAsync(reviewControllerv.createReview));

//Delete Reviews route
router.delete("/:reviewId",
    isLoggedIn,
    isReviewAuthor,
    wrapAsync(reviewControllerv.destoryReview));

module.exports = router;