const initModel = require("../models/init-models");
const sequelize = require("sequelize");
const models = initModel(sequelize);

const { Op } = require("sequelize");

const controller = {}


//List vehicle per brand

controller.listarVehiculoMarca = async function (req, res, next) {
    try {
        const idMarcaSeleccionada = req.body.marca;
        const vehiculosSeleccionados = req.body.vehiculo; // Capturamos los checkboxes

        // 🔍 TU PROPUESTA: Si vemos que YA existen los vehículos seleccionados...
        if (vehiculosSeleccionados) {

            // 1. Normalizamos los IDs a un Array (por si es uno solo o varios)
            const idsVehiculos = Array.isArray(vehiculosSeleccionados)
                ? vehiculosSeleccionados
                : [vehiculosSeleccionados];

            // 2. Buscamos sus servicios usando Op.in
            const serviciosEncontrados = await models.servicio.findAll({
                where: {
                    id_vehiculo: { [Op.in]: idsVehiculos }
                }
            });

            // 3. Recuperamos el resto de datos para que el formulario no se vacíe
            const todasLasMarcas = await models.marca.findAll();
            const vehiculosDeLaMarca = await models.vehiculo.findAll({
                where: { id_marca: idMarcaSeleccionada }
            });

            // 4. Renderizamos con la tabla de servicios abajo
            return res.render("index", {
                marcas: todasLasMarcas,
                marcaSeleccionada: idMarcaSeleccionada,
                vehiculos: vehiculosDeLaMarca,
                vehiculosChequeados: idsVehiculos,
                servicios: serviciosEncontrados
            });
        }

        // 🔍 SI NO EXISTEN VEHÍCULOS SELECCIONADOS: Es el paso 1 (solo eligió marca)
        const vehiculos = await models.vehiculo.findAll({
            where: {
                id_marca: idMarcaSeleccionada
            }
        });
        const todasLasMarcas = await models.marca.findAll();

        res.render("index", {
            vehiculos: vehiculos,
            marcas: todasLasMarcas,
            marcaSeleccionada: idMarcaSeleccionada
        });

    } catch (error) {
        res.send(error);
    }
}



controller.verMarcaVehiculo = async function (req, res, next) {
    try {
        const idVehiculo = req.params.id; // Capturamos el ID del vehículo que viene de la URL

        // 1. Buscamos el vehículo e incluimos los datos de su marca
        // (Asumiendo que la relación está definida en tus modelos)
        const vehiculo = await models.vehiculo.findOne({
            where: { id_vehiculo: idVehiculo }
        });

        if (!vehiculo || !vehiculo.id_marca_marca) {
            return res.send("No se encontró el vehículo o su marca.");
        }

        res.send("La marca del vehículo seleccionado es: " + vehiculo.nombre);

    } catch (error) {
        res.send("Error al obtener la marca: " + error);
    }
};

// ==========================================
// EDITAR VEHÍCULO (Con nombres del init-models)
// ==========================================
controller.editarVehiculo = async function (req, res, next) {
    try {
        const idVehiculo = req.params.id;

        // 1. Buscamos el vehículo básico
        const vehiculo = await models.vehiculo.findByPk(idVehiculo);

        // 2. Buscamos TODOS los propietarios para el select múltiple
        const todosLosPropietarios = await models.propietario.findAll();

        // 3. Buscamos en la tabla intermedia exacta usando el nombre del init-models
        const relacionesActuales = await models.vehiculo_propietario.findAll({
            where: { id_vehiculo: idVehiculo }
        });

        // 4. Extraemos solo los IDs de los propietarios que ya tiene este coche
        const idsPropietariosActuales = relacionesActuales.map(r => r.id_propietario);

        const mensajeExito = req.query.exito ? "La operación se ha realizado de forma correcta." : null;

        // 5. Enviamos todo a la vista
        res.render("editarVehiculo", {
            vehiculo: vehiculo,
            propietarios: todosLosPropietarios,
            propietariosActuales: idsPropietariosActuales, // Pasamos el array limpio de IDs
            mensaje: mensajeExito
        });
    } catch (error) {
        res.send("Error al cargar la edición: " + error);
    }
};

// ==========================================
// GUARDAR VEHÍCULO (Con nombres del init-models)
// ==========================================
controller.guardarVehiculo = async function (req, res, next) {
    try {
        // 🔄 CAMBIADO: Ahora capturamos el ID desde el req.body
        const idVehiculo = req.body.id_vehiculo;
        const { modelo, anio, propietarios } = req.body;

        const vehiculo = await models.vehiculo.findByPk(idVehiculo);
        if (!vehiculo) {
            return res.send("Vehículo no encontrado.");
        }

        // 1. Actualizamos datos básicos
        await vehiculo.update({
            modelo: modelo,
            anio: anio
        });

        // 2. Limpiamos las relaciones viejas en la tabla intermedia
        await models.vehiculo_propietario.destroy({
            where: { id_vehiculo: idVehiculo }
        });

        // 3. Insertamos las nuevas relaciones
        if (propietarios) {
            const idsPropietarios = Array.isArray(propietarios) ? propietarios : [propietarios];

            for (const idProp of idsPropietarios) {
                await models.vehiculo_propietario.create({
                    id_vehiculo: idVehiculo,
                    id_propietario: idProp
                });
            }
        }

        // 4. Redirigimos usando el ID que recuperamos del formulario
        res.redirect("/editar/" + idVehiculo + "?exito=true");

    } catch (error) {
        res.send("Error al guardar los cambios: " + error);
    }
};
module.exports = controller;