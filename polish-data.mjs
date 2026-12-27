const Q=(prompt,visual,options,answer)=>({prompt,visual,options,answer});
export const gamesPL=[
 {name:'Policz z Tico',desc:'Liczby od 1 do 5',friend:'tico',color:'#d9f4df',rounds:[Q('Ile widzisz gwiazdek?','⭐ ⭐ ⭐',['2','3','4'],1),Q('Ile jest jabłek?','🍎 🍎',['3','1','2'],2),Q('Ile widzisz muszelek?','🐚 🐚 🐚 🐚',['4','5','2'],0),Q('Ile jest kwiatów?','🌸',['3','1','2'],1),Q('Ile jest bananów?','🍌 🍌 🍌 🍌 🍌',['4','3','5'],2)]},
 {name:'Kształty z Lulu',desc:'Koło, kwadrat, trójkąt i inne kształty',friend:'lulu',color:'#ffe0ed',rounds:[Q('Znajdź koło.','',['shape:square','shape:circle','shape:triangle'],1),Q('Który kształt ma trzy boki?','',['shape:circle','shape:square','shape:triangle'],2),Q('Znajdź kwadrat.','',['shape:square','shape:triangle','shape:circle'],0),Q('Pokaż serce.','',['shape:star','shape:heart','shape:circle'],1),Q('Znajdź gwiazdę.','',['shape:heart','shape:triangle','shape:star'],2)]},
 {name:'Kolory w ogrodzie',desc:'Rozpoznawanie barw',friend:'lulu',color:'#ffe0ed',rounds:[Q('Wskaż kolor niebieski.','',['color:żółty','color:zielony','color:niebieski'],2),Q('Wskaż kolor czerwony.','',['color:czerwony','color:niebieski','color:różowy'],0),Q('Jaki kolor ma banan?','🍌',['color:niebieski','color:żółty','color:czerwony'],1),Q('Wskaż kolor zielony.','',['color:różowy','color:zielony','color:żółty'],1),Q('Jaki kolor ma ten kwiat?','🌸',['color:żółty','color:niebieski','color:różowy'],2)]},
 {name:'Angielski z Momo',desc:'Pierwsze słówka po angielsku',friend:'momo',color:'#fff0bf',rounds:[Q('Jak po angielsku nazywa się jabłko?','🍎',['Apple','Water','Cat'],0),Q('Jak po angielsku nazywa się kot?','🐱',['Dog','Bird','Cat'],2),Q('Jak powiesz „pies” po angielsku?','🐶',['Fish','Dog','Apple'],1),Q('Jak po angielsku nazywa się woda?','💧',['Water','Flower','Sun'],0),Q('Jak po angielsku nazywa się słońce?','☀️',['Moon','Water','Sun'],2)]},
 {name:'Co żyje w oceanie?',desc:'Zwierzęta, morze i przyroda',friend:'bubble',color:'#dcecfe',rounds:[Q('Znajdź kraba.','',['🦀 Krab','🦋 Motyl','🐱 Kot'],0),Q('Które zwierzę ma osiem ramion?','',['🐠 Ryba','🐙 Ośmiornica','🦀 Krab'],1),Q('Co należy usunąć z rafy z pomocą dorosłych?','🪸',['🐚 Muszla','🐠 Ryba','🧴 Plastikowa butelka'],2),Q('Znajdź żółwia morskiego.','',['🐦 Ptak','🐢 Żółw','🐶 Pies'],1),Q('Gdzie mieszka Bubble?','',['🌳 W lesie','🏠 W domku','🌊 W oceanie'],2)]},
 {name:'Magiczna kolejność',desc:'Wzory i logiczne myślenie',friend:'tico',color:'#d9f4df',rounds:[Q('Co powinno być następne?','🔴 🔵 🔴 🔵 ❓',['color:czerwony','color:zielony','color:niebieski'],0),Q('Uzupełnij brakującą liczbę.','1   2   ?   4',['2','3','5'],1),Q('Co powinno być następne?','🍌 🍎 🍌 🍎 ❓',['🍎','🍇','🍌'],2),Q('Co powinno być następne?','⭐ ⭐ 🌙 ⭐ ⭐ ❓',['🌙','⭐','☀️'],0),Q('Która liczba jest większa?','',['2','5','1'],1)]},
 {name:'Znikający owoc Tico',desc:'Pamięć i koncentracja',friend:'tico',color:'#d9f4df',slug:'missing-fruit',rounds:[
  {kind:'fruit',prompt:'Który owoc zniknął?',fruits:['🍌','🍎','🍓'],removed:1,options:['🍌 Banan','🍎 Jabłko','🍓 Truskawka'],answer:1},
  {kind:'fruit',prompt:'Który owoc zniknął?',fruits:['🍐','🍊','🍇'],removed:0,options:['🍇 Winogrona','🍐 Gruszka','🍊 Pomarańcza'],answer:1},
  {kind:'fruit',prompt:'Który owoc zniknął?',fruits:['🍎','🍌','🍐'],removed:2,options:['🍐 Gruszka','🍌 Banan','🍎 Jabłko'],answer:0},
  {kind:'fruit',prompt:'Który owoc zniknął?',fruits:['🍇','🍓','🍊','🍌'],removed:2,options:['🍇 Winogrona','🍌 Banan','🍓 Truskawka','🍊 Pomarańcza'],answer:3},
  {kind:'fruit',prompt:'Który owoc zniknął?',fruits:['🍊','🍐','🍎','🍇'],removed:3,options:['🍐 Gruszka','🍎 Jabłko','🍇 Winogrona','🍊 Pomarańcza'],answer:2}
 ]},
 {name:'Magiczne drzwi Lulu',desc:'Dopasuj kształt klucza',friend:'lulu',color:'#ffe0ed',slug:'magic-doors',rounds:[
  {kind:'door',...Q('Które drzwi pasują do klucza?','shape:triangle',['shape:circle','shape:triangle','shape:square'],1),explanation:'Trójkątny klucz pasuje do drzwi z trójkątem.'},
  {kind:'door',...Q('Które drzwi pasują do klucza?','shape:circle',['shape:square','shape:triangle','shape:circle'],2),explanation:'Okrągły klucz pasuje do drzwi z kołem.'},
  {kind:'door',...Q('Które drzwi pasują do klucza?','shape:square',['shape:square','shape:circle','shape:triangle'],0),explanation:'Kwadratowy klucz pasuje do drzwi z kwadratem.'},
  {kind:'door',...Q('Które drzwi pasują do klucza?','shape:star',['shape:triangle','shape:star','shape:circle'],1),explanation:'Klucz w kształcie gwiazdy pasuje do drzwi z gwiazdą.'},
  {kind:'door',...Q('Które drzwi pasują do klucza?','shape:triangle',['shape:triangle','shape:square','shape:star'],0),explanation:'Trójkątny klucz pasuje do drzwi z trójkątem.'}
 ]},
 {name:'Oceaniczne grupy Bubble’a',desc:'Więcej i mniej',friend:'bubble',color:'#dcecfe',slug:'ocean-groups',rounds:[
  {kind:'quantity',...Q('Gdzie jest więcej muszelek?','',['Po lewej','Po prawej'],1),emoji:'🐚',counts:[2,4]},
  {kind:'quantity',...Q('Gdzie jest mniej rybek?','',['Po lewej','Po prawej'],1),emoji:'🐠',counts:[5,2]},
  {kind:'quantity',...Q('Gdzie jest więcej krabów?','',['Po lewej','Po prawej'],0),emoji:'🦀',counts:[4,3]},
  {kind:'quantity',...Q('Gdzie jest mniej gwiazdek?','',['Po lewej','Po prawej'],0),emoji:'⭐',counts:[1,5]},
  {kind:'quantity',...Q('Gdzie jest więcej rybek?','',['Po lewej','Po prawej'],1),emoji:'🐟',counts:[3,6]}
 ]},
 {name:'Gdzie mieszkają zwierzęta?',desc:'Poznaj środowiska życia zwierząt',friend:'momo',color:'#fff0bf',slug:'animal-habitats',rounds:[
  {...Q('Gdzie żyje niedźwiedź polarny?','🐻‍❄️',['🏜️ Pustynia','❄️ Arktyka','🌴 Las tropikalny'],1),explanation:'Niedźwiedzie polarne żyją w Arktyce.'},
  {...Q('Gdzie żyje wielbłąd?','🐪',['🏜️ Pustynia','🌊 Ocean','❄️ Arktyka'],0),explanation:'Wielbłądy są przystosowane do życia na pustyni.'},
  {...Q('Gdzie żyje delfin?','🐬',['🌳 Las','🏜️ Pustynia','🌊 Ocean'],2),explanation:'Większość delfinów żyje w oceanie.'},
  {...Q('Gdzie żyje orangutan?','🦧',['🌴 Las tropikalny','❄️ Arktyka','🌊 Ocean'],0),explanation:'Orangutany żyją w lasach tropikalnych.'},
  {...Q('Gdzie często żyje żaba?','🐸',['🏜️ Pustynia','🪷 Staw','❄️ Arktyka'],1),explanation:'Wiele żab żyje w stawach lub w ich pobliżu.'}
 ]}
];

