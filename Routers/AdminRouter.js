const { CreateAdmin, DeleteAdmin, GetAdmins } = require('../Component/Auth');
const AuthCheck = require('../Middlewere/AuthMiddle');


const router = require('express').Router();

router.use(AuthCheck)

router.post('/register',CreateAdmin);
router.post('/delete',DeleteAdmin);
router.get('/users',GetAdmins);


module.exports = router