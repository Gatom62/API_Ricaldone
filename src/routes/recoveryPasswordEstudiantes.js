import express from "express";
import recoveryController from "../controllers/recoveryEstudiantesController.js"

const router = express.Router()

router.route("/requestCode").post(recoveryController.requestCode)
router.route("/verifyCode").post(recoveryController.verifyCode)
router.route("/newPassword").post(recoveryController.newPassowrd)

export default router