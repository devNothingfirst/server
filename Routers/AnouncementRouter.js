const { getAnouncements, deleteAnnouncement, addAnnouncement } = require('../Component/Annoncement');
const AuthCheck = require('../Middlewere/AuthMiddle');

const  router = require('express').Router();

router.get('/', getAnouncements);
router.post('/add',AuthCheck , addAnnouncement);
router.post('/delete', AuthCheck, deleteAnnouncement);

module.exports = router;