// vizsga.js – EZT A ZH-N KELL BEGÉPELNED (nem töltheted fel előre!)
// 2 db DOM-feltöltés: (1) tankönyv lista, (2) diák kártya képpel

// (1) Szöveg: tankönyvek listája
async function megjelenit() {
    const konyvek = await adatLetoltes("api/textbook");
    const lista = document.getElementById("konyvLista");
    lista.innerHTML = "";
    for (const k of konyvek) {
        const li = document.createElement("li");
        li.textContent = k.textbookId + " – " + k.title + " (" + k.price + " Ft)";
        lista.appendChild(li);
    }
}

// (2) Szöveg + kép: diák kártya
function diakKartya(d) {
    const doboz = document.getElementById("diakKartya");
    doboz.innerHTML = "";
    doboz.className = "kartya";

    const kep = document.createElement("img");
    kep.src = "https://api.dicebear.com/9.x/initials/svg?seed=" + d.name;

    const szoveg = document.createElement("div");
    szoveg.innerHTML = "<b>" + d.name + "</b><br>Neptun: " + d.neptun;

    doboz.appendChild(kep);
    doboz.appendChild(szoveg);
}
