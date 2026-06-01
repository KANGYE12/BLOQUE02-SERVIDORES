const initModel = require("../models/init-models")
const sequelize = require("sequelize")

const models = initModel(sequelize)


const Controller = {};

Controller.listarDinosaurio = async function(req, res) {
    try{
        const dinosaurios = await models.Dinosaurio.findAll({
            include: [{
                model: models.Dieta,
                as: "dietum"
            }]
        });

        const idEditar = req.query.editar || null;
        const dietas = await models.Dieta.findAll();
        res.render("index", {dinosaurios: dinosaurios, idEditar: idEditar, dietas: dietas});

    }catch(e){
        res.send("lista de Dinosaurios error:" + e.message)
    }
}

Controller.guardar = async function(req, res) {
    try{
        const dinosaurio = await models.Dinosaurio.findOne({
            where: {
                id: req.body.id
            }
        })

        if(dinosaurio){
            await dinosaurio.update({
                nombre: req.body.nombre,
                dieta_id: req.body.dieta_id
            })
        }

        res.redirect("/");
    }catch(e){
        res.send("no existe el guardar" + e.message)
    }
}

module.exports = Controller;