const { addGallery, getAllGallery, removeGalleryImage } = require('../Component/Gallery');
const AuthCheck = require('../Middlewere/AuthMiddle');

const  router = require('express').Router();

router.get("/all",getAllGallery)
router.post("/add",AuthCheck, addGallery)
router.post("/remove",AuthCheck, removeGalleryImage)

module.exports = router;