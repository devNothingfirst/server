const { get } = require('mongoose');
const { CreateEvent, getGalleryWithEventId, addGalleryImage, getEvent, getGalleryImages, deleteEvent, removeEventGalleryImage } = require('../Component/EventCard');
const AuthCheck = require('../Middlewere/AuthMiddle');

const router = require('express').Router();


router.get("/", getEvent);
router.get("/gallery/images",getGalleryImages)
router.post("/gallerywithid",getGalleryWithEventId)
router.post("/create",AuthCheck, CreateEvent);
router.post("/delete", AuthCheck,deleteEvent);
router.post("/gallery/add",AuthCheck,addGalleryImage)
router.post("/gallery/remove",AuthCheck,removeEventGalleryImage)


module.exports = router;