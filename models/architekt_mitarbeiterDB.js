/* *****************************************************************
* Diese Datei gehört zum imuk3-webeng-Musterprojekt                *
*  Copyright (c) von Simion Jegl und Noah Ringle                   *
* Kostenlos zu benutzen für WebEng-Studierende   				   *
******************************************************************** */

module.exports = function (orm, db) {
    db.define('architekt_mitarbeiterDB', {
		name:   { type: 'text'},
		verfuegbarkeit:   { type: 'text'},
		stil: { type: 'text'},
		spezialisierung:   { type: 'text'},
		erfahrung:   { type: 'text'},
		telnummer:   { type: 'text'},
		email: { type: 'text'},
		bild:   { type: 'text'}
    });
};
