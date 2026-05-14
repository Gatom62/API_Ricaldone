import express from "express";
import pagoController from "../controllers/pagosMatriculasController.js"

const router = express.Router()

router.route("/").get(pagoController.findPagos).post(pagoController.insertPago)

router.route("/:id").put(pagoController.updatePago).delete(pagoController.deletePago)

export default router