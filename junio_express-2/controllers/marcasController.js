
//Import basic
const initModel = require("../models/init-models");
const sequelize = require("sequelize")
const models = initModel(sequelize);

const controller = {}; //Es una lista para luego poder agrupar las funciones en el index

//Iniciar

controller.listarMarcas = async function (req, res, next)  {
    try{
        await models.marca.findAll().then(async (mc) => {
            res.render("index", {marcas: mc});
        });
    }catch(err){
        res.send(err);
    }
};



module.exports = controller;