const initModel = require("../models/init-models")
const sequelize = require("sequelize")
const models = initModel(sequelize);

const Controller = {};
//Variables globales
let criterioCompartido = "pelicula_id";
let direccionCompartida = "ASC";

Controller.listarPeliculas = async function (req, res) {
    try {
        // Ejecutamos la consulta usando los criterios guardados globalmente
        const peliculas = await models.Pelicula.findAll({
            order: [
                [criterioCompartido, direccionCompartida]
            ]
        });

        res.render("index", { peliculas: peliculas });
    } catch (err) {
        res.send("error listar pelicula " + err.message);
    }
};


Controller.procesarOrden = function (req, res){

    const columnaSeleccionada = req.query.columna; //titulo o año

    if(criterioCompartido === columnaSeleccionada){
        direccionCompartida = (direccionCompartida === "ASC") ? "DESC" : "ASC";
    }else
    {
        criterioCompartido = columnaSeleccionada;
        direccionCompartida = "ASC";
    }

    res.redirect("/");
}


//Frases

Controller.frases = async function (req, res){
    try{
        const pelicula = await models.Pelicula.findOne({
            where: {pelicula_id: req.params.id
            },
            include: [{
                model: models.Frase_Celebre,
                as: "Frase_Celebres",
                include: [{
                    model: models.Personaje,
                    as: "personaje_Personaje"
                }]

            }]
        })

        res.render("frases", {pelicula: pelicula});
    }catch(err){
        res.send("error listar frases" + err.message);
    }
}


Controller.crear_frase = async function (req, res){
    try {
        const pelicula = await models.Pelicula.findOne({
            where: {
                pelicula_id: req.params.id,
            }
        })

        const personajes = await models.Personaje.findAll()
        res.render("tabla_frases", {pelicula: pelicula, personajes: personajes});

    }catch(err){
        res.send("error listar frases" + err.message);
    }
}


//Crear
Controller.crear = async function (req, res){
    try {
        await  models.Frase_Celebre.create({
            frase: req.body.frase_celebre,
            personaje: req.body.personajes_select,
            pelicula: req.body.id
        })

        res.redirect("/frases/" + req.body.id);

    }catch(err){
        res.send("error listar guardar" + err.message);
    }
}

module.exports = Controller;