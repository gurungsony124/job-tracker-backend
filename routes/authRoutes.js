const express = require('express');
const router = express.Router();
const authController = require('../controller/authController');
const verifyToken = require('../middleware/authMiddleware');


router.get('/me',verifyToken,(req,res)=> {
    res.json({user: req.user});
})
router.post('/signup', authController.signup);
router.post('/login', authController.login);
module.exports = router;
