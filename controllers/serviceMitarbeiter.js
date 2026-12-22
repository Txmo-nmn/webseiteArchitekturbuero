/* *****************************************************************
* Diese Datei gehört zum webeng-Musterprojekt                      *
*  Copyright (c) SS 26 von Andrea Kohlhase                                 *
* Kostenlos zu benutzen für WebEng-Studierende im SS 26    *
******************************************************************** */


var mitarbeiterDAO=require('../daos/architekt_mitarbeiterDAO');

module.exports = {
    
    get: function (req, res, next) {
        console.log("serviceMitarbeiter.js --> get");
        var data=mitarbeiterDAO.get(req,res, function(err,data){
            if(err) return next(err);
            res.send(data);
        });
    },
    
    getall: function (req, res, next) {
        console.log("serviceMitarbeiter.js --> getall");
        
        mitarbeiterDAO.getall(req,res, function(err,data){
            if(err) return next(err);
            res.send(data);
        });
    },
    
    create: function (req, res, next) {
        console.log("serviceMitarbeiter.js --> create");
        mitarbeiterDAO.create(req,res, function(err,data){
            if(err) return next(err);
            res.send(data);
        });
    },
    
    update: function(req, res, next){
        console.log("serviceMitarbeiter.js --> update");
        mitarbeiterDAO.update(req,res, function(err, data){
            if(err) return next(err);
            if(data){res.send(data)} else {res.end();}
        });
    },
    
    delete: function(req, res, next){
        console.log("serviceMitarbeiter.js --> delete");
        mitarbeiterDAO.delete(req,res, function(err,data){
            if(err) return next(err);
            res.send(data);
            res.end();
        });
    },
    
};

