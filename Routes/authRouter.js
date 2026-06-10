let express=require("express");
let router=express.Router();
let authController=require("../Controllers/authController");

router.post("/login",authController.login);
router.post("/signup",authController.signup);

module.exports=router;