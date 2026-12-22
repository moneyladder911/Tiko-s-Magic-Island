const Q=(prompt,visual,options,answer)=>({prompt,visual,options,answer});
export const gamesPL=[
 {name:'Policz z Tico',desc:'Liczby od 1 do 5',friend:'tico',color:'#d9f4df',rounds:[Q('Ile widzisz gwiazdek?','⭐ ⭐ ⭐',['2','3','4'],1),Q('Ile jest jabłek?','🍎 🍎',['3','1','2'],2),Q('Ile widzisz muszelek?','🐚 🐚 🐚 🐚',['4','5','2'],0),Q('Ile jest kwiatów?','🌸',['3','1','2'],1),Q('Ile jest bananów?','🍌 🍌 🍌 🍌 🍌',['4','3','5'],2)]},
 {name:'Kształty z Lulu',desc:'Koło, kwadrat, trójkąt i inne kształty',friend:'lulu',color:'#ffe0ed',rounds:[Q('Znajdź koło.','',['shape:square','shape:circle','shape:triangle'],1),Q('Który kształt ma trzy boki?','',['shape:circle','shape:square','shape:triangle'],2),Q('Znajdź kwadrat.','',['shape:square','shape:triangle','shape:circle'],0),Q('Pokaż serce.','',['shape:star','shape:heart','shape:circle'],1),Q('Znajdź gwiazdę.','',['shape:heart','shape:triangle','shape:star'],2)]},
 {name:'Kolory w ogrodzie',desc:'Rozpoznawanie barw',friend:'lulu',color:'#ffe0ed',rounds:[Q('Wskaż kolor niebieski.','',['color:żółty','color:zielony','color:niebieski'],2),Q('Wskaż kolor czerwony.','',['color:czerwony','color:niebieski','color:różowy'],0),Q('Jaki kolor ma banan?','🍌',['color:niebieski','color:żółty','color:czerwony'],1),Q('Wskaż kolor zielony.','',['color:różowy','color:zielony','color:żółty'],1),Q('Jaki kolor ma ten kwiat?','🌸',['color:żółty','color:niebieski','color:różowy'],2)]},
 {name:'Angielski z Momo',desc:'Pierwsze słówka po angielsku',friend:'momo',color:'#fff0bf',rounds:[Q('Jak po angielsku nazywa się jabłko?','🍎',['Apple','Water','Cat'],0),Q('Jak po angielsku nazywa się kot?','🐱',['Dog','Bird','Cat'],2),Q('Jak powiesz „pies” po angielsku?','🐶',['Fish','Dog','Apple'],1),Q('Jak po angielsku nazywa się woda?','💧',['Water','Flower','Sun'],0),Q('Jak po angielsku nazywa się słońce?','☀️',['Moon','Water','Sun'],2)]},
 {name:'Co żyje w oceanie?',desc:'Zwierzęta, morze i przyroda',friend:'bubble',color:'#dcecfe',rounds:[Q('Znajdź kraba.','',['🦀 Krab','🦋 Motyl','🐱 Kot'],0),Q('Które zwierzę ma osiem ramion?','',['🐠 Ryba','🐙 Ośmiornica','🦀 Krab'],1),Q('Co należy usunąć z rafy z pomocą dorosłych?','🪸',['🐚 Muszla','🐠 Ryba','🧴 Plastikowa butelka'],2),Q('Znajdź żółwia morskiego.','',['🐦 Ptak','🐢 Żółw','🐶 Pies'],1),Q('Gdzie mieszka Bubble?','',['🌳 W lesie','🏠 W domku','🌊 W oceanie'],2)]},
 {name:'Magiczna kolejność',desc:'Wzory i logiczne myślenie',friend:'tico',color:'#d9f4df',rounds:[Q('Co powinno być następne?','🔴 🔵 🔴 🔵 ❓',['color:czerwony','color:zielony','color:niebieski'],0),Q('Uzupełnij brakującą liczbę.','1   2   ?   4',['2','3','5'],1),Q('Co powinno być następne?','🍌 🍎 🍌 🍎 ❓',['🍎','🍇','🍌'],2),Q('Co powinno być następne?','⭐ ⭐ 🌙 ⭐ ⭐ ❓',['🌙','⭐','☀️'],0),Q('Która liczba jest większa?','',['2','5','1'],1)]}
];
export const booksPL=[
 {name:'Kompas odwagi Tico',friend:'tico',cover:'magic-island.webp',theme:'O odwadze i ciekawości',pages:[
 ['treehouse.webp','Świecący kompas','Pewnego ranka magiczny kompas Tico rozbłysnął. „Dokąd mnie dziś zaprowadzi?” – zastanawiał się. Wziął głęboki oddech i wyszedł ze swojego domku na drzewie.'],
 ['forest.webp','Odrobina odwagi','W lesie ścieżka wyglądała obco. Tico poczuł lekkie zaniepokojenie. Zatrzymał się, uważnie rozejrzał i ruszył za świecącymi gwiazdami.'],
 ['island-hero-bg.webp','Wspaniałe odkrycie','Na końcu ścieżki nad wyspą lśniła tęcza. Tico się uśmiechnął. Odwaga nie oznacza, że nigdy się nie boimy. Oznacza, że potrafimy zrobić kolejny mały krok.']]},
 {name:'Wielki banan Momo',friend:'momo',cover:'jungle.webp',theme:'O dzieleniu się i przyjaźni',pages:[
 ['jungle.webp','Złota niespodzianka','Momo zauważył pięknego złotego banana. „Co za wspaniałe śniadanie!” – roześmiał się. Banan był tak duży, że wystarczyłby na cały piknik.'],
 ['treehouse.webp','Pomysł na piknik','Momo pomyślał o przyjaciołach. Tico, Lulu i Bubble na pewno ucieszą się z przysmaku. Zebrał owoce i zaprosił wszystkich do domku na drzewie.'],
 ['island-hero-bg.webp','Piknik we czwórkę','Przyjaciele dzielili się owocami, opowiadali historie i śmiali się razem. Momo odkrył, że niespodzianka staje się jeszcze lepsza, gdy możemy się nią podzielić.']]},
 {name:'Lulu i śpiący kwiatek',friend:'lulu',cover:'garden.webp',theme:'O cierpliwości i trosce',pages:[
 ['garden.webp','Małe ziarenko','Lulu zasadziła małe ziarenko w swoim kolorowym ogrodzie. Delikatnie je podlała. „Dzień dobry, ziarenko” – szepnęła.'],
 ['garden.webp','Czekając na magię','Każdego dnia Lulu dbała, aby ziarenko miało wodę i światło słoneczne. Chciała, żeby od razu zakwitło, ale wzrost wymaga czasu. Cierpliwie o nie dbała.'],
 ['flower.webp','Najpiękniejsza niespodzianka','Pewnego słonecznego poranka kolorowy kwiat rozchylił płatki. Lulu klasnęła łapkami. „Małe rzeczy rosną, gdy dajemy im miłość i czas!” – powiedziała.']]},
 {name:'Morscy przyjaciele Bubble’a',friend:'bubble',cover:'lagoon.webp',theme:'O życzliwości i przyrodzie',pages:[
 ['lagoon.webp','Pod falami','Bubble pływał w lśniącej lagunie. Pomachał płetwą małym rybkom i obserwował kraba tańczącego wśród skał.'],
 ['lagoon.webp','Coś nie pasuje','Między koralowce wpłynęła plastikowa butelka. Bubble poprosił przyjaciół o pomoc. Bezpiecznie usunęli ją z rafy, z dala od zwierząt.'],
 ['pearl.webp','Piękniejsza laguna','Laguna znów była czysta. Bubble zachichotał, gdy obok przepływały kolorowe rybki. „Każdy mały dobry uczynek sprawia, że nasz dom jest piękniejszy!” – zawołał.']]}
];
export const episodePL={
 1:['Tęczowy kompas','Tico odkrywa magiczny kompas.','Przygoda'],
 2:['Bananowy taniec','Tico i Momo tańczą razem.','Muzyka i ruch'],
 5:['Wielkie kichnięcie Bubble’a','Małe kichnięcie, wielka morska niespodzianka!','Humor'],
 6:['Bananowa kolejka górska','Momo wyrusza w nieoczekiwaną podróż.','Przygoda'],
 7:['Tęczowy most','Tico odkrywa tajemniczą ścieżkę.','Przygoda'],
 8:['Kształty z Lulu','Odkrywaj kształty razem z Lulu.','Nauka'],
 9:['Świąteczny prezent, który uciekł','Bubble goni prezent z nieoczekiwanym właścicielem.','Humor']
};
