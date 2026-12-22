/* *****************************************************************
* Diese Datei gehört zum imuk3-webeng-Musterprojekt                *
*  Copyright (c) SS 26 von Andrea Kohlhase                                 *
* Kostenlos zu benutzen für WebEng-Studierende im SS 26    *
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