const groupColors={tico:'#d9f4df',momo:'#fff0bf',lulu:'#ffe0ed',bubble:'#dcecfe',forest:'#e5e3fc'};
const extra=(id,name,desc,friend,rounds)=>({id,name,desc,friend,color:groupColors[friend],rounds});
const number=(p,v,n,options)=>Q(p,v,options.map(String),options.indexOf(n));
const color=(p,v,opts,a)=>Q(p,v,opts.map(x=>'color:'+x),opts.indexOf(a));
const size=(p,values,a)=>Q(p,'',values.map(n=>'size:'+n),values.indexOf(a));
const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const polishExtra=[
 extra(3,'Pękające bąbelki','Liczenie i dotykanie','bubble',[2,4,1,5,3].map(n=>({...Q('Dotknij wszystkich bąbelków!','',['1','2','3'],0),kind:'tap',count:n,emoji:'🫧'}))),
 extra(4,'Poszukiwanie gwiazdek','Odnajdź gwiazdki w lesie','forest',[{...Q('Odnajdź trzy ukryte gwiazdki.','',['1','2','3'],0),kind:'tap',count:3,emoji:'⭐'}]),
 extra(5,'Magiczny pociąg liczb','Liczby od 1 do 10','tico',[6,8,7,10,9].map(n=>number('Ile wagoników ma pociąg?','🚂 '+Array(n).fill('🚃').join(' '),n,n===10?[8,9,10]:[n-1,n,n+1]))),
 extra(6,'Brakująca liczba','Kolejność liczb','tico',[2,4,6,8,9].map(n=>number('Której liczby brakuje?',(n-1)+'  ?  '+(n+1),n,[n-1,n,n+1]))),
 extra(7,'Kryształowa pamięć','Zapamiętywanie obrazków','tico',[
  ['💎','⭐','🌙'],['🌈','🍌','🐚'],['🐢','🦋','🌷'],['⭐','🍎','☀️'],['🐟','💎','🦀']
 ].map((fruits,i)=>({kind:'fruit',prompt:'Który obrazek zniknął?',fruits,removed:i%3,options:fruits,answer:i%3}))),
 extra(9,'Matematyczne skarby','Dodawanie do 5','tico',[[1,1],[1,2],[2,2],[3,1],[2,3]].map(([a,b])=>number('Ile skarbów jest razem?',Array(a).fill('💎').join(' ')+' + '+Array(b).fill('💎').join(' '),a+b,[a+b-1,a+b,a+b+1]))),
 extra(11,'Magiczny ogród kwiatów','Dopasuj kolory','lulu',[
  ['różowy','niebieski','żółty'],['niebieski','zielony','czerwony'],['żółty','różowy','zielony'],['fioletowy','różowy','niebieski'],['czerwony','żółty','zielony']
 ].map((opts)=>color('Dopasuj kolor kwiatu.','color:'+opts[0],opts,opts[0]))),
 extra(12,'Jak się czujesz?','Rozpoznawanie emocji','lulu',[
 Q('Jak czuje się ta buzia?','😊',['Radość','Smutek','Złość'],0),Q('Jak czuje się ta buzia?','😢',['Zdziwienie','Smutek','Radość'],1),Q('Jak czuje się ta buzia?','😮',['Radość','Złość','Zdziwienie'],2),Q('Jak czuje się ta buzia?','😠',['Złość','Radość','Senność'],0),Q('Jak czuje się ta buzia?','😴',['Zdziwienie','Senność','Smutek'],1)
 ]),
 extra(13,'Wyhoduj kwiat','Rośliny i przyroda','lulu',[
 Q('Co sadzimy w ziemi, żeby wyrósł kwiat?','🌱',['💎 Kamień','🌰 Nasionko','🧸 Zabawka'],1),Q('Czego potrzebuje roślina do picia?','🪴',['💧 Wody','🎈 Balona','🍪 Ciastka'],0),Q('Co daje roślinie światło?','🌿',['🌙 Księżyc','🧸 Miś','☀️ Słońce'],2),Q('Który obrazek to kwiat?','🌱',['🍌 Banan','🌷 Tulipan','🐟 Ryba'],1),Q('Co zrobić, gdy ogród jest suchy?','🌼',['💧 Podlać','🗑️ Zaśmiecić','🧱 Przykryć'],0)
 ]),
 extra(14,'Alfabet z Momo','Litery A–Z','momo',Array.from(alphabet).map((letter,i)=>Q('Wskaż literę '+letter+'.','🔤',[alphabet[(i+25)%26],letter,alphabet[(i+1)%26]],1))),
 extra(15,'Zgadnij zwierzę','Nazwy zwierząt','momo',[
 Q('Jakie to zwierzę?','🐘',['Słoń','Kot','Pies'],0),Q('Jakie to zwierzę?','🦁',['Zebra','Lew','Małpa'],1),Q('Jakie to zwierzę?','🐸',['Żaba','Niedźwiedź','Królik'],0),Q('Jakie to zwierzę?','🐰',['Ptak','Słoń','Królik'],2),Q('Jakie to zwierzę?','🦒',['Żyrafa','Lew','Zebra'],0)
 ]),
 extra(16,'Posłuchaj i dopasuj','Rozumienie angielskich słów','momo',[
 ['apple',['🍎 Jabłko','🍌 Banan','🍇 Winogrona'],0],['dog',['🐱 Kot','🐶 Pies','🐰 Królik'],1],['sun',['🌙 Księżyc','⭐ Gwiazda','☀️ Słońce'],2],['flower',['🌷 Kwiat','🌳 Drzewo','🍄 Grzyb'],0],['fish',['🐢 Żółw','🐟 Ryba','🐙 Ośmiornica'],1]
 ].map(([word,opts,a])=>({...Q('Posłuchaj angielskiego słowa i wybierz obrazek.','',opts,a),kind:'listen',word}))),
 extra(17,'Rytm kolorów Momo','Pamięć sekwencji','momo',[
 ['🔴 🔵','🔴 🔵 🔴',['🔵','🔴','🟢'],0],['⭐ 🌙','⭐ 🌙 ⭐',['⭐','🌙','☀️'],1],['🟡 🟡 🟣','🟡 🟡 🟣 🟡 🟡',['🟣','🔵','🟡'],0],['🍎 🍌','🍎 🍌 🍎',['🍎','🍇','🍌'],2],['🔷 🔶','🔷 🔶 🔷',['🔶','🔴','🔷'],0]
 ].map(([,v,opts,a])=>Q('Uzupełnij rytm obrazków.',v+' ?',opts,a))),
 extra(19,'Duża czy mała?','Porównywanie rozmiarów','bubble',[
 size('Wskaż największy bąbelek.',[34,76,52],76),size('Wskaż najmniejszy bąbelek.',[80,42,60],42),size('Wskaż największy bąbelek.',[70,42,90],90),size('Wskaż najmniejszy bąbelek.',[32,65,80],32),size('Wskaż największy bąbelek.',[45,90,65],90)
 ]),
 extra(20,'Znajdź różnicę','Spostrzegawczość','bubble',[
 Q('Który obrazek nie pasuje?','🐟 🐟 🐙',['🐟','🐙','🦀'],1),Q('Który obrazek nie pasuje?','🦀 🐬 🦀',['🐬','🦀','🐢'],0),Q('Który obrazek nie pasuje?','⭐ ⭐ 🌙',['☀️','⭐','🌙'],2),Q('Który obrazek nie pasuje?','🌈 🐚 🐚',['🐚','🌈','🐠'],1),Q('Który obrazek nie pasuje?','🐢 🐠 🐢',['🐠','🐢','🐙'],0)
 ]),
 extra(21,'Tonąć czy pływać?','Pierwsze odkrycia naukowe','bubble',[
 ['Suchy korek','🟤',1],['Stalowa moneta','🪙',0],['Nadmuchana piłka','🏐',1],['Zwykły pełny kamień','🪨',0],['Kawałek suchego styropianu','⬜',1]
 ].map(([name,emoji,a])=>Q('Co zrobi w wodzie: '+name+'?',emoji,['Zatonie','Będzie pływać','Nie wiem'],a))),
 extra(22,'Posprzątaj ocean','Troska o środowisko','bubble',[
 Q('Co może usunąć dorosły z morza?','🪸',['🐟 Ryba','🥤 Plastikowy kubek','🐢 Żółw'],1),Q('Co nie należy do oceanu?','🌊',['🛍️ Plastikowa torba','🐙 Ośmiornica','🐚 Muszla'],0),Q('Co jest śmieciem?','🐠',['🦀 Krab','🐬 Delfin','🧴 Plastikowa butelka'],2),Q('Co należy wyrzucić do kosza?','🌊',['🥫 Puszka','🐚 Muszla','🐠 Ryba'],0),Q('Jak pomóc oceanowi?','🐬',['Rzucać śmieci','Segregować odpady','Niszczyć rafę'],1)
 ])
];
const initialIds=[0,2,10,1,18,8,23,24,25,26];
const sharedSlugs=["count","words","shapes","bubble-pop","forest-stars","number-train","missing-number","crystal-match","patterns","treasure-math","colors","flower-garden","feelings","grow-flower","alphabet","guess-animal","listen-match","rhythm","ocean-animals","big-small","odd-one-out","sink-float","clean-ocean","missing-fruit","magic-doors","ocean-groups","animal-habitats","ocean-friends","magic-coconut","wild-cats","ocean-machines","jungle-orchestra","magic-weather"]
const sharedLevels=[0,0,0,0,0,1,1,1,1,2,0,0,0,1,1,0,1,2,0,0,1,2,1,2,1,1,2,0,0,1,1,0,0];
gamesPL.forEach((g,i)=>g.id=initialIds[i]);
gamesPL.push(...polishExtra);
gamesPL.push(...[{"id":27,"name":"Morscy przyjaciele Bubble’a","desc":"Poznaj pięć zwierząt morskich","friend":"bubble","color":"#dcecfe","slug":"ocean-friends","level":0,"episode":14,"rounds":[{"kind":"episode-choice","prompt":"Wskaż ośmiornicę.","visual":"","options":["Ośmiornica","Żółw morski","Konik morski"],"tiles":[0,1,3],"answer":0,"episode":14,"explanation":"Ośmiornica ma osiem ramion."},{"kind":"episode-choice","prompt":"Wskaż żółwia morskiego.","visual":"","options":["Żółw morski","Meduza","Wieloryb"],"tiles":[1,2,4],"answer":0,"episode":14,"explanation":"Żółwie morskie pływają za pomocą płetw."},{"kind":"episode-choice","prompt":"Wskaż meduzę.","visual":"","options":["Meduza","Konik morski","Ośmiornica"],"tiles":[2,3,0],"answer":0,"episode":14,"explanation":"Meduza ma miękkie ciało w kształcie dzwonu."},{"kind":"episode-choice","prompt":"Wskaż konika morskiego.","visual":"","options":["Konik morski","Wieloryb","Żółw morski"],"tiles":[3,4,1],"answer":0,"episode":14,"explanation":"Konik morski to ryba z zawiniętym ogonem."},{"kind":"episode-choice","prompt":"Wskaż wieloryba.","visual":"","options":["Wieloryb","Ośmiornica","Meduza"],"tiles":[4,0,2],"answer":0,"episode":14,"explanation":"Wieloryby oddychają powietrzem za pomocą płuc."}]},{"id":28,"name":"Magiczny kokos Momo","desc":"Rozmiar, położenie i ilość","friend":"momo","color":"#fff0bf","slug":"magic-coconut","level":0,"episode":15,"rounds":[{"kind":"episode-choice","prompt":"Wskaż mały kokos.","visual":"","options":["Mały","Duży","Wiele"],"tiles":[0,1,4],"answer":0,"episode":15,"explanation":"Mały oznacza niewielki rozmiar."},{"kind":"episode-choice","prompt":"Wskaż duży kokos.","visual":"","options":["Duży","Mały","Wiele"],"tiles":[1,0,4],"answer":0,"episode":15,"explanation":"Duży oznacza większy rozmiar."},{"kind":"episode-choice","prompt":"Który kokos jest wysoko?","visual":"","options":["W górze","Na dole","Wiele"],"tiles":[2,3,4],"answer":0,"episode":15,"explanation":"W górze oznacza nad tobą."},{"kind":"episode-choice","prompt":"Który kokos jest na dole?","visual":"","options":["Na dole","W górze","Wiele"],"tiles":[3,2,4],"answer":0,"episode":15,"explanation":"Na dole oznacza blisko ziemi."},{"kind":"episode-choice","prompt":"Na którym obrazku jest wiele kokosów?","visual":"","options":["Wiele","Mały","Duży"],"tiles":[4,0,1],"answer":0,"episode":15,"explanation":"Wiele oznacza dużą liczbę."}]},{"id":29,"name":"Dzikie koty Lulu","desc":"Poznaj pięć dzikich kotów","friend":"lulu","color":"#ffe0ed","slug":"wild-cats","level":1,"episode":17,"rounds":[{"kind":"episode-choice","prompt":"Wskaż kota w paski: tygrysa.","visual":"","options":["Tygrys","Lampart","Puma"],"tiles":[0,1,3],"answer":0,"episode":17,"explanation":"Tygrysy mają paski."},{"kind":"episode-choice","prompt":"Wskaż lamparta z ogrodu Lulu.","visual":"","options":["Lampart","Gepard","Lew"],"tiles":[1,2,4],"answer":0,"episode":17,"explanation":"Lamparty mają cętki ułożone w rozety."},{"kind":"episode-choice","prompt":"Który kot przebiegł obok Lulu?","visual":"","options":["Gepard","Puma","Tygrys"],"tiles":[2,3,0],"answer":0,"episode":17,"explanation":"Gepardy to najszybsze zwierzęta lądowe."},{"kind":"episode-choice","prompt":"Wskaż jednolicie płowego kota: pumę.","visual":"","options":["Puma","Lew","Lampart"],"tiles":[3,4,1],"answer":0,"episode":17,"explanation":"Dorosłe pumy zazwyczaj mają jednolity płowy kolor sierści."},{"kind":"episode-choice","prompt":"Wskaż lwa z grzywą.","visual":"","options":["Lew","Tygrys","Gepard"],"tiles":[4,0,2],"answer":0,"episode":17,"explanation":"Samce lwów często mają dużą grzywę."}]},{"id":30,"name":"Pojazdy oceaniczne Bubble’a","desc":"Poznaj pięć pojazdów wodnych","friend":"bubble","color":"#dcecfe","slug":"ocean-machines","level":1,"episode":18,"rounds":[{"kind":"episode-choice","prompt":"Który pojazd podróżuje pod wodą?","visual":"","options":["Łódź podwodna","Żaglówka","Skuter wodny"],"tiles":[0,1,3],"answer":0,"episode":18,"explanation":"Łódź podwodna może płynąć pod powierzchnią wody."},{"kind":"episode-choice","prompt":"Która łódź ma żagiel?","visual":"","options":["Żaglówka","Motorówka","Statek towarowy"],"tiles":[1,2,4],"answer":0,"episode":18,"explanation":"Żaglówka porusza się z pomocą wiatru."},{"kind":"episode-choice","prompt":"Wskaż czerwoną motorówkę.","visual":"","options":["Motorówka","Skuter wodny","Łódź podwodna"],"tiles":[2,3,0],"answer":0,"episode":18,"explanation":"Motorówka wykorzystuje silnik."},{"kind":"episode-choice","prompt":"Wskaż mały skuter wodny.","visual":"","options":["Skuter wodny","Statek towarowy","Żaglówka"],"tiles":[3,4,1],"answer":0,"episode":18,"explanation":"Skuter wodny to mały pojazd z silnikiem."},{"kind":"episode-choice","prompt":"Który statek przewozi kontenery?","visual":"","options":["Statek towarowy","Łódź podwodna","Motorówka"],"tiles":[4,0,2],"answer":0,"episode":18,"explanation":"Statki towarowe przewożą ładunki przez ocean."}]},{"id":31,"name":"Orkiestra Momo","desc":"Rozpoznaj pięć instrumentów","friend":"momo","color":"#fff0bf","slug":"jungle-orchestra","level":0,"episode":19,"rounds":[{"kind":"episode-choice","prompt":"Który instrument ma okrągłe bębny?","visual":"","options":["Bębny","Marakasy","Fortepian"],"tiles":[0,1,3],"answer":0,"episode":19,"explanation":"Bębny wydają dźwięk po uderzeniu w membranę."},{"kind":"episode-choice","prompt":"Którymi instrumentami potrząsamy?","visual":"","options":["Marakasy","Trąbka","Ksylofon"],"tiles":[1,2,4],"answer":0,"episode":19,"explanation":"Marakasy grzechoczą podczas potrząsania."},{"kind":"episode-choice","prompt":"W który instrument się dmucha?","visual":"","options":["Trąbka","Fortepian","Bębny"],"tiles":[2,3,0],"answer":0,"episode":19,"explanation":"Trąbka wydaje dźwięk dzięki drganiu ust przy ustniku."},{"kind":"episode-choice","prompt":"Który instrument ma czarne i białe klawisze?","visual":"","options":["Fortepian","Ksylofon","Marakasy"],"tiles":[3,4,1],"answer":0,"episode":19,"explanation":"Fortepian wydaje dźwięki po naciśnięciu klawiszy."},{"kind":"episode-choice","prompt":"Który instrument ma kolorowe płytki?","visual":"","options":["Ksylofon","Bębny","Trąbka"],"tiles":[4,0,2],"answer":0,"episode":19,"explanation":"Ksylofon wydaje dźwięki po uderzeniu w płytki."}]},{"id":32,"name":"Magiczna pogoda Tico","desc":"Rozpoznaj pięć rodzajów pogody","friend":"tico","color":"#d9f4df","slug":"magic-weather","level":0,"episode":20,"rounds":[{"kind":"episode-choice","prompt":"Wskaż słoneczne niebo.","visual":"","options":["Słonecznie","Deszczowo","Śnieżnie"],"tiles":[0,1,3],"answer":0,"episode":20,"explanation":"W słoneczną pogodę świeci słońce."},{"kind":"episode-choice","prompt":"Wskaż obrazek z padającym deszczem.","visual":"","options":["Deszczowo","Słonecznie","Śnieżnie"],"tiles":[1,0,3],"answer":0,"episode":20,"explanation":"Deszcz to krople wody spadające z chmur."},{"kind":"episode-choice","prompt":"Na którym obrazku wiatr unosi liście?","visual":"","options":["Wietrznie","Śnieżnie","Słonecznie"],"tiles":[2,3,0],"answer":0,"episode":20,"explanation":"Wiatr to poruszające się powietrze."},{"kind":"episode-choice","prompt":"Wskaż śnieżny krajobraz.","visual":"","options":["Śnieżnie","Burzowo","Deszczowo"],"tiles":[3,4,1],"answer":0,"episode":20,"explanation":"Śnieg spada w postaci kryształków lodu."},{"kind":"episode-choice","prompt":"Wskaż niebo z błyskawicą.","visual":"","options":["Burzowo","Słonecznie","Wietrznie"],"tiles":[4,0,2],"answer":0,"episode":20,"explanation":"Podczas burzy mogą występować błyskawice i grzmoty."}]}]);
gamesPL.forEach(g=>{g.slug=sharedSlugs[g.id];g.level=sharedLevels[g.id]});

