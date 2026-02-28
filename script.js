const listaGlosnikow = [
    ["JL Audio 12W7AE", "Bardzo czysty dźwięk i duża moc 1000W RMS."],
    ["Pride Tv.3 15", "Rosyjski głośnik do bardzo mocnego basu."],
    ["Ground Zero GZPW", "Niemiecka jakość, idealny na zawody car audio."],
    ["Sundown Audio SA", "Bardzo popularny głośnik, wytrzymuje duże obciążenia."],
    ["B2 Audio Rage", "Duński projekt, gra bardzo szybko i mocno."],
    ["Excursion SHX", "Dobry i tani głośnik dla początkujących."],
    ["Digital Designs DD9915", "Ręcznie robiony potwór z USA."],
    ["Hertz Mille Legend", "Dla tych, co kochają czystą muzykę, nie tylko hałas."],
    ["Rockford Fosgate P3", "Klasyczny amerykański bas do każdego auta."],
    ["Deaf Bonce Apocalypse", "Bardzo głośny, słychać go z daleka."],
    ["Audio System R12", "Bardzo sprawny głośnik z Niemiec."],
    ["Kicker Solo-Baric L7", "Ma kwadratowy kształt, przez co robi większe ciśnienie."]
];
const fajneFakty = [
    "Najgłośniejsze auta mają ponad 180 decybeli!",
    "Dobre kable to podstawa, najlepiej z czystej miedzi.",
    "Skrzynia z dziurą (BR) gra głośniej niż zamknięta.",
    "Wygłuszenie bagażnika bardzo poprawia jakość basu.",
    "Moc RMS to ta prawdziwa moc, a nie MAX.",
    "Szyby w autach SPL potrafią pękać od basu!",
    "Hairtrick to uniesienie włosów przez powietrze z subwoofera."
];
window.onload = function() {
    pokazGlosniki(listaGlosnikow);
    wyswietlLosowyFakt();
    ustawDzialanie();
};
function pokazGlosniki(dane) {
    const kontener = document.getElementById("miejsceNaListe");
    kontener.innerHTML = "";

    for (let i = 0; i < dane.length; i++) {
        let nazwa = dane[i][0];
        let opis = dane[i][1];
        kontener.innerHTML += `
            <div class="col-md-4">
                <div class="karta-suba">
                    <h5 class="text-primary">${nazwa}</h5>
                    <p>${opis}</p>
                </div>
            </div>
        `;
    }
}
function ustawDzialanie() {
    document.getElementById("przyciskKolor").addEventListener("click", function() {
        const paleta = ["#ca8c8c", "#a8ac76", "#709457", "#798ab9", "#a16f9f"];
        let numer = Math.floor(Math.random() * paleta.length);
        document.getElementById("caleTlo").style.backgroundColor = paleta[numer];
    });
    document.getElementById("wyszukiwarka").addEventListener("input", function(e) {
        let tekst = e.target.value.toLowerCase();
        
        let wynik = listaGlosnikow.filter(function(element) {
            return element[0].toLowerCase().includes(tekst);
        });
        
        pokazGlosniki(wynik);
    });
    document.getElementById("przyciskZaloguj").addEventListener("click", function() {
        let imie = document.getElementById("poleImie").value;
        let blad = document.getElementById("komunikatBledu");
        let powitanie = document.getElementById("napisWitaj");
        let blok = document.getElementById("blokLogowania");

        if (imie.trim() === "") {
            blad.style.display = "block";
        } else {
            blad.style.display = "none";
            powitanie.innerText = "Witaj " + imie + "!";
            blok.style.display = "none";
        }
    });
}
function wyswietlLosowyFakt() {
    const pole = document.getElementById("miejsceNaFakt");
    let los = Math.floor(Math.random() * fajneFakty.length);
    pole.innerText = fajneFakty[los];
}
//Oczywiście posiłkowałem się internetem (nie sztuczną inteligencją) oraz i zarazem najbardziej Sora materiałami które są ta naszym Teamsie. Miłego sprawdzania i dnia czy weekendu zależy kiedy sor to sprawdza :)