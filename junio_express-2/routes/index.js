const express = require("express")
const router = express.Router();


const marcasController = require("../controllers/marcasController");
const vehiculosController = require("../controllers/vehiculosController");

router.get("/", marcasController.listarMarcas);
router.post("/enviar", vehiculosController.listarVehiculoMarca)
router.get("/ver/:id", vehiculosController.verMarcaVehiculo);

router.get("/editar/:id", vehiculosController.editarVehiculo)
router.post("/guardar", vehiculosController.guardarVehiculo)
module.exports = router;