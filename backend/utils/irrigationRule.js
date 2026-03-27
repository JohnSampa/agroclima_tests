const e = require("cors");

module.exports = function getIrrigationAdvice(temp) {
    if(temp >= 35){
        return "Irrigação URGENTE";
    }else if(temp >= 25){
        return "Irrigação moderada";
    }
    return "Não irrigar";
};

