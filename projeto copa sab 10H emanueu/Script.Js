const teams = [
  {name:"Brasil",flag:"bandiras/BRASILLLL.gif",capital:"Brasília",conf:"CONMEBOL",confName:"América do Sul",trophies:5,rank:5,cont:"América do Sul"},
  {name:"Argentina",flag:"bandiras/angelical.avif",capital:"Buenos Aires",conf:"CONMEBOL",confName:"América do Sul",trophies:3,rank:1,cont:"América do Sul"},
  {name:"Uruguai",flag:"bandiras/ULUGAIIIII.png",capital:"Montevidéu",conf:"CONMEBOL",confName:"América do Sul",trophies:2,rank:16,cont:"América do Sul"},
  {name:"Colômbia",flag:"bandiras/REPUBLICU DU CUNGOOO.png",capital:"Bogotá",conf:"CONMEBOL",confName:"América do Sul",trophies:0,rank:9,cont:"América do Sul"},
  {name:"Equador",flag:"bandiras/ECUUUUADUUUUURURURURURURURURURURURURRURURRURURURURURURURUURRURUR.jpg",capital:"Quito",conf:"CONMEBOL",confName:"América do Sul",trophies:0,rank:44,cont:"América do Sul"},

  {name:"Venezuela",flag:"bandiras/VINIZUELU.jpg",capital:"Caracas",conf:"CONMEBOL",confName:"América do Sul",trophies:0,rank:55,cont:"América do Sul"},
  {name:"Paraguai",flag:"bandiras/PULUGUAIIIIIIIIIIIIIIIIIIIIIIIIIIIII.png",capital:"Assunção",conf:"CONMEBOL",confName:"América do Sul",trophies:0,rank:61,cont:"América do Sul"},
  {name:"Chile",flag:"bandiras/CHILIN.jpg",capital:"Santiago",conf:"CONMEBOL",confName:"América do Sul",trophies:0,rank:41,cont:"América do Sul"},
  {name:"Bolívia",flag:"bandiras/BLIVIAAAAAAAAAA.jpg",capital:"Sucre",conf:"CONMEBOL",confName:"América do Sul",trophies:0,rank:85,cont:"América do Sul"},
  {name:"Peru",flag:"bandiras/PIRUUUUU GLUGLUUUUUU.png",capital:"Lima",conf:"CONMEBOL",confName:"América do Sul",trophies:0,rank:40,cont:"América do Sul"},
  {name:"EUA",flag:"bandiras/USA.jpg",capital:"Washington D.C.",conf:"CONCACAF",confName:"América do Norte",trophies:0,rank:14,cont:"América do Norte"},
  {name:"México",flag:"bandiras/MEXICAN.jpg",capital:"Cidade do México",conf:"CONCACAF",confName:"América do Norte",trophies:0,rank:15,cont:"América do Norte"},
  {name:"Canadá",flag:"bandiras/CANADAAAAAAA.jpg",capital:"Ottawa",conf:"CONCACAF",confName:"América do Norte",trophies:0,rank:46,cont:"América do Norte"},
  {name:"Panamá",flag:"bandiras/PINIMAAAA.jpg",capital:"Cidade do Panamá",conf:"CONCACAF",confName:"América do Norte",trophies:0,rank:72,cont:"América do Norte"},
  {name:"Honduras",flag:"bandiras/hatiiiiiiiuuuu.png",capital:"Tegucigalpa",conf:"CONCACAF",confName:"América do Norte",trophies:0,rank:75,cont:"América do Norte"},
  {name:"Jamaica",flag:"bandiras/JAPON.jpg",capital:"Kingston",conf:"CONCACAF",confName:"América do Norte",trophies:0,rank:49,cont:"América do Norte"},
  {name:"Alemanha",flag:"bandiras/alimanhu.jpg",capital:"Berlim",conf:"UEFA",confName:"Europa",trophies:4,rank:12,cont:"Europa"},
  {name:"França",flag:"bandiras/flaça.jpg",capital:"Paris",conf:"UEFA",confName:"Europa",trophies:2,rank:2,cont:"Europa"},
  {name:"Espanha",flag:"bandiras/ESCOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOCIA.png",capital:"Madri",conf:"UEFA",confName:"Europa",trophies:1,rank:3,cont:"Europa"},
  {name:"Portugal",flag:"bandiras/PULUGUAIIIIIIIIIIIIIIIIIIIIIIIIIIIII.png",capital:"Lisboa",conf:"UEFA",confName:"Europa",trophies:0,rank:6,cont:"Europa"},
  {name:"Inglaterra",flag:"bandiras/INGLATERRU.png",capital:"Londres",conf:"UEFA",confName:"Europa",trophies:1,rank:4,cont:"Europa"},
  {name:"Itália",flag:"bandiras/ITALIANNN.png",capital:"Roma",conf:"UEFA",confName:"Europa",trophies:4,rank:8,cont:"Europa"},
  {name:"Bélgica",flag:"bandiras/bilgica.png",capital:"Bruxelas",conf:"UEFA",confName:"Europa",trophies:0,rank:10,cont:"Europa"},
  {name:"Croácia",flag:"bandiras/croácia..png",capital:"Zagreb",conf:"UEFA",confName:"Europa",trophies:0,rank:11,cont:"Europa"},
  {name:"Suíça",flag:"bandiras/SUIÇA.png",capital:"Berna",conf:"UEFA",confName:"Europa",trophies:0,rank:13,cont:"Europa"},
  {name:"Turquia",flag:"bandiras/tukia.jpg",capital:"Ancara",conf:"UEFA",confName:"Europa",trophies:0,rank:30,cont:"Europa"},
  {name:"Albânia",flag:"bandiras/alabia.jpg",capital:"Tirana",conf:"UEFA",confName:"Europa",trophies:0,rank:65,cont:"Europa"},
  {name:"Eslováquia",flag:"bandiras/TCHECAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA.png",capital:"Bratislava",conf:"UEFA",confName:"Europa",trophies:0,rank:52,cont:"Europa"},
  {name:"Bósnia",flag:"bandiras/BOSNIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA.png",capital:"Sarajevo",conf:"UEFA",confName:"Europa",trophies:0,rank:65,cont:"Europa"},
  {name:"Gales",flag:"bandiras/GALESSS.avif",capital:"Cardiff",conf:"UEFA",confName:"Europa",trophies:0,rank:20,cont:"Europa"},
  {name:"Escócia",flag:"bandiras/ESCOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOCIA.png",capital:"Edimburgo",conf:"UEFA",confName:"Europa",trophies:0,rank:38,cont:"Europa"},
  {name:"Marrocos",flag:"bandiras/MARRUCUUUUUUUUUUUUUUUUUUUUUUUUUUSUSUSUSUUSUSSSUSUSUSUUSUSUSSUSSSUSUSUSUSUSUS.png",capital:"Rabat",conf:"CAF",confName:"África",trophies:0,rank:14,cont:"África"},
  {name:"Costa do Marfim",flag:"bandiras/MARFIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIMMMMMMIIMMIMIMIIMMMIIIMIMIMIMIIMM.png",capital:"Yamoussoukro",conf:"CAF",confName:"África",trophies:0,rank:62,cont:"África"},
  {name:"Equador",flag:"bandiras/ECUUUUADUUUUURURURURURURURURURURURURRURURRURURURURURURURUURRURUR.jpg",capital:"Quito",conf:"CONMEBOL",confName:"América do Sul",trophies:0,rank:44,cont:"América do Sul"},
  {name:"Senegal",flag:"bandiras/senegau.jpg",capital:"Dacar",conf:"CAF",confName:"África",trophies:0,rank:20,cont:"África"},
  {name:"Egito",flag:"bandiras/igiytu.jpg",capital:"Cairo",conf:"CAF",confName:"África",trophies:0,rank:35,cont:"África"},
  {name:"Gana",flag:"bandiras/GANAUUUU.png",capital:"Acra",conf:"CAF",confName:"África",trophies:0,rank:47,cont:"África"},
  {name:"África do Sul",flag:"bandiras/AFLICA DO SUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUL.png",capital:"Pretória",conf:"CAF",confName:"África",trophies:0,rank:60,cont:"África"},
  {name:"Costa do Marfim",flag:"bandiras/MARFIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIMMMMMMIIMMIMIMIIMMMIIIMIMIMIMIIMM.png",capital:"Yamoussoukro",conf:"CAF",confName:"África",trophies:0,rank:62,cont:"África"},
  {name:"Rep. do Congo",flag:"bandiras/REPUBLICU DU CUNGOOO.png",capital:"Kinshasa",conf:"CAF",confName:"África",trophies:0,rank:56,cont:"África"},
  {name:"Cabo Verde",flag:"bandiras/cabu verdiiii.avif",capital:"Praia",conf:"CAF",confName:"África",trophies:0,rank:70,cont:"África"},
  {name:"Japão",flag:"bandiras/JAPON.jpg",capital:"Tóquio",conf:"AFC",confName:"Ásia",trophies:0,rank:18,cont:"Ásia"},
  {name:"Coreia do Sul",flag:"bandiras/KORIAN.jpg",capital:"Seul",conf:"AFC",confName:"Ásia",trophies:0,rank:24,cont:"Ásia"},
  {name:"Irã",flag:"bandiras/Irã.png",capital:"Teerã",conf:"AFC",confName:"Ásia",trophies:0,rank:21,cont:"Ásia"},
  {name:"Austrália",flag:"bandiras/AUSTRALIA.jpg",capital:"Camberra",conf:"AFC",confName:"Ásia",trophies:0,rank:23,cont:"Ásia"},
  {name:"Jordânia",flag:"bandiras/JURDAU.jpg",capital:"Amã",conf:"AFC",confName:"Ásia",trophies:0,rank:87,cont:"Ásia"},
  {name:"Uzbequistão",flag:"bandiras/UZBEQUISTAUZZZZZZZZ.png",capital:"Tashkent",conf:"AFC",confName:"Ásia",trophies:0,rank:74,cont:"Ásia"},
  {name:"Catar",flag:"bandiras/QITARRRR.webp",capital:"Doha",conf:"AFC",confName:"Ásia",trophies:0,rank:58,cont:"Ásia"},
  {name:"Iraque",flag:"bandiras/iraque.png",capital:"Bagdá",conf:"AFC",confName:"Ásia",trophies:0,rank:63,cont:"Ásia"},
  {name:"Curação",flag:"bandiras/curação.avif",capital:"Willemstad",conf:"CONCACAF",confName:"América do Norte",trophies:0,rank:96,cont:"América do Norte"},
  {name:"Nova Zelândia",flag:"bandiras/NULUEGAAAAAAAAAA.png",capital:"Wellington",conf:"OFC",confName:"Oceania",trophies:0,rank:97,cont:"Oceania"},
];

const confColors = {
  CONMEBOL: "#E6F1FB",
  CONCACAF: "#EAF3DE",
  UEFA:     "#EEEDFE",
  CAF:      "#FAECE7",
  AFC:      "#FAEEDA",
  OFC:      "#FBEAF0"
};

const confText = {
  CONMEBOL: "#0C447C",
  CONCACAF: "#3B6D11",
  UEFA:     "#3C3489",
  CAF:      "#993C1D",
  AFC:      "#854F0B",
  OFC:      "#993556"
};

function render(list) {
  const grid  = document.getElementById("grid");
  const empty = document.getElementById("empty");
  grid.innerHTML = "";
  if (!list.length) {
    empty.style.display = "block";
    return;
  }
  empty.style.display = "none";
  list.forEach(t => {
    const d = document.createElement("div");
    d.className = "card";
    d.innerHTML = `
      <img class="flag-img" src="${t.flag}" alt="Bandeira de ${t.name}" onerror="this.style.opacity='0.3'">
      <div class="card-name">${t.name}</div>
      <div class="card-conf" style="background:${confColors[t.conf]};color:${confText[t.conf]}">${t.conf}</div>
    `;
    d.addEventListener("click", () => openModal(t));
    grid.appendChild(d);
  });
}

function openModal(t) {
  document.getElementById("m-flag").innerHTML    = `<img src="${t.flag}" alt="Bandeira de ${t.name}" style="width:100px;height:70px;object-fit:cover;border-radius:8px;border:0.5px solid #ddd">`;
  document.getElementById("m-name").textContent    = t.name;
  document.getElementById("m-conf").innerHTML      = `<span class="conf-badge" style="background:${confColors[t.conf]};color:${confText[t.conf]}">${t.confName}</span>`;
  document.getElementById("m-capital").textContent = t.capital;
  document.getElementById("m-confed").textContent  = t.conf;
  document.getElementById("m-rank").textContent    = `#${t.rank} FIFA`;
  document.getElementById("m-cont").textContent    = t.cont;

  const tb = document.getElementById("m-trophies");
  tb.innerHTML = t.trophies > 0
    ? `<span class="trophy-badge">🏆 ${t.trophies} título${t.trophies > 1 ? "s" : ""}</span>`
    : `<span style="color:#888;font-size:14px">Nenhum</span>`;

  document.getElementById("modal-bg").style.display = "flex";
}

document.getElementById("modal-close").addEventListener("click", () => {
  document.getElementById("modal-bg").style.display = "none";
});

document.getElementById("modal-bg").addEventListener("click", function(e) {
  if (e.target === this) this.style.display = "none";
});

document.getElementById("search").addEventListener("input", function() {
  const q = this.value.toLowerCase().trim();
  render(q
    ? teams.filter(t =>
        t.name.toLowerCase().includes(q) ||
        t.capital.toLowerCase().includes(q) ||
        t.conf.toLowerCase().includes(q))
    : teams);
});

render(teams);

