import express from "express";
import logoutController from "../controllers/logoutEstudiantesController.js"

const router = express.Router()

router.route("/").post(logoutController.logout)

export default router