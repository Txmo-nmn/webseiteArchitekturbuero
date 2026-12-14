
/****************************************************************
 *Copyright (c) by Maloy Kroll, Eléna Maroli, Simon Jegl, Noah Ringle, Florian Niestroj, Timo Neumann
 ****************************************************************/


/*gemeinsamer Header & Footer Code entnommen aus JobUnterseiteAufgabe3.html von Maloy & Elena*/

var headerString = `
<nav class="navigation">
    <ul>
        <li><img class="kleiner" id="LogoBild" src="./assets/sonstige/FTSNME_Logo.png" alt="Logo"></li>
        <li><a href="index-dyn.html">Home</a></li>
        <li><a href="JobUnterseiteAufgabe3.html">Stellenangebote</a></li>
        <li><a href="ArchitektProjekte.html">Projekte</a></li>
        <li><a href="Mitarbeiter.html">Mitarbeiter</a></li>
        <li><button class="loginundentlogen" onclick="einloggen()" id="logKnopf">Loggen</button></li>
    </ul>
</nav>
`;

var footerString = `
<footer class="item-footer">
    <div class="footer navigation">
        <ul>
            <li><a href="bin-noch-in-Arbeit.html">Impressum</a></li>
            <li><a href="bin-noch-in-Arbeit.html">Datenschutz</a></li>
        </ul>
    </div>
</footer>`;

$("body").prepend(headerString);
$("body").append(footerString);

function aktiveSeite(seite) {
    $(".navigation a[href='" + seite + "']").addClass("active");
}