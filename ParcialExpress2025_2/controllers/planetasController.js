const initModels = require("../models/init-models")
const sequelize = require("sequelize")
const models = initModels(sequelize);


const { Op } = require("sequelize");
const Controller = {};


Controller.listarPlanetas = async function (req, res) {
    try{
        const planetas = await models.Planeta.findAll({
            include: [{
                model: models.Especie,
                as: "Especies"
            }]
        })
        res.render("index", { planetas: planetas });
    }catch(err){
        res.send("erro ao listar planetas" + err)
    }
}


//EDITAR
Controller.editar = async function (req, res) {
    try{
        const especie = await models.Especie.findOne({
            where: {
                especie_id: req.params.id
            },
            include: [{
                model: models.Familia_Especie,
                as: "clasificacion_Familia_Especie"
            },
            {
                model: models.Personaje,
                as: "Personajes"
            }]
        })

        const familias = await models.Familia_Especie.findAll();

        res.render("editar", { especie: especie, familias: familias });

    }catch(err){
        res.send("erro ao editar" + err)
    }
}


//GUARDAR

Controller.guardar = async function (req, res) {
    try{
        if(typeof(req.body.especie_id) !== "undefined"){
            const especie = await models.Especie.findOne({
                where: {especie_id: req.body.especie_id},
            })

            if(especie){
                await especie.update({
                    peso_medio: req.body.especie_peso,
                    esperanza_vida: req.body.esperanza_vida,
                    clasificacion: req.body.familia_especie
                })
            };
        }
        res.redirect("/");
    }catch(err){
        res.send("erro ao guardar" + err)
    }
}

//Filtrado
Controller.filtrar = async function (req, res) {
    const min = req.params.min;
    const max = req.params.max;

    const planetasFiltrados = await models.Planeta.findAll({
        where: {
            diametro: {
                [Op.gt]: min,
                [Op.lt]: max
            }
        },
        include: [{
            model: models.Especie,
            as: "Especies"
        }]
    });

    res.render("index", { planetas: planetasFiltrados });
}

module.exports = Controller;