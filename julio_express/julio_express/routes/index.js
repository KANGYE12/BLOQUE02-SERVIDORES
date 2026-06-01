const express = require("express")
const router = express.Router()

const dinosaurioController = require("../controllers/dinosaurioController")

router.get("/", dinosaurioController.listarDinosaurio)

router.post("/guardar", dinosaurioController.guardar)


module.exports = router;