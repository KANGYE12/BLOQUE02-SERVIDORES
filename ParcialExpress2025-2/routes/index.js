const express = require("express")
const router = express.Router()

const peliculaController = require("../controllers/peliculaController")
//Endpoints

router.get("/", peliculaController.listarPeliculas)

router.get("/ordenar", peliculaController.procesarOrden);

router.get("/frases/:id", peliculaController.frases)
router.get("/crear_frases/:id", peliculaController.crear_frase)

//Guardar
router.post("/crear", peliculaController.crear)

module.exports = router;