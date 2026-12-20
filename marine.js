/* Wilhelms Marinezeit 1900–1902 · Sektion mit Karte, Stationen, Zeitgeschichte und Bildern */
(function(){
const XY={Kiel:[515,166],Brunsb:[512,166],NSee:[507,166],Dover:[502,174],Ushant:[491,180],Vicente:[486,203],Gibraltar:[492,204],Sicily:[518,202],Crete:[535,207],PortSaid:[547,212],Suez:[547,215],RedSea1:[552,224],RedSea2:[559,238],Perim:[563,242],Aden:[565,241],Guard:[575,242],IndOc:[594,250],Colombo:[615,250],SriS:[616,252],Malacca1:[637,252],Malacca2:[644,255],Singapore:[650,258],SCS1:[656,253],SCS2:[665,238],Taiwan:[671,225],Wuhan:[678,215],Yellow:[677,207],Tsingtau:[674,204],Woosung:[676,212],Taku:[671,199],Shanhaiguan:[674,197],Nagasaki:[687,210],Kobe:[695,207],Yokohama:[702,205],Hakodate:[703,193],Masanpo:[686,206],Chifu:[675,201],PortArthur:[675,199],Chemulpo:[683,202],Hongkong:[665,227],Bremerhaven:[512,168],Korea:[682,207]};
const OUT=["Kiel","Brunsb","NSee","Dover","Ushant","Vicente","Gibraltar","Sicily","Crete","PortSaid","Suez","RedSea1","RedSea2","Perim","Aden","Guard","IndOc","Colombo","SriS","Malacca1","Malacca2","Singapore","SCS1","SCS2","Taiwan","Wuhan","Yellow","Tsingtau"];
const BACK=["Tsingtau","Yellow","Wuhan","Taiwan","SCS2","SCS1","Singapore","Malacca2","Malacca1","SriS","Colombo","IndOc","Guard","Aden","Perim","RedSea2","RedSea1","Suez","PortSaid","Crete","Sicily","Gibraltar","Vicente","Ushant","Dover","NSee","Bremerhaven"];
const SPOKES=[["Tsingtau","Woosung"],["Tsingtau","Taku"],["Tsingtau","Shanhaiguan"],["Tsingtau","Chifu"],["Chifu","PortArthur"],["Tsingtau","Nagasaki"],["Nagasaki","Kobe"],["Kobe","Yokohama"],["Yokohama","Hakodate"],["Nagasaki","Masanpo"],["Masanpo","Chemulpo"],["Woosung","Hongkong"],["Hongkong","Singapore"]];
/* Stationen: k=Karte, d=Datum laut Heft, de/pt=Text */
const ST=[
{k:"Kiel",d:"1900",de:"Wilhelm wird im Januar 1900 in Stettin ausgehoben und kommt im Februar in die Kieler Matrosenkaserne. Am 31. März geht er an Bord der Fürst Bismarck. Am 1. April, so schreibt er, wird sie in Dienst gestellt und die Flagge gehisst. Es folgen Probefahrten, Kohlentage, Dockzeit und Schießübungen.",pt:"Wilhelm é recrutado em Stettin em janeiro de 1900 e vai em fevereiro para o quartel de marinheiros de Kiel. Em 31 de março embarca no Fürst Bismarck. Em 1º de abril, escreve ele, o navio entra em serviço e a bandeira é içada. Seguem-se viagens de prova, dias de carvão, tempo no dique e exercícios de tiro."},
{k:"Dover",d:"Anfang Juli 1900",de:"Nach einem Besuch des Kaisers an Bord verlässt das Schiff Kiel. Am 2. Juli passiert es die Linie Dover–Calais. Von da an gilt es laut Heft als Schiff im Kriegszustand und es werden die Kriegsartikel verlesen. Nach der Abfahrt am 30. Juni 1900, so die Schiffsgeschichte, geht es über Gibraltar und den Suezkanal nach Asien.",pt:"Depois de uma visita do imperador a bordo, o navio deixa Kiel. Em 2 de julho passa a linha Dover–Calais. A partir daí vale, segundo o caderno, como navio em estado de guerra e são lidos os artigos de guerra. Depois da partida em 30 de junho de 1900, segundo a história do navio, a rota segue por Gibraltar e o Canal de Suez até a Ásia."},
{k:"Gibraltar",d:"Juli 1900",de:"In Gibraltar wird gekohlt, die Männer schlafen mit staubigem Zeug an Deck. Wilhelm schreibt, dass wegen der Hitze die Fahrt mit 17 Meilen kaum durchzuhalten ist und Matrosen als Heizer aushelfen müssen.",pt:"Em Gibraltar abastece-se de carvão; os homens dormem no convés com a roupa empoeirada. Wilhelm escreve que, por causa do calor, manter 17 milhas é quase impossível e marinheiros precisam ajudar como foguistas."},
{k:"PortSaid",d:"Juli 1900",de:"Kurz davor bricht im Heft ein Brand im hinteren Kesselraum aus, der ohne großen Schaden gelöscht wird. In Port Said gibt es keine Kohlen, nach 18 Stunden geht es weiter.",pt:"Pouco antes, segundo o caderno, houve um incêndio na casa das caldeiras de popa, apagado sem grandes danos. Em Port Said não há carvão; depois de 18 horas segue-se viagem."},
{k:"Aden",d:"18.–20. Juli 1900",de:"In Aden gibt es wieder keine Kohlen, das Schiff muss nach Perim zurück und verliert zwei Tage. Auf der Weiterfahrt nach Colombo fallen die Heizer wegen der Hitze „wie die Fliegen“ um, sagt Wilhelm.",pt:"Em Aden de novo não há carvão; o navio volta a Perim e perde dois dias. Na viagem para Colombo os foguistas desmaiam de calor “como moscas”, diz Wilhelm."},
{k:"Colombo",d:"26. Juli 1900",de:"Ankunft in Colombo, kaum Zeit zum Kohlen. Kalte Duschen aus dem Schlauch an Oberdeck.",pt:"Chegada a Colombo, quase sem tempo para carregar carvão. Banhos frios de mangueira no convés superior."},
{k:"Singapore",d:"Anfang August 1900; 1902 erneut",de:"Einige Tage Aufenthalt, die ersten freien Stunden an Land. Wilhelm findet die Stadt groß, aber die Straßen schmutzig. Auf der Rückreise 1902 hält auch der Heimreise-Dampfer hier (6. Juli).",pt:"Alguns dias de parada, as primeiras horas livres em terra. Wilhelm acha a cidade grande, mas as ruas sujas. Na volta, em 1902, o vapor de regresso também para aqui (6 de julho)."},
{k:"Tsingtau",d:"Mitte August 1900 – Juni 1902",de:"Tsingtau, der Hafen der deutschen Kolonie Kiautschou, ist Standort. Am 17. August kommt der Admiral an Bord. Hier erlebt Wilhelm Weihnachten 1900 und Kaisers Geburtstag. Vom 16. bis 18. März 1901 ist Graf Waldersee an Bord, so steht es im Heft. Im Juni 1902 wird die alte Mannschaft abgelöst.",pt:"Tsingtau, o porto da colônia alemã de Kiautschou, é a base. Em 17 de agosto o almirante vem a bordo. Aqui Wilhelm passa o Natal de 1900 e o aniversário do imperador. De 16 a 18 de março de 1901 o conde Waldersee está a bordo, segundo o caderno. Em junho de 1902 a velha guarnição é rendida."},
{k:"Woosung",d:"ab 20. August 1900",de:"Woosung am Yangtse bei Schanghai: Das Schiff liegt oft wochenlang vor Anker. Wilhelm fährt mit Urlaub nach Schanghai. Im Juli 1901 geht es den Yangtse aufwärts bis Nanking.",pt:"Woosung, no rio Yangtzé perto de Xangai: o navio fica semanas ancorado. Wilhelm vai com licença a Xangai. Em julho de 1901 sobe o Yangtzé até Nanquim."},
{k:"Taku",d:"15. September 1900",de:"Taku an der Mündung des Peiho. Hier liegt das Schiff bis Anfang Oktober. Mehr als zwei Wochen liegt das Schiff dort ohne Bewegung vor Anker.",pt:"Taku, na foz do Peiho. O navio fica ali até o início de outubro. O navio fica ali sem se mover por mais de duas semanas."},
{k:"Shanhaiguan",d:"1.–4. Oktober 1900",de:"Plötzlich fährt das Schiff nach Schanhaiguan, um die dort stehenden Kameraden zu unterstützen. Eine Landungstruppe geht am Morgen an Land, die Geschütze sind klar. Nach wenigen Stunden wehen deutsche Flaggen.",pt:"De repente o navio segue para Shanhaiguan, para apoiar os camaradas ali. Uma tropa de desembarque vai a terra de manhã, os canhões ficam prontos. Poucas horas depois tremulam bandeiras alemãs."},
{k:"Nagasaki",d:"28. Oktober – Nov. 1900; Nov.–Dez. 1901; Juni 1902",de:"Nagasaki ist die Werft- und Erholungsstation. Wilhelm schwärmt von den bewachsenen Bergen und Spaziergängen. 1901 liegt das Schiff mehrere Wochen im Dock. Hier geht es im Juni 1902 auch nach Hause.",pt:"Nagasaki é a estação de estaleiro e descanso. Wilhelm se encanta com as montanhas verdes e os passeios. Em 1901 o navio passa várias semanas no dique. É também de lá que, em junho de 1902, começa a volta."},
{k:"Kobe",d:"Juli 1901",de:"Kobe, Yokohama und Hakodate liegen auf der Kreuzfahrt durch Japan im Sommer 1901. Hakodate erreicht das Geschwader am 14. August.",pt:"Kobe, Yokohama e Hakodate ficam no cruzeiro pelo Japão no verão de 1901. A esquadra chega a Hakodate em 14 de agosto."},
{k:"Chemulpo",d:"24. Sept. 1901",de:"In Chemulpo kommt der Kronprinz von Korea, um das Schiff zu besichtigen. Wilhelm wundert sich, dass man den Prinzen in der Gesellschaft nicht erkennt.",pt:"Em Chemulpo o príncipe herdeiro da Coreia vem ver o navio. Wilhelm estranha que não se reconheça o príncipe no meio do grupo."},
{k:"PortArthur",d:"Sept. 1901",de:"Port Arthur und Dalny sind russische Häfen. Im Heft werden zwei russische Kriegsschiffe zur Begrüßung genannt.",pt:"Port Arthur e Dalny são portos russos. No caderno são citados dois navios de guerra russos na saudação."},
{k:"Hongkong",d:"Januar 1902",de:"Im Januar 1902 fährt die Fürst Bismarck nach Hongkong, am 27. Januar wird an Bord Kaisers Geburtstag gefeiert, mit einer Flasche Bier und drei Zigarren.",pt:"Em janeiro de 1902 o Fürst Bismarck segue para Hong Kong; em 27 de janeiro comemora-se a bordo o aniversário do imperador, com uma garrafa de cerveja e três charutos."},
{k:"Bremerhaven",d:"August 1902",de:"Die Rückreise: Tsingtau 24. Juni, Nagasaki 27. Juni, Singapore, Colombo, Aden, Suez, Port Said, Gibraltar, Lissabon. An einem Sonntag im August morgens um halb drei erreicht Wilhelm Bremerhaven, dann geht es mit der Bahn nach Kiel. Dort werden die Entlassungspapiere fertig gemacht.",pt:"A volta: Tsingtau em 24 de junho, Nagasaki em 27 de junho, Singapura, Colombo, Aden, Suez, Port Said, Gibraltar, Lisboa. Num domingo de agosto, às duas e meia da manhã, Wilhelm chega a Bremerhaven e segue de trem para Kiel. Ali preparam-se os papéis de dispensa."}
];
const NOTE={de:"Die Angaben stammen aus Wilhelms Heft in Kurrentschrift; einzelne Daten sind dort schwer lesbar und können falsch gelesen sein.",pt:"As informações vêm do caderno de Wilhelm em escrita Kurrent; algumas datas são de difícil leitura e podem estar erradas."};
const WORLD=[
{y:"1898",de:"Deutschland pachtet die Bucht von Kiautschou mit Tsingtau von China (99 Jahre).",pt:"A Alemanha arrenda de a China a baía de Kiautschou, com Tsingtau (99 anos).",u:"https://de.wikipedia.org/wiki/Kiautschou"},
{y:"1900",de:"Boxeraufstand in China. Eine internationale Armee greift ein. Die Fürst Bismarck, auf der Wilhelm dient, wird nach dem Aufstand 1900 nach China geschickt.",pt:"Revolta dos Boxers na China. Um exército internacional intervém. O Fürst Bismarck, em que Wilhelm serve, é enviado à China em 1900, por causa da revolta.",u:"https://de.wikipedia.org/wiki/Boxeraufstand"},
{y:"1900/01",de:"Alfred Graf von Waldersee ist Oberbefehlshaber der Truppen in China und zieht am 17. Oktober 1900 in Peking ein. Im Heft kommt er am 16. März 1901 in Tsingtau an Bord.",pt:"Alfred conde von Waldersee é comandante supremo das tropas na China e entra em Pequim em 17 de outubro de 1900. No caderno, ele vem a bordo em Tsingtau em 16 de março de 1901.",u:"https://de.wikipedia.org/wiki/Alfred_von_Waldersee"},
{y:"1901",de:"Das Boxerprotokoll beendet den Krieg (7. September 1901). Das Geschwader kehrt zu Routine, Übungen und Hafenbesuchen zurück.",pt:"O Protocolo dos Boxers encerra a guerra (7 de setembro de 1901). A esquadra volta à rotina, exercícios e visitas a portos.",u:"https://de.wikipedia.org/wiki/Boxeraufstand"},
{y:"1909",de:"Die Fürst Bismarck bleibt bis 1909 Flaggschiff des Ostasiengeschwaders. Wilhelm ist da seit 1906 verheiratet und lebt in Kiel.",pt:"O Fürst Bismarck permanece até 1909 como capitânia da esquadra da Ásia Oriental. Wilhelm já é casado desde 1906 e mora em Kiel.",u:"https://en.wikipedia.org/wiki/SMS_F%C3%BCrst_Bismarck"}
];
const SHIPS=[
{n:"S.M.S. Fürst Bismarck",de:"Erster deutscher Großer (Panzer-)Kreuzer, 127 m lang, rund 11.000 t, 18,7 Knoten, 12 Kessel. Indienststellung 1. April 1900. Ab 17. August 1900 Flaggschiff des Ostasiengeschwaders. Die Heizer wie Wilhelm schaufeln die Kohle für die Kessel.",pt:"Primeiro cruzador encouraçado alemão, 127 m de comprimento, cerca de 11.000 t, 18,7 nós, 12 caldeiras. Entrou em serviço em 1º de abril de 1900. A partir de 17 de agosto de 1900, capitânia da esquadra da Ásia Oriental. Foguistas como Wilhelm jogam o carvão nas caldeiras."},
{n:"S.M.S. Hertha, Hansa, Thetis, Bussard, Geier, Vineta",de:"Im Heft nennt Wilhelm ein Geschwader aus dem Großen Kreuzer Fürst Bismarck sowie Hertha, Hansa, den kleinen Kreuzern Thetis [?], Bussard, Geier und Vineta [?] und einem Torpedoboot (S 90) bei einer Übung vor Tsingtau.",pt:"No caderno Wilhelm cita uma esquadra formada pelo cruzador Fürst Bismarck, Hertha, Hansa, os cruzadores pequenos Thetis [?], Bussard, Geier e Vineta [?] e um torpedeiro (S 90) em exercício diante de Tsingtau."},
{n:"S.M.S. Tiger, S.M.S. Kaiser [?]",de:"Die Tiger soll im Mai 1901 den Admiral zu den Schiffen vor Woosung bringen. Ein Schiff „Kaiser“ [?] fährt im Heft mit langem Heimatwimpel an der Fürst Bismarck vorbei und grüßt mit Salut.",pt:"O Tiger deve levar o almirante, em maio de 1901, aos navios diante de Woosung. Um navio “Kaiser” [?] passa, no caderno, pelo Fürst Bismarck com a longa flâmula de regresso e saúda com salvas."}
];
const IMG=[
{f:"SMS Fürst Bismarck USA.jpg",c:{de:"S.M.S. Fürst Bismarck",pt:"S.M.S. Fürst Bismarck"},l:"Foto: Bain News Service, Library of Congress · gemeinfrei"},
{f:"Bundesarchiv Bild 134-C0105, SMS \"Geier\", Kleiner Kreuzer.jpg",c:{de:"Kleiner Kreuzer S.M.S. Geier, in Wilhelms Heft als Begleitschiff genannt",pt:"Cruzador pequeno S.M.S. Geier, citado no caderno de Wilhelm como navio de escolta"},l:"Foto: Bundesarchiv, Bild 134-C0105 · CC BY-SA 3.0 DE"},
{f:"Tsingtau Postkarten ca 1900 Kiautschou.jpg",c:{de:"Tsingtau, Postkarte um 1900",pt:"Tsingtau, cartão-postal por volta de 1900"},l:"Historische Postkarte · gemeinfrei"},
{f:"Labourers Cutting Grass in the Bund, Shanghai.jpg",c:{de:"Der Bund in Schanghai, vor 1900",pt:"O Bund em Xangai, antes de 1900"},l:"Foto: Lai Afong (vor 1890), Getty Museum · gemeinfrei"},
{f:"Taku Forts Landing.JPG",c:{de:"Landung des Seebataillons bei den Taku-Forts, 1900/01",pt:"Desembarque do batalhão naval nos fortes de Taku, 1900/01"},l:"Kaiserliche Marine · gemeinfrei"},
{f:"Nagasaki bay. Before 1902.jpg",c:{de:"Bucht von Nagasaki, vor 1902",pt:"Baía de Nagasaki, antes de 1902"},l:"Foto aus „Japan and Japanese“, 1902 · gemeinfrei"},
{f:"General-Feldmarschall Graf von Waldersee, Oberbefehlshaber in China, 1900.jpg",c:{de:"Generalfeldmarschall Graf von Waldersee, Oberbefehlshaber in China",pt:"Marechal de campo conde von Waldersee, comandante supremo na China"},l:"Foto: J. C. Schaarwächter, 1900 · gemeinfrei"}
];
const TX={
h:{de:"Wilhelm bei der Marine, 1900–1902",pt:"Wilhelm na Marinha, 1900–1902"},
p:{de:"Eine versteckte Seite der Familiengeschichte: Wilhelm Rostin fährt als Heizer mit dem Panzerkreuzer Fürst Bismarck von Kiel nach China und zurück. Seine Erlebnisse hat er in einem Heft in Kurrentschrift aufgeschrieben. Hier folgt seine Fahrt auf der Karte, mit dem, was gleichzeitig in der Welt geschah.",pt:"Uma página escondida da história da família: Wilhelm Rostin viaja como foguista no cruzador encouraçado Fürst Bismarck, de Kiel até a China e de volta. Suas vivências estão num caderno em escrita Kurrent. Aqui está a viagem no mapa, com o que acontecia no mundo ao mesmo tempo.",},
mapH:{de:"Die Fahrt auf der Karte",pt:"A viagem no mapa"},
out:{de:"Hinreise 1900",pt:"Ida 1900"},sp:{de:"Fahrten in Ostasien 1900–1902",pt:"Viagens na Ásia Oriental 1900–1902"},back:{de:"Rückreise 1902",pt:"Volta 1902"},
all:{de:"Ganze Strecke",pt:"Trajeto completo"},asia:{de:"Ostasien",pt:"Ásia Oriental"},
pick:{de:"Tippen Sie auf einen Ort, um zu lesen, was Wilhelm dort erlebt hat.",pt:"Toque num lugar para ler o que Wilhelm viveu ali."},
worldH:{de:"Gleichzeitig in der Welt",pt:"Ao mesmo tempo no mundo"},
shipsH:{de:"Die Schiffe",pt:"Os navios"},imgH:{de:"Bilder der Zeit",pt:"Imagens da época"},
src:{de:"Quelle: Wilhelm Rostin, „Die Erlebnisse meiner Dienstzeit“, Heft in Kurrentschrift. Als Abschrift zum Herunterladen im Abschnitt „Unterlagen“. Bilder: Wikimedia Commons, mit Urhebern und Lizenzen. Das Heft enthält Wilhelms zeitgenössische Wortwahl, die hier nicht wiedergegeben wird.",pt:"Fonte: Wilhelm Rostin, “Die Erlebnisse meiner Dienstzeit” (“Minhas vivências durante o serviço militar”), caderno em escrita Kurrent. A transcrição está para baixar na seção “Documentos”. Imagens: Wikimedia Commons, com autores e licenças. O caderno contém o vocabulário da época, que não é reproduzido aqui."},
close:{de:"Zurück zur Zeitleiste",pt:"Voltar à linha do tempo"}
};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const el=id=>document.getElementById(id);
let leg=null,sel=null,view="all";
const VB={all:"460 140 290 150",asia:"625 182 104 54"};
function d(path){return "M"+path.map(k=>XY[k].join(",")).join("L")}
function map(){
 const u=view==="all"?0.29:0.104;
 const dim=id=>leg&&leg!==id?' opacity=".18"':"";
 const lines=`<path d="${d(OUT)}" fill="none" stroke="#b5521b" stroke-width="${2.4*u}" stroke-linejoin="round"${dim("out")}/>`+
  `<path d="${d(BACK)}" fill="none" stroke="#1f6f8b" stroke-width="${2.4*u}" stroke-dasharray="${7*u} ${5*u}" stroke-linejoin="round"${dim("back")}/>`+
  SPOKES.map(([a,b])=>`<path d="${d([a,b])}" stroke="#6b3fa0" stroke-width="${2*u}" fill="none"${dim("sp")}/>`).join("");
 const pts=ST.map((s,i)=>{const [x,y]=XY[s.k];const on=sel===i;return `<g class="mst" data-i="${i}" tabindex="0" role="button" aria-label="${esc(NAME[s.k]||s.k)}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="${10*u}" fill="transparent"/><circle cx="${x}" cy="${y}" r="${(on?6:3.6)*u}" fill="${on?"#d4a000":"#fff"}" stroke="#222" stroke-width="${1.2*u}"/><text x="${x+5*u}" y="${y-5*u}" font-size="${11*u}" fill="#222" stroke="#fff" stroke-width="${3*u}" paint-order="stroke" style="pointer-events:none">${esc(NAME[s.k]||s.k)}</text></g>`}).join("");
 el("marineMap").setAttribute("viewBox",VB[view]);
 el("marineMapG").innerHTML=lines+pts;
}
const NAME={Kiel:"Kiel",Dover:"Dover",Gibraltar:"Gibraltar",PortSaid:"Port Said",Aden:"Aden",Colombo:"Colombo",Singapore:"Singapore",Tsingtau:"Tsingtau",Woosung:"Woosung",Taku:"Taku",Shanhaiguan:"Shanhaiguan",Nagasaki:"Nagasaki",Kobe:"Kobe",Chemulpo:"Chemulpo",PortArthur:"Port Arthur",Hongkong:"Hongkong",Bremerhaven:"Bremerhaven"};
function info(L){
 const i=sel;
 el("marineInfo").innerHTML=i===null?`<p style="margin:0">${esc(TX.pick[L])}</p>`:`<div class="when">${esc(ST[i].d)}</div><h3 style="margin:2px 0 6px">${esc(NAME[ST[i].k]||ST[i].k)}</h3><p style="margin:0">${esc(ST[i][L])}</p>`;
}
function render(){
 const sec=el("marine");if(!sec)return;
 const Lg=(typeof L!=="undefined"?L:"de");
 el("marineH").textContent=TX.h[Lg];el("marineP").textContent=TX.p[Lg];
 el("marineMapH").textContent=TX.mapH[Lg];
 el("marineChips").innerHTML=[["out","#b5521b",TX.out],["sp","#6b3fa0",TX.sp],["back","#1f6f8b",TX.back]].map(([id,c,t])=>`<button class="chip" data-leg="${id}" aria-pressed="${leg===id}"><i style="background:${c}"></i>${esc(t[Lg])}</button>`).join("")+
  [["all",TX.all],["asia",TX.asia]].map(([id,t])=>`<button class="chip" data-view="${id}" aria-pressed="${view===id}">${esc(t[Lg])}</button>`).join("");
 map();info(Lg);
 el("marineNote").textContent=NOTE[Lg];
 el("marineWorld").innerHTML=`<h3>${esc(TX.worldH[Lg])}</h3>`+WORLD.map(w=>`<div class="mw"><b>${esc(w.y)}</b> ${esc(w[Lg])} <a class="tag t-ctx" href="${w.u}">↗</a></div>`).join("");
 el("marineShips").innerHTML=`<h3>${esc(TX.shipsH[Lg])}</h3>`+SHIPS.map(s=>`<div class="ms"><b>${esc(s.n)}</b><div>${esc(s[Lg])}</div></div>`).join("");
 el("marineImgs").innerHTML=`<h3 style="grid-column:1/-1;margin:0">${esc(TX.imgH[Lg])}</h3>`+IMG.map(m=>{const u="https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent(m.f.replace(/ /g,"_"))+"?width=640";const page="https://commons.wikimedia.org/wiki/File:"+encodeURIComponent(m.f.replace(/ /g,"_"));return `<figure style="margin:0"><img src="${u}" alt="${esc(m.c[Lg])}" loading="lazy" style="width:100%;border-radius:10px;display:block"><figcaption style="font-size:14px;margin-top:6px">${esc(m.c[Lg])}<br><span style="font-size:11.5px;color:var(--mute)">${esc(m.l)} · <a href="${page}" style="color:inherit">Wikimedia Commons</a></span></figcaption></figure>`}).join("");
 el("marineSrc").textContent=TX.src[Lg];
 el("marineClose").textContent=TX.close[Lg];
}
function open(scroll){
 const sec=el("marine");sec.hidden=false;render();
 if(scroll)sec.scrollIntoView({behavior:"smooth"});
 try{history.replaceState(null,"","#marine")}catch(e){}
}
function init(){
 const sec=el("marine");if(!sec)return;
 sec.addEventListener("click",e=>{
  const s=e.target.closest(".mst");if(s){sel=+s.dataset.i;render();return}
  const b=e.target.closest("[data-leg]");if(b){leg=leg===b.dataset.leg?null:b.dataset.leg;render();return}
  const v=e.target.closest("[data-view]");if(v){view=v.dataset.view;render();return}
  if(e.target.closest("#marineClose")){sec.hidden=true;try{history.replaceState(null,"","#zeit")}catch(x){}el("zeit").scrollIntoView({behavior:"smooth"})}
 });
 sec.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){const s=e.target.closest(".mst");if(s){e.preventDefault();sel=+s.dataset.i;render()}}});
 document.addEventListener("click",e=>{const a=e.target.closest("[data-marine]");if(a){e.preventDefault();open(true)}});
 if(location.hash==="#marine")open(true);
 addEventListener("hashchange",()=>{if(location.hash==="#marine")open(true)});
 window.renderMarine=()=>{if(!sec.hidden)render()};
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
