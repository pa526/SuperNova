const express = require("express");
const router = express.Router({mergeParams: true});
const wrapAsync = require("../utils/wrapAsync");
const Listing = require("../models/listing");
const { isLoggedIn, isOwner, validateListing } = require("../middleware");
const multer = require('multer');
const {storage} = require("../cloudConfig");
const upload = multer({storage});

const listingController = require("../controller/listings");

router.get("/category", wrapAsync(async(req, res) => {
  let {c} = req.query;
  let allListings = await Listing.find({category: c});
  res.render("listings/index.ejs", {allListings});
})); 

router.get("/search", wrapAsync(async(req, res) => {
  let {location} = req.query;
  let allListings = await Listing.find({location: location});
  if(allListings[0]) {
    res.render("listings/index.ejs", {allListings});
  } else {
    res.render("notFound.ejs");
  }
}));

router
  .route("/")
  .get(wrapAsync(listingController.index))
  .post(
    isLoggedIn,
    upload.single('listing[image][url]'),
    validateListing,
    wrapAsync(listingController.createListing),
  );

router.get("/new", isLoggedIn, listingController.renderNewForm);

router
  .route("/:id")
  .get(wrapAsync(listingController.showListing))
  .put(
    isLoggedIn,
    isOwner,
    upload.single('listing[image][url]'),
    validateListing,
    wrapAsync(listingController.updateListing),
  )
  .delete(isLoggedIn, isOwner, wrapAsync(listingController.deleteListing));
  
router.get(
  "/:id/edit",
  isLoggedIn,
  isOwner,
  wrapAsync(listingController.renderEditForm),
);

module.exports = router;