export const booksPL=[
 {
  "name": "Kompas odwagi Tico",
  "friend": "tico",
  "cover": "story-compass.webp",
  "theme": "O odwadze i ciekawości",
  "teaser": "Co się stanie, gdy kompas wskaże miejsce, którego Tico się boi?",
  "meaning": "Odwaga to zauważanie swojego strachu, proszenie o pomoc i robienie jednego bezpiecznego kroku naraz.",
  "question": "Kiedy udało ci się spróbować czegoś, choć trochę się bałeś? Kto może pomóc ci poczuć się bezpiecznie?",
  "pages": [
   [
    "treehouse.webp",
    "Kompas z tajemnicą",
    "Pewnego ranka złoty kompas Tico zaczął świecić. Jego wskazówka zwróciła się w stronę lasu, gdzie między drzewami migotały małe światełka. Tico nigdy wcześniej nie wędrował tą ścieżką. Spakował przekąskę i opowiedział Momo o wyprawie. „Pójdziesz ze mną?” – zapytał. Momo kiwnął głową."
   ],
   [
    "forest.webp",
    "Zagubione światełko",
    "Na skraju lasu przyjaciele usłyszeli ciche pociąganie nosem. Pod grzybkiem siedział mały świetlik. „Nie mogę znaleźć mojej rodziny” – szepnął. Tico chciał pomóc, ale las wydawał mu się ogromny i nieznajomy. Poczuł niepokój w brzuszku. „Trochę się boję” – powiedział Momo."
   ],
   [
    "forest.webp",
    "Jeden krok naraz",
    "Momo wyciągnął do niego łapkę. „Możemy się zatrzymać, kiedy tylko będziemy tego potrzebować.” Tico spokojnie odetchnął. Przyjaciele wypatrywali znajomych znaków na ścieżce i nasłuchiwali delikatnego brzęczenia świetlików. Kompas lekko świecił, ale to uważne oczy i współpraca pomogły im wybrać bezpieczną drogę."
   ],
   [
    "forest.webp",
    "Brakujący blask",
    "Wkrótce dotarli na polanę. Mały świetlik zawołał swoją rodzinę, ale wśród drzew panowała cisza. Tico wpadł na pomysł. Uniósł kompas, żeby jego złote światło było dobrze widoczne, a Momo cicho wyklaskał rytm. Zza liści zamigotało jedno światełko. Potem drugie. A potem aż dziesięć!"
   ],
   [
    "forest.webp",
    "Rodzina jak gwiazdy",
    "Świetlik pofrunął w stronę światełek. Cała jego rodzina otoczyła go, migocząc jak małe niebo. „Dziękuję, że mi pomogliście” – powiedział. Tico poczuł spokój w brzuszku. Nie musiał być najodważniejszym odkrywcą na wyspie. Wystarczyli mu przyjaciel, odrobina cierpliwości i jeden mały krok."
   ],
   [
    "island-hero-bg.webp",
    "Odwaga w środku",
    "Po powrocie do domku na drzewie Tico położył kompas obok okna. Wyspa lśniła pod tęczą. „Pokazał mi drogę” – powiedział do Momo – „ale to ty pomogłeś mi odnaleźć odwagę w sobie.” Jutro Tico znów może poczuć strach. I to nic złego. Razem zrobią kolejny mały krok."
   ]
  ]
 },
 {
  "name": "Wielki banan Momo",
  "friend": "momo",
  "cover": "jungle.webp",
  "theme": "O dzieleniu się i przyjaźni",
  "teaser": "Momo znajduje największego banana na świecie. Czy wystarczy dla czworga przyjaciół?",
  "meaning": "Dzielenie się to wybór, dzięki któremu coś dobrego może stać się pięknym wspomnieniem dla wszystkich.",
  "question": "Czym możesz się dziś z kimś podzielić? Jak się czujesz, gdy ktoś dzieli się z tobą?",
  "pages": [
   [
    "jungle.webp",
    "Największy banan",
    "Momo podskakiwał w dżungli, gdy spomiędzy liści wyjrzało coś złotego. To był największy banan, jaki kiedykolwiek widział! „Śniadanie godne króla!” – zawołał ze śmiechem. Wyobraził sobie, że zje go całego sam. W brzuchu mu zaburczało, więc dumnie przytulił swój skarb."
   ],
   [
    "jungle.webp",
    "Bardzo ciężki skarb",
    "Banan okazał się znacznie cięższy, niż Momo się spodziewał. Próbował go podnieść, a potem przesunąć po trawie. Ledwie drgnął! Zjawił się Tico i zaproponował pomoc. Momo prawie odmówił. Obawiał się, że będzie musiał podzielić się skarbem. Zauważył jednak życzliwy uśmiech Tico."
   ],
   [
    "treehouse.webp",
    "Lepszy pomysł",
    "„Przynieśmy go na nasz stół piknikowy” – zaproponował Tico. Razem potoczyli banana po ścieżce. Lulu rozkładała kwiaty na piknik, a Bubble przyniósł błyszczące muszelki do ozdobienia stołu. Momo spojrzał na przyjaciół, a potem na banana. Wpadł na nowy pomysł."
   ],
   [
    "treehouse.webp",
    "Cztery wesołe talerze",
    "Momo poprosił dorosłego o pomoc w podzieleniu banana na cztery równe porcje. „Jedna dla Tico, jedna dla Lulu, jedna dla Bubble’a i jedna dla mnie!” – policzył. Wystarczyło dla wszystkich. Lulu przyniosła jagody, Tico jabłka, a mały piknik zamienił się w kolorową ucztę."
   ],
   [
    "island-hero-bg.webp",
    "Niespodzianka, która urosła",
    "Śmiali się z bananowych żartów Momo i układali zabawne buźki z owoców na talerzach. Momo spróbował swojego kawałka. Wydał mu się jeszcze słodszy niż wtedy, gdy marzył o zjedzeniu całego banana w samotności. Przyjaciele zrobili miejsce dla siebie nawzajem i stworzyli piękne wspomnienie."
   ],
   [
    "jungle.webp",
    "Skarb, którym warto się dzielić",
    "W drodze do domu Momo znalazł mały pusty koszyk na banany. Postanowił napełnić go owocami na jutrzejszy piknik. „Nadal uwielbiam banany” – uśmiechnął się – „ale jeszcze bardziej lubię nasz wspólny czas.” Nie musiał oddawać wszystkiego, żeby być życzliwym. Wystarczyło podzielić się odrobiną, by ktoś się uśmiechnął."
   ]
  ]
 },
 {
  "name": "Lulu i śpiący kwiatek",
  "friend": "lulu",
  "cover": "garden.webp",
  "theme": "O cierpliwości i trosce",
  "teaser": "Lulu chce, żeby kwiatek zakwitł już dziś. Czy nauczy się cierpliwie czekać?",
  "meaning": "Dobre rzeczy rozwijają się w swoim tempie. Troska polega na zauważaniu potrzeb, a nie na pośpiechu.",
  "question": "Czego się uczysz, co wymaga czasu? Jaki mały krok możesz dziś zrobić?",
  "pages": [
   [
    "garden.webp",
    "Ziarenko pełne możliwości",
    "Lulu znalazła malutkie ziarenko ukryte w złotym liściu. „Będziesz najpiękniejszym kwiatkiem na wyspie!” – wyszeptała. Posadziła je w doniczce z miękką ziemią i delikatnie podlała. Przed śniadaniem zajrzała do doniczki. Nic! Po śniadaniu sprawdziła ponownie. Wciąż nic."
   ],
   [
    "garden.webp",
    "Dlaczego nie rośnie?",
    "Lulu chciała tego popołudnia pokazać przyjaciołom różowy kwiat. Zaśpiewała doniczce i ułożyła wokół niej kolorowe kamyki. Nie pojawił się ani jeden płatek. „Może nie umiem hodować kwiatów” – westchnęła. Tico usiadł obok. „Niektóre rzeczy potrzebują więcej czasu, niż myślimy” – powiedział łagodnie."
   ],
   [
    "garden.webp",
    "Nauka uważności",
    "Życzliwy ogrodnik pokazał Lulu, jak sprawdzać ziemię i obserwować, ile słońca dociera do rośliny. Lulu dowiedziała się, że ziarenko potrzebuje odpowiedniej troski, a nie coraz większej ilości wody. Zrobiła mały kalendarz obrazkowy. Każdego ranka rysowała słoneczko i zaglądała do doniczki."
   ],
   [
    "garden.webp",
    "Najmniejsze zielone powitanie",
    "Pewnego ranka coś maleńkiego i zielonego wyjrzało z ziemi. Lulu szeroko otworzyła oczy. „Witaj, mały listku!” – szepnęła. To jeszcze nie był kwiat, ale był to początek. Pokazała listek Momo i Bubble’owi, którzy radośnie mu kibicowali. Lulu zrozumiała, że małe postępy również warto świętować."
   ],
   [
    "garden.webp",
    "Wietrzny dzień",
    "Pewnego wietrznego popołudnia mała łodyżka się pochyliła. Lulu zmartwiła się, że cała jej troska poszła na marne. Z pomocą ogrodnika osłoniła doniczkę i dała roślinie czas na odpoczynek. Następnego ranka łodyżka znów stała prosto. Lulu była dumna, że pomogła bez pośpiechu."
   ],
   [
    "flower.webp",
    "Własne tempo kwiatka",
    "W końcu, pewnego ciepłego ranka, pączek rozchylił się w piękny różowy kwiat. Lulu nie wołała, by rósł szybciej. Uśmiechnęła się i podziękowała za niespodziankę. „Urosłeś, kiedy byłeś gotowy” – powiedziała. Postanowiła być równie łagodna dla siebie, kiedy będzie uczyć się czegoś nowego."
   ]
  ]
 },
 {
  "name": "Morscy przyjaciele Bubble’a",
  "friend": "bubble",
  "cover": "lagoon.webp",
  "theme": "O życzliwości i przyrodzie",
  "teaser": "Kiedy rafa traci blask, Bubble odkrywa, jak wiele znaczą małe gesty troski.",
  "meaning": "Życzliwość to troska o inne stworzenia i ich dom oraz proszenie o pomoc, gdy coś jest niebezpieczne.",
  "question": "W jaki bezpieczny sposób możesz razem z dorosłym zadbać o otaczający cię świat?",
  "pages": [
   [
    "lagoon.webp",
    "Kolorowe sąsiedztwo",
    "Bubble uwielbiał co rano witać rybki. Mały krab machał z ulubionej koralowej skałki, a ławica niebieskich ryb wirowała jak wstążki. „Dzień dobry, oceanie!” – zaśpiewał Bubble. Dziś krab wyglądał na zmartwionego. Coś zasłaniało miejsce, w którym lubił tańczyć."
   ],
   [
    "lagoon.webp",
    "Coś, co tu nie pasuje",
    "Plastikowa butelka dopłynęła w pobliże rafy. Bubble zauważył, że krab nie może dotrzeć do swojego ulubionego miejsca. „To nie jest jedzenie ani dom” – powiedział. Trzymał się w bezpiecznej odległości od śmieci i dostrzegł kilka kolejnych kawałków płynących ku plaży. Chciał pomóc sąsiadom."
   ],
   [
    "lagoon.webp",
    "Prośba o pomoc",
    "Bubble opowiedział dorosłemu opiekunowi rafy, co zauważył. „Dziękuję, że to dostrzegłeś” – powiedział opiekun. Wiedział, jak usunąć śmieci, nie uszkadzając koralowców i nie krzywdząc zwierząt. Bubble został przy rybkach, a opiekun bezpiecznie usunął butelkę. Krab ostrożnie wyjrzał."
   ],
   [
    "island-hero-bg.webp",
    "Mała drużyna",
    "Na plaży Bubble spotkał Tico, Lulu i Momo. Razem z dorosłym wymyślili plan, by śmieci nie trafiały do morza. Wrzucili opakowania po pikniku do kosza i przypominali sobie, by zostawiać muszelki tam, gdzie żyją morskie stworzenia. Każdy mały wybór miał znaczenie."
   ],
   [
    "lagoon.webp",
    "Taniec kraba",
    "Następnego ranka mały krab znów siedział na ulubionej skałce. Poruszał szczypcami, a potem zakręcił się w radosnym tańcu. Bubble zaśmiał się z zachwytu. Rafa była kolorowa, a małe rybki miały miejsce do pływania. „Wasz dom też jest wyjątkowy” – powiedział do morskich przyjaciół."
   ],
   [
    "lagoon.webp",
    "Obietnica dla oceanu",
    "Bubble patrzył, jak promienie słońca tańczą na wodzie, i złożył małą obietnicę: zauważać, troszczyć się i prosić o pomoc. Nie mógł sam rozwiązać wszystkich problemów i nie musiał tego robić. Przyjaciele mogli każdego dnia czynić wyspę odrobinę bardziej przyjazną. Ocean zamigotał, a Bubble pomachał krabowi na dobranoc."
   ]
  ]
 }
];
export const episodePL={
 1:['Tęczowy kompas','Tico odkrywa magiczny kompas.','Przygoda'],
 2:['Bananowy taniec','Tico i Momo tańczą razem.','Muzyka i ruch'],
 5:['Wielkie kichnięcie Bubble’a','Małe kichnięcie, wielka morska niespodzianka!','Humor'],
 6:['Bananowa kolejka górska','Momo wyrusza w nieoczekiwaną podróż.','Przygoda'],
 7:['Tęczowy most','Tico odkrywa tajemniczą ścieżkę.','Przygoda'],
 8:['Kształty z Lulu','Odkrywaj kształty razem z Lulu.','Nauka'],
 9:['Świąteczny prezent, który uciekł','Bubble goni prezent z nieoczekiwanym właścicielem.','Humor'],
 10:['Wielkie wyścigi Magicznej Wyspy','Czworo przyjaciół ściga się kolorowymi samochodami po magicznym torze.','Przygoda'],
 11:['Alfabet z Momo','Momo gra na bananowożółtej gitarze i śpiewa litery alfabetu.','Nauka'],
 12:['Który owoc zniknął?','Zapamiętaj owoce razem z Tico i zgadnij, który zniknął.','Nauka'],
 13:['Magiczne drzwi Lulu','Pomóż Lulu wybrać właściwy kształt, zanim dogoni ją skacząca galaretkowa kula.','Nauka'],
 14:["Morscy przyjaciele Bubble’a","Poznaj pięć zwierząt morskich: ośmiornica, żółw morski, meduza, konik morski, wieloryb.","Nauka"],
 15:["Magiczny kokos Momo","Rozmiar, położenie i ilość: mały, duży, w górze, na dole, wiele.","Nauka"],
 16:["Wesołych Świąt z Tico","Świąteczny taniec Tico i świecąca gwiazdka.","Muzyka i ruch"],
 17:["Dzikie koty Lulu","Poznaj pięć dzikich kotów: tygrys, lampart, gepard, puma, lew.","Nauka"],
 18:["Pojazdy oceaniczne Bubble’a","Poznaj pięć pojazdów wodnych: łódź podwodna, żaglówka, motorówka, skuter wodny, statek towarowy.","Nauka"],
 19:["Orkiestra Momo","Rozpoznaj pięć instrumentów: bębny, marakasy, trąbka, fortepian, ksylofon.","Nauka"],
 20:["Magiczna pogoda Tico","Rozpoznaj pięć rodzajów pogody: słonecznie, deszczowo, wietrznie, śnieżnie, burzowo.","Nauka"]
};
