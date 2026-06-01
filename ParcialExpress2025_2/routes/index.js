const express = require("express")
const router = express.Router();

const planetasController = require("../controllers/planetasController");


router.get("/", planetasController.listarPlanetas)

router.get("/editar/:id", planetasController.editar)

router.post("/guardar", planetasController.guardar)


//Parte del filtrado
router.get("/:min/:max", planetasController.filtrar)


module.exports = router;