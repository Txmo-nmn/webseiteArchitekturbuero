// ===== header.js =====
// Header (Navigation + Login) und Footer für alle Seiten
// Einbinden ganz unten im body, VOR dem eigenen Script der Seite:
// <script type="text/javascript" src="Header_Footer.js"></script>
// Voraussetzung: jQuery ist im head eingebunden.

var headerString = `
<nav class="navigation">
    <ul>
        <li><img class="kleiner" id="LogoBild" src="./assets/sonstige/FTSNME_Logo.png" alt="Logo"></li>
        <li><a href="index-dyn.html">Home</a></li>
        <li><a href="JobUnterseiteAufgabe3.html">Stellenangebote</a></li>
        <li><a href="ArchitektProjekte.html">Projekte</a></li>
        <li><a href="Mitarbeiter.html">Mitarbeiter</a></li>
        <li><button class="loginundentlogen" id="logKnopf">Loggen</button></li>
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

// Aktuelle Seite im Menü hervorheben
for (link of $(".navigation a")) {
    if (window.location.pathname.endsWith(link.getAttribute("href"))) {
        $(link).addClass("active");
    }
}


//----------------------LOGIN/LOGOUT/ROLLEN-----------------------------
function oeffnenLogin() {
    console.log("oeffnenLogin");
    $(".mask, .maske").hide();
    $("#loginBereich").parents().show();
    $("#loginBereich").show();
}

function einloggen() {
    console.log("einloggen");
    var rollen = "";
    for (checkbox of $(".rolle:checked")) {
        rollen = rollen + checkbox.value + " ";
    }
    sessionStorage.setItem("eingeloggt", "true");
    sessionStorage.setItem("rollen", rollen);
    document.getElementById("loginBereich").style.display = "none";
    aktualisierenDOM();
}

function ausloggen() {
    console.log("ausloggen");
    sessionStorage.setItem("eingeloggt", "false");
    sessionStorage.setItem("rollen", "");
    $(".rolle").prop("checked", false);
    aktualisierenDOM();
}

function aktualisierenDOM() {
    console.log("aktualisierenDOM");
    var eingeloggt = sessionStorage.getItem("eingeloggt") == "true";
    setzenLogKnopf(eingeloggt);
    setzenBerechtigungen(eingeloggt);
}

function setzenLogKnopf(eingeloggt) {
    console.log("setzenLogKnopf mit " + eingeloggt);
    if (eingeloggt) {
        $("#logKnopf").html("Entloggen").attr("onclick", "ausloggen()");
    } else {
        $("#logKnopf").html("Loggen").attr("onclick", "oeffnenLogin()");
    }
}

function setzenBerechtigungen(eingeloggt) {
    console.log("setzenBerechtigungen mit " + eingeloggt);
    $(".verwalter").attr("verwalterVisible", false);
    $(".aushilfe").attr("aushilfeVisible", false);
    if (eingeloggt) {
        var rollen = sessionStorage.getItem("rollen").split(" ");
        for (var i = 0; i < rollen.length; i++) {
            if (rollen[i] != "") {
                $("." + rollen[i]).attr(rollen[i] + "Visible", true);
            }
        }
    }
}


aktualisierenDOM();
