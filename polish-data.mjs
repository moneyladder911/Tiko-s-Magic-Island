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
 13:['Magiczne drzwi Lulu','Pomóż Lulu wybrać właściwy kształt, zanim dogoni ją skacząca galaretkowa kula.','Nauka']
};
