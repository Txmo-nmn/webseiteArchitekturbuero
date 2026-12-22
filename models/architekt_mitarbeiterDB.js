/* *****************************************************************
* Diese Datei gehört zum imuk3-webeng-Musterprojekt                *
*  Copyright (c) SS 26 von Andrea Kohlhase                                 *
* Kostenlos zu benutzen für WebEng-Studierende im SS 26    *
******************************************************************** */

module.exports = function (orm, db) {
    db.define('buecherDB_Prof', {
		titel:   { type: 'text'},
		autor:   { type: 'text'},
		zustand: { type: 'text'},
		preis:   { type: 'text'}
    });
};