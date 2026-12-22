/* *****************************************************************
* Diese Datei gehört zum imuk3-webeng-Musterprojekt                *
*  Copyright (c)   SS 26 von Andrea Kohlhase                            *
* Kostenlos zu benutzen für WebEng-Studierende im SS 26    *
******************************************************************** */

var path = require('path');
//var path=__dirname;  //|| "/home/ubuntu/workspace/projekt/views";
var mime = require('mime');
var pathNew="../views";
// Import the filesystem module
const fs = require('fs');
function ausgabeError(res, err, fileName){
   if (err) {
      console.log("########## ERROR #######", "\n", err, "\n", "########## END ERROR #######");
      res.status(err.status).end();
   } else {
      console.log('Gesendet:', fileName);
   }
}

module.exports = {
   
    durchreichen: function (req, res, next) {
        console.log("serviceUtils.js --> durchreichen von " + req.url);
        //Content-Type setzen (wg. nosniff-MIME-Type-Fehler)
        //Wegen des "Die Ressource von "http://localhost:8080/*.css" wurde wegen eines MIME-Typ-Konfliktes ("text/html") blockiert (X-Content-Type-Options: nosniff)."-Errors
        //ako neu: mime.lookup existierte nicht 
        res.type=mime.getType(req.url.split('.').pop());
        //res.setHeader('Content-Type', res.type); //evtl. doppelt gemoppelt
        //res.set("Content-Security-Policy", "default-src *.codeanyapp.com; style-src 'unsafe-inline'; script-src 'unsafe-inline'");
        var fileName=path.join(__dirname, pathNew, req.url);
        res.sendFile(fileName, function (err){ausgabeError(res, err, fileName);});
    },
    index: function (req, res, next) {
        console.log("serviceUtils.js --> index");
        var fileName=path.join(__dirname, pathNew, "index.html");
        res.sendFile(fileName, function (err){ausgabeError(res, err, fileName);});
    },
    
     generalInterface: function (req, res, next) {
        console.log("serviceUtils.js --> generalInterface");
        var fileName=path.join(__dirname, pathNew, "generalInterface.html");
        res.sendFile(fileName, function (err){ausgabeError(res, err, fileName);});
    },
        
    zeigeStudent: function(req, res, next) {
        console.log("serviceUtils.js --> zeigeStudent (id=" + req.query.id + ")");
        var studentsDAO=require('../daos/studentsDAO.js');
        
        studentsDAO.get(req,res, function(err,data){
            //console.log("serviceUtils: err=" + err.toString());
            if(err) return next(err);
            if(data){
                //var name = data.vorname + " " + data.nachname;
                var name=data.name();
                console.log("Name = " + name +"Alter:" + data.alter);
                res.send(name + " im Alter " + data.alter);
            } else{
                res.status(404).send('Zu id=' + req.query.id + ' gabe es keine Daten!')
            }
        });
    },
    
    studentAnzahl: function(req, res, next) {
        console.log("serviceUtils.js --> studentAnzahl");
        
        var studentsDAO=require('../daos/studentsDAO.js');
        
        studentsDAO.getall(req,res, function(err,data){
            if(err) return next(err);
            var anzahl = data.length;
            console.log("Anzahl = " + anzahl);
            res.send(anzahl.toString());
        });
    },
    bild: function (req, res, next) {
       console.log("serviceUtils.js --> bild");
		 const tempPath = req.file.path;
		 const targetPath = path.join(__dirname, "../views/uploads/" + req.file.originalname);
		 if (path.extname(req.file.originalname).toLowerCase() === ".png"||".jpg") {
			fs.rename(tempPath, targetPath, function(err,data){ 
				if(err) return next(err);
				res.send({msg:"File uploaded!", path:targetPath});
			});
		 } else {
			fs.unlink(tempPath, err => {
			  //if (err) return handleError(err, res);
			  if(err) return next(err);
			  res.send("Only specific file types allowed!");	
			});
		 }
	  },
        
    filesInFolder: function(req, res, next){
       console.log("serviceUtils.js --> filesInFolder von " + req.url);
       var pathNew="../views/" + req.params.folder;
       
       console.log("PathNew:" + path.join(__dirname,pathNew));
       fs.readdir(path.join(__dirname,pathNew), function (err, files){
          console.log("Files:" + files);
          res.send(files);
       })   
    },
    istEingelogged: function(req, res, next) {
        console.log("serviceUtils.js --> istEingelogged");
        var loggedIn = false;
        if(req.session.user_id){loggedIn=true}
        console.log("\t " + loggedIn);
        res.send(loggedIn);
    },
};
