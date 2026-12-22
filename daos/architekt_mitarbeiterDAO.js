/* *****************************************************************
* Diese Datei gehört zum webeng-Musterprojekt                      *
*  Copyright (c) SS 26 von Andrea Kohlhase                                 *
* Kostenlos zu benutzen für WebEng-Studierende im SS 26    *
******************************************************************** */

module.exports = {    
    get: function (req, res, next) {
        console.log("mitarbeiterDAO.js --> get");
        req.models.architekt_mitarbeiterDB.find({id: req.params.id}, function(err, data) {
            if(err) return next(err);
            if(data.length==0){
                console.log("Keinen Eintrag gefunden (id= " + req.params.id + ")");
                return next(err);
            } else {
                console.log("\t Zeile gelesen (id= " + req.params.id + ")");
                return next(null,data[0]);
            }
        });
    },
    getall: function (req, res, next) {
        console.log("mitarbeiterDAO.js --> getall");
        req.models.architekt_mitarbeiterDB.find(function(err, data) {
            if(err) return next(err);
            console.log("\t Alle Zeilen gelesen");
            return next(null, data);
        });
    },
    create: function (req, res, next) {
        console.log("mitarbeiterDAO.js --> create");
        var anfrage = req.body;
        console.log("\t Zeile zum anlegen (name= " + anfrage.name + ")");
        req.models.architekt_mitarbeiterDB.create({
           name: anfrage.name,
			  verfuegbarkeit: anfrage.verfuegbarkeit,
			  stil: anfrage.stil,
			  spezialisierung: anfrage.spezialisierung,
            erfahrung: anfrage.erfahrung,
            telnummer: anfrage.telnummer,
            email: anfrage.email,
            bild: anfrage.bild,
        }, function(err, data) {
            if(err) return next(err);
            console.log("\t Zeile angelegt (id= " + data.id + ")");
            return next(null, data);
        });
    },
    update: function(req, res, next){
        console.log("mitarbeiterDAO.js --> update");
        var myRequest = req.body;
        console.log(JSON.stringify(req.body));
        console.log("\t update fuer id= " + req.params.id + "!" 
                    +"\t mit name=" + myRequest.name +"!");
        req.models.architekt_mitarbeiterDB.find({
            id: req.params.id
        }).each(function (mitarbeiter) {
            //myRequest-Parameter lesbar, weil wir den urlencoded-body-parser eingebunden haben
            mitarbeiter.name= myRequest.name;
			   mitarbeiter.verfuegbarkeit= myRequest.verfuegbarkeit;
			   mitarbeiter.stil= myRequest.stil;
			   mitarbeiter.spezialisierung= myRequest.spezialisierung;
            mitarbeiter.erfahrung= myRequest.erfahrung;
            mitarbeiter.telnummer= myRequest.telnummer;
            mitarbeiter.email= myRequest.email;
            mitarbeiter.bild= myRequest.bild;
        }).save(function(err){
            if(err) return next(err);
            console.log("\t Zeile geändert (id= " + req.params.id + ")");
            myRequest.id=req.params.id;
            return next(null, myRequest);
        });
    },
    delete: function(req, res, next){
        console.log("mitarbeiterDAO.js --> delete (id=" + req.params.id + ")");
        req.models.architekt_mitarbeiterDB.find({id: req.params.id}).remove(function(err, data) {
            if(err) return next(err);
            console.log("\t Zeile entfernt (id= " + req.params.id + ")");
            return next(null,data);
        });
    },
    
};



