const multer = require("multer");

module.exports = function(app, controllers) {
    
    //Routing zur Home-Page (unterschiedliche Routes, aber ein hardkodierter Service)
    app.get('/', controllers.serviceUtils.index);
    app.get('/index', controllers.serviceUtils.index);
    app.get('/favicon.ico', controllers.serviceUtils.durchreichen);
    

//Standard für Login und Logout
    //--> Anmeldung
    app.post(   '/login'                  , controllers.protect.loginSet);
    //--> Registrierung
    app.get(    '/signinBasic.html'       , controllers.serviceUtils.durchreichen);
    app.post(   '/signin'                 , controllers.protect.signinSet);
    //--> Abmeldung
    app.get(    '/logout'                 , controllers.protect.logout);
	 //--> Lesen Login-Status/Rollen
    app.get('/service_istEingelogged', controllers.serviceUtils.istEingelogged);
    app.get('/service_rollenAbfrage' , controllers.protect.readRoles);
    
//Hilfsroutes 
    app.get('/pics/*', controllers.serviceUtils.durchreichen);
	app.get('/fonts/*', controllers.serviceUtils.durchreichen);
    app.get('/client-js/*', controllers.serviceUtils.durchreichen);
    app.get('/*.css', controllers.serviceUtils.durchreichen);
    app.get('/*.html', controllers.serviceUtils.durchreichen);

	

//Routing zum serviceBuecher-Controller ohne REST mit generalInterface.html
    app.post(  '/buch-lesen/:id'   , controllers.serviceBuecher.get);
    app.post(  '/buecher-lesen'    , controllers.serviceBuecher.getall);
    app.post(  '/buch-anlegen'     , controllers.serviceBuecher.create);
    app.post(  '/buch-aendern/:id' , controllers.serviceBuecher.update);
    app.post(  '/buch-loeschen/:id', controllers.serviceBuecher.delete);  

  
//Routing zum serviceBuecher-Controller mit REST
    app.get(   '/buchladen-webapp-kaufen.html', controllers.serviceUtils.durchreichen);
    app.get(   '/buch-kaufen/:id' , controllers.serviceBuecher.get);
    app.get(   '/buch-kaufen'     , controllers.serviceBuecher.getall);
    app.post(  '/buch-kaufen'     , controllers.serviceBuecher.create);
    app.put(   '/buch-kaufen/:id' , controllers.serviceBuecher.update);
    app.delete('/buch-kaufen/:id' , controllers.serviceBuecher.delete);

    //Routing zum serviceMitarbeiter-Controller mit REST
    app.get(   '/mitarbeiter.html', controllers.serviceUtils.durchreichen);
    app.get(   '/mitarbeiter/:id' , controllers.serviceMitarbeiter.get);
    app.get(   '/mitarbeiter'     , controllers.serviceMitarbeiter.getall);
    app.post(  '/mitarbeiter'     , controllers.serviceMitarbeiter.create);
    app.put(   '/mitarbeiter/:id' , controllers.serviceMitarbeiter.update);
    app.delete('/mitarbeiter/:id' , controllers.serviceMitarbeiter.delete);

	
// Generiere Datenmaske aller Dateinamen in einem Ordner
	app.get('/filesInFolder/:folder', controllers.serviceUtils.filesInFolder);


    console.log("Server wurde gestartet am " + new Date + "!");
    
};
