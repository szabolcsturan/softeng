// hozott.js – előre megírt, Moodle-ra feltöltendő kód
// (a DOM-feltöltő kód NINCS benne, az a vizsga.js-be kerül, a ZH-n írod meg)

// --- Segédfüggvény: adat letöltése az API-ról ---
async function adatLetoltes(url) {
    const valasz = await fetch(url);
    if (!valasz.ok) throw new Error("Hiba: " + valasz.status);
    return await valasz.json();
}

function uzenet(szoveg) {
    document.getElementById("uzenet").textContent = szoveg;
}

// --- Diákok listája (egyszerű szövegként, hogy lásd az ID-kat) ---
async function diakLista() {
    const diakok = await adatLetoltes("api/student");
    document.getElementById("diakLista").textContent =
        diakok.map(d => d.studentId + " – " + d.name + " (" + d.neptun + ")").join("\n");
}

// --- Egy rekord lekérése ---
async function egyKonyv() {
    const id = document.getElementById("konyvId").value;
    try {
        const k = await adatLetoltes("api/textbook/" + id);
        document.getElementById("egyAdat").textContent = JSON.stringify(k, null, 2);
    } catch (e) { uzenet("Nincs ilyen tankönyv."); }
}

async function egyDiak() {
    const id = document.getElementById("diakId").value;
    try {
        const d = await adatLetoltes("api/student/" + id);
        diakKartya(d); // vizsga.js-ben írod meg
    } catch (e) { uzenet("Nincs ilyen diák."); }
}

// --- Módosítás (PUT) ---
async function konyvModosit() {
    const id = document.getElementById("mKonyvId").value;
    const adat = {
        title: document.getElementById("mCim").value,
        price: Number(document.getElementById("mAr").value)
    };
    const v = await fetch("api/textbook/" + id, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(adat)
    });
    uzenet(v.ok ? "Tankönyv módosítva." : "Sikertelen módosítás.");
}

async function diakModosit() {
    const id = document.getElementById("mDiakId").value;
    const adat = {
        name: document.getElementById("mNev").value,
        neptun: document.getElementById("mNeptun").value
    };
    const v = await fetch("api/student/" + id, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(adat)
    });
    uzenet(v.ok ? "Diák módosítva." : "Sikertelen módosítás.");
}

// --- Új rendelés (POST) ---
async function ujRendeles() {
    const adat = {
        studentFk: Number(document.getElementById("uDiak").value),
        textbookFk: Number(document.getElementById("uKonyv").value)
    };
    const v = await fetch("api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(adat)
    });
    if (v.ok) {
        const uj = await v.json();
        uzenet("Új rendelés felvéve, ID: " + uj.orderSk);
    } else {
        uzenet("Sikertelen felvétel (létező diák és tankönyv ID kell).");
    }
}

// --- Törlés (DELETE) ---
async function rendelesTorles() {
    const id = document.getElementById("tRendeles").value;
    const v = await fetch("api/order/" + id, { method: "DELETE" });
    uzenet(v.ok ? "Rendelés törölve." : "Nincs ilyen rendelés.");
}

// --- Külső API #1: időjárás (Open-Meteo, nem kell kulcs) ---
async function idojaras() {
    const d = await adatLetoltes("https://api.open-meteo.com/v1/forecast?latitude=47.5&longitude=19.04&current_weather=true");
    document.getElementById("idojaras").textContent =
        "Budapest most: " + d.current_weather.temperature + " °C";
}

// --- Külső API #2: árfolyam (Frankfurter, nem kell kulcs) ---
async function arfolyam() {
    const d = await adatLetoltes("https://api.frankfurter.app/latest?from=EUR&to=HUF");
    document.getElementById("arfolyam").textContent = "1 EUR = " + d.rates.HUF + " Ft";
}

// --- Nem adatbetöltés: regex-es szűrés a listában ---
function szures() {
    let minta;
    try {
        minta = new RegExp(document.getElementById("kereso").value, "i");
    } catch (e) { return; } // félig beírt, hibás regex -> nem szűrünk
    for (const li of document.querySelectorAll("#konyvLista li")) {
        li.style.display = minta.test(li.textContent) ? "" : "none";
    }
}

window.onload = () => {
    idojaras();
    arfolyam();
    if (typeof megjelenit === "function") megjelenit();
};
