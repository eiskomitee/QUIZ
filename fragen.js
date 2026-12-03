/* =====================================================================
   COUCHQUIZ – Fragenkatalog
   ---------------------------------------------------------------------
   Neue Fragen einfach unten in der passenden Kategorie ergänzen.
   Format (eine Zeile pro Frage):

   mc(kategorie, schwierigkeit, 'Frage', ['RICHTIG', 'falsch', 'falsch', 'falsch']);
   tf(kategorie, schwierigkeit, 'Aussage', true/false);
   es(kategorie, schwierigkeit, 'Schätzfrage', zahl, 'Einheit');
   so(kategorie, schwierigkeit, 'Aufgabe', [['Erstes', Wert], ['Zweites', Wert], ['Drittes', Wert], ['Viertes', Wert]]);
   hj(kategorie, schwierigkeit, 'Frage', ['Hinweis 1', … 'Hinweis 5'], 'RICHTIG', ['falsch', 'falsch', 'falsch']);   (Hinweis-Jagd: vom schweren zum leichten Hinweis)
   ho(kategorie, schwierigkeit, ['Frage', 'umgedrehte Frage'], ['Antwort auf Frage 1', 'Wert'], ['Antwort auf Frage 2', 'Wert']);   (Mehr oder weniger)
   lg(kategorie, schwierigkeit, 'Thema', ['LÜGE', 'wahr', 'wahr', 'wahr']);   (3 Wahrheiten, 1 Lüge – die Lüge zuerst)
   br(kategorie, schwierigkeit, 'Frage', ['richtig', …], ['falsch', …]);   (Treffer-Brett, zusammen 10 Begriffe)
   zu(kategorie, schwierigkeit, 'Links → Rechts', [['links', 'rechts'], … 4 Paare]);   (Zuordnen)

   - Bei Multiple Choice steht die RICHTIGE Antwort IMMER an erster Stelle
     (das Spiel mischt die Reihenfolge selbst).
   - Schwierigkeit: 1 = leicht (100er-Feld), 2 = mittel (200), 3 = schwer (300)
   - Kategorien: allg, film, musik, wiss, gesch, essen, spiele (Brett & Karten), gaming (Video-
     spiele), tiere, reality, promis,
     geo, sport, tech, nostalgie, sprache
   - Spezialkategorien (nur Tafel, als Wunschkategorie): hdr, hp
   - Kommazahlen bei Schätzfragen mit Punkt schreiben: 3.8
   ===================================================================== */

window.KATEGORIEN = {
  allg:   'Allgemeinwissen',
  film:   'Filme & Serien',
  musik:  'Musik',
  wiss:   'Wissenschaft',
  gesch:  'Geschichte',
  essen:  'Essen & Kochen',
  spiele: 'Brett- & Kartenspiele',
  gaming: 'Gaming',
  tiere:  'Tiere & Natur',
  geo: 'Geografie',
  sport: 'Sport',
  tech: 'Technik & Internet',
  nostalgie: '2000er-Nostalgie',
  sprache: 'Sprache & Sprichwörter',
  reality: 'Reality-TV',
  promis: 'Promis',
  hdr: 'Der Herr der Ringe',
  hp: 'Harry Potter'
};

/* Spezialkategorien: tauchen NUR auf der Tafel auf – wenn jemand sie als Wunschkategorie wählt */
window.SPEZIAL = ['hdr', 'hp'];

window.FRAGEN = [];
(function () {
  var F = window.FRAGEN;
  function mc(k, d, q, a) { F.push({ k: k, d: d, t: 'mc', q: q, a: a }); }
  function tf(k, d, q, ok) { F.push({ k: k, d: d, t: 'tf', q: q, ok: ok }); }
  function so(k, d, q, items) { F.push({ k: k, d: d, t: 'sort', q: q, items: items }); }
  function es(k, d, q, v, u) { F.push({ k: k, d: d, t: 'est', q: q, v: v, u: u || '' }); }
  function hj(k, d, q, h, a, w) { F.push({ k: k, d: d, t: 'hint', q: q, h: h, a: a, w: w }); }
  function ho(k, d, q, a, b) { F.push({ k: k, d: d, t: 'ho', q: q, a: a, b: b }); }   /* q: ['Frage', 'umgedrehte Frage'] */
  function lg(k, d, q, a) { F.push({ k: k, d: d, t: 'lie', q: q, a: a }); }
  function br(k, d, q, r, w) { F.push({ k: k, d: d, t: 'br', q: q, r: r, w: w }); }
  function zu(k, d, q, p) { F.push({ k: k, d: d, t: 'match', q: q, p: p }); }

  /* ---------------- ALLGEMEINWISSEN ---------------- */
  mc('allg', 1, 'Wie viele Bundesländer hat Deutschland?', ['16', '14', '15', '18']);
  mc('allg', 1, 'Welche Farbe hat ein Smaragd?', ['Grün', 'Rot', 'Blau', 'Gelb']);
  mc('allg', 1, 'Wie viele Sekunden hat eine Stunde?', ['3.600', '360', '6.000', '1.200']);
  mc('allg', 1, 'In welcher Stadt steht das Brandenburger Tor?', ['Berlin', 'Potsdam', 'Hamburg', 'München']);
  mc('allg', 1, 'Wie heißt die Hauptstadt von Österreich?', ['Wien', 'Salzburg', 'Graz', 'Innsbruck']);
  mc('allg', 1, 'Wie viele Spieler einer Fußballmannschaft stehen gleichzeitig auf dem Platz?', ['11', '10', '12', '9']);
  mc('allg', 2, 'Welches ist das größte Organ des Menschen?', ['Die Haut', 'Die Leber', 'Die Lunge', 'Das Gehirn']);
  mc('allg', 2, 'Wie viele Tasten hat ein klassisches Klavier?', ['88', '76', '96', '64']);
  mc('allg', 2, 'Wie viele Zähne hat ein erwachsener Mensch mit Weisheitszähnen?', ['32', '28', '30', '36']);
  mc('allg', 2, 'Welche Währung hat die Schweiz?', ['Franken', 'Euro', 'Krone', 'Schilling']);
  mc('allg', 2, 'Wie heißt der höchste Berg Deutschlands?', ['Zugspitze', 'Watzmann', 'Feldberg', 'Brocken']);
  mc('allg', 3, 'In welchem Jahr wurde der Euro als Bargeld eingeführt?', ['2002', '1999', '2001', '2000']);
  mc('allg', 3, 'Welches ist das kleinste Land der Welt?', ['Vatikanstadt', 'Monaco', 'San Marino', 'Liechtenstein']);
  mc('allg', 3, 'Wie viele Sterne hat die Flagge der EU?', ['12', '15', '27', '10']);
  mc('allg', 3, 'Was misst ein Anemometer?', ['Windgeschwindigkeit', 'Luftdruck', 'Luftfeuchtigkeit', 'Erdbeben']);
  mc('allg', 3, 'Wie heißt die Hauptstadt von Australien?', ['Canberra', 'Sydney', 'Melbourne', 'Perth']);
  tf('allg', 1, 'Ein Marathon ist 42,195 Kilometer lang.', true);
  tf('allg', 1, 'Die Chinesische Mauer ist mit bloßem Auge vom Mond aus zu sehen.', false);
  tf('allg', 1, 'Der Mount Everest ist der höchste Berg der Erde über dem Meeresspiegel.', true);
  tf('allg', 2, 'Island ist Mitglied der Europäischen Union.', false);
  tf('allg', 3, 'Napoleon war für seine Zeit ungewöhnlich klein.', false);
  es('allg', 1, 'Was kostete das Deutschlandticket bei seinem Start im Mai 2023 pro Monat?', 49, '€');
  es('allg', 2, 'Wie hoch ist der Eiffelturm inklusive Antennen?', 330, 'Meter');
  es('allg', 2, 'Was kostet ein Standardbrief bei der Deutschen Post seit Januar 2025?', 95, 'Cent');
  es('allg', 3, 'Für wie viele Millionen US-Dollar wurde das Gemälde „Salvator Mundi“ 2017 versteigert?', 450, 'Mio. $');
  es('allg', 3, 'Wie viel hat der Bau der Hamburger Elbphilharmonie ungefähr gekostet?', 866, 'Mio. €');

  /* ---------------- FILME & SERIEN ---------------- */
  mc('film', 1, 'In welchem Film will ein Außerirdischer „nach Hause telefonieren“?', ['E.T.', 'Alien', 'Men in Black', 'Independence Day']);
  mc('film', 1, 'Welcher Schauspieler spielte Jack in „Titanic“?', ['Leonardo DiCaprio', 'Brad Pitt', 'Matt Damon', 'Johnny Depp']);
  mc('film', 1, 'In welcher Stadt spielt die Serie „Friends“?', ['New York', 'Los Angeles', 'Chicago', 'Boston']);
  mc('film', 1, 'Wie heißt der junge Löwe, der in „Der König der Löwen“ König wird?', ['Simba', 'Mufasa', 'Scar', 'Nala']);
  mc('film', 1, 'Wie heißt die gelbe Zeichentrickfamilie aus Springfield?', ['Die Simpsons', 'Die Griffins', 'Die Flintstones', 'Die Bundys']);
  mc('film', 1, 'Wer spielt Iron Man in den Marvel-Filmen?', ['Robert Downey Jr.', 'Chris Evans', 'Chris Hemsworth', 'Mark Ruffalo']);
  mc('film', 2, 'Wie heißt der Clownfisch-Vater, der in „Findet Nemo“ seinen Sohn sucht?', ['Marlin', 'Dorie', 'Gill', 'Bruce']);
  mc('film', 2, 'Welcher Film gewann 2020 als erster nicht-englischsprachiger Film den Oscar als bester Film?', ['Parasite', '1917', 'Joker', 'Roma']);
  mc('film', 2, 'Wer führte Regie bei „Jurassic Park“?', ['Steven Spielberg', 'James Cameron', 'George Lucas', 'Ridley Scott']);
  mc('film', 2, 'Wie heißt die Hauptfigur in „Breaking Bad“?', ['Walter White', 'Jesse Pinkman', 'Saul Goodman', 'Hank Schrader']);
  mc('film', 2, 'In welcher Serie spielt die Familie Stark eine Hauptrolle?', ['Game of Thrones', 'The Witcher', 'Vikings', 'House of Cards']);
  mc('film', 2, 'Wie heißt das Café in „Friends“?', ['Central Perk', 'Monk’s', 'Luke’s', 'The Max']);
  mc('film', 2, 'Welche Serie spielt in der fiktiven Kleinstadt Hawkins?', ['Stranger Things', 'Twin Peaks', 'Riverdale', 'Dark']);
  mc('film', 2, 'Wer führte Regie bei „Pulp Fiction“?', ['Quentin Tarantino', 'Martin Scorsese', 'David Fincher', 'Guy Ritchie']);
  mc('film', 3, 'Wie heißt das Raumschiff im Film „Alien“ von 1979?', ['Nostromo', 'Enterprise', 'Sulaco', 'Galactica']);
  mc('film', 3, 'In welchem Jahr kam der erste „Star Wars“-Film in die US-Kinos?', ['1977', '1980', '1975', '1983']);
  mc('film', 3, 'Wie heißt der Hund der Simpsons auf Deutsch?', ['Knecht Ruprecht', 'Snowball', 'Brian', 'Odie']);
  mc('film', 3, 'Welche deutsche Netflix-Serie spielt in der Kleinstadt Winden?', ['Dark', 'Babylon Berlin', 'How to Sell Drugs Online (Fast)', 'Biohackers']);
  tf('film', 1, 'Sylvester Stallone spielte „Rambo“.', true);
  tf('film', 1, 'Arnold Schwarzenegger stammt aus Deutschland.', false);
  tf('film', 1, 'Im Film „Titanic“ überlebt Jack am Ende.', false);
  tf('film', 2, '„Toy Story“ war der erste komplett computeranimierte Kinofilm.', true);
  tf('film', 2, '„Game of Thrones“ hat 10 Staffeln.', false);
  tf('film', 3, '„Der Pate“ basiert auf einem Roman.', true);
  es('film', 2, 'In welchem Jahr kam „Titanic“ in die Kinos?', 1997, '');
  es('film', 2, 'In welchem Jahr kam „Der König der Löwen“ (Zeichentrick) ins Kino?', 1994, '');
  es('film', 3, 'Wie viele Folgen hat die Serie „Friends“ insgesamt?', 236, 'Folgen');
  es('film', 3, 'Wie lang ist „Avatar“ (2009) in der Kinofassung?', 162, 'Minuten');

  /* ---------------- MUSIK ---------------- */
  mc('musik', 1, 'Welche Band sang „Bohemian Rhapsody“?', ['Queen', 'The Beatles', 'ABBA', 'Pink Floyd']);
  mc('musik', 1, 'Aus welchem Land kommt die Band ABBA?', ['Schweden', 'Norwegen', 'Dänemark', 'Finnland']);
  mc('musik', 1, 'Wie viele Saiten hat eine normale Gitarre?', ['6', '4', '5', '8']);
  mc('musik', 1, 'Wer wird „King of Pop“ genannt?', ['Michael Jackson', 'Elvis Presley', 'Prince', 'Justin Timberlake']);
  mc('musik', 1, 'Welches Instrument spielt man mit einem Bogen?', ['Geige', 'Trompete', 'Harfe', 'Schlagzeug']);
  mc('musik', 2, 'Aus welcher Stadt kamen die Beatles?', ['Liverpool', 'London', 'Manchester', 'Birmingham']);
  mc('musik', 2, 'Wie hieß der Sänger von Nirvana?', ['Kurt Cobain', 'Dave Grohl', 'Eddie Vedder', 'Chris Cornell']);
  mc('musik', 2, 'Welche Sängerin heißt mit bürgerlichem Namen Stefani Germanotta?', ['Lady Gaga', 'Katy Perry', 'Madonna', 'Pink']);
  mc('musik', 2, 'Wie viele Linien hat ein Notensystem?', ['5', '4', '6', '7']);
  mc('musik', 2, 'Welcher Komponist wurde in Bonn geboren?', ['Ludwig van Beethoven', 'Wolfgang Amadeus Mozart', 'Johann Sebastian Bach', 'Johannes Brahms']);
  mc('musik', 2, 'Welche Band singt „Du hast“?', ['Rammstein', 'Die Toten Hosen', 'Die Ärzte', 'Scooter']);
  mc('musik', 2, 'Wer sang „Purple Rain“?', ['Prince', 'Jimi Hendrix', 'Stevie Wonder', 'Lionel Richie']);
  mc('musik', 2, 'Wie heißt der Sänger der Toten Hosen?', ['Campino', 'Farin Urlaub', 'Bela B.', 'Till Lindemann']);
  mc('musik', 3, 'Wie viele Sinfonien hat Beethoven vollendet?', ['9', '7', '12', '5']);
  mc('musik', 3, 'Welche Band veröffentlichte „The Dark Side of the Moon“?', ['Pink Floyd', 'Led Zeppelin', 'The Who', 'Genesis']);
  mc('musik', 3, 'Wer komponierte „Die Zauberflöte“?', ['Mozart', 'Wagner', 'Verdi', 'Haydn']);
  mc('musik', 3, 'Welches Land gewann den Eurovision Song Contest 2024?', ['Schweiz', 'Kroatien', 'Schweden', 'Italien']);
  mc('musik', 3, 'In welchem Land entstand der Tango?', ['Argentinien', 'Spanien', 'Brasilien', 'Kuba']);
  tf('musik', 1, '„Atemlos durch die Nacht“ wird von Helene Fischer gesungen.', true);
  tf('musik', 1, '„Yesterday“ ist ein Lied der Rolling Stones.', false);
  tf('musik', 1, 'Die Band Scooter kommt aus Deutschland.', true);
  tf('musik', 2, 'Taylor Swift startete ihre Karriere als Country-Sängerin.', true);
  tf('musik', 3, 'Elvis Presley ist auf seinem Anwesen Graceland in Memphis begraben.', true);
  es('musik', 2, 'In welchem Jahr starb Michael Jackson?', 2009, '');
  es('musik', 2, 'In welchem Jahr gewann Lena mit „Satellite“ den ESC?', 2010, '');
  es('musik', 3, 'In welchem Jahr erschien Michael Jacksons Album „Thriller“?', 1982, '');
  es('musik', 3, 'Wie alt wurde Wolfgang Amadeus Mozart?', 35, 'Jahre');

  /* ---------------- WISSENSCHAFT ---------------- */
  mc('wiss', 1, 'Welcher Planet ist der Sonne am nächsten?', ['Merkur', 'Venus', 'Mars', 'Erde']);
  mc('wiss', 1, 'Wie lautet die chemische Formel von Wasser?', ['H₂O', 'CO₂', 'O₂', 'H₂O₂']);
  mc('wiss', 1, 'Bei wie viel Grad Celsius kocht Wasser auf Meereshöhe?', ['100', '90', '120', '80']);
  mc('wiss', 1, 'Welcher ist der größte Planet unseres Sonnensystems?', ['Jupiter', 'Saturn', 'Neptun', 'Erde']);
  mc('wiss', 1, 'Welches Gas nehmen Pflanzen für die Fotosynthese auf?', ['Kohlendioxid', 'Sauerstoff', 'Stickstoff', 'Helium']);
  mc('wiss', 2, 'Wie viele Knochen hat ein erwachsener Mensch?', ['206', '186', '226', '250']);
  mc('wiss', 2, 'Welches Element hat das chemische Symbol „Fe“?', ['Eisen', 'Blei', 'Zinn', 'Kupfer']);
  mc('wiss', 2, 'In welcher Einheit misst man elektrische Spannung?', ['Volt', 'Ampere', 'Watt', 'Ohm']);
  mc('wiss', 2, 'Welches Organ produziert Insulin?', ['Bauchspeicheldrüse', 'Leber', 'Niere', 'Milz']);
  mc('wiss', 2, 'Wie heißt der rote Blutfarbstoff?', ['Hämoglobin', 'Melanin', 'Chlorophyll', 'Keratin']);
  mc('wiss', 2, 'Wie schnell ist Licht ungefähr?', ['300.000 km/s', '30.000 km/s', '3.000 km/s', '3 Mio. km/s']);
  mc('wiss', 2, 'Welches Metall ist bei Raumtemperatur flüssig?', ['Quecksilber', 'Blei', 'Zinn', 'Aluminium']);
  mc('wiss', 2, 'Wer entdeckte das Penicillin?', ['Alexander Fleming', 'Louis Pasteur', 'Robert Koch', 'Marie Curie']);
  mc('wiss', 3, 'Welches Edelgas kommt in der Erdatmosphäre am häufigsten vor?', ['Argon', 'Neon', 'Helium', 'Krypton']);
  mc('wiss', 3, 'Wie viele Chromosomen hat ein Mensch normalerweise?', ['46', '23', '44', '48']);
  mc('wiss', 3, 'Wie heißt es, wenn ein Feststoff direkt gasförmig wird?', ['Sublimation', 'Kondensation', 'Destillation', 'Verdunstung']);
  mc('wiss', 3, 'Was misst man in der Einheit Pascal?', ['Druck', 'Energie', 'Frequenz', 'Kraft']);
  mc('wiss', 3, 'Welches Element hat die Ordnungszahl 1?', ['Wasserstoff', 'Helium', 'Sauerstoff', 'Lithium']);
  tf('wiss', 1, 'Der Mensch hat vier Lungenflügel.', false);
  tf('wiss', 2, 'Im Weltall kann sich Schall nicht ausbreiten.', true);
  tf('wiss', 2, 'Diamanten bestehen aus Kohlenstoff.', true);
  tf('wiss', 3, 'Ein Blitz ist heißer als die Oberfläche der Sonne.', true);
  tf('wiss', 3, 'Die Venus dreht sich andersherum um sich selbst als die meisten Planeten.', true);
  tf('wiss', 3, 'Ein Tag auf dem Mars dauert ungefähr so lange wie ein Tag auf der Erde.', true);
  es('wiss', 1, 'Wie viel Prozent der Erdoberfläche sind von Wasser bedeckt?', 71, '%');
  es('wiss', 2, 'Wie viele Minuten braucht das Sonnenlicht ungefähr bis zur Erde?', 8, 'Minuten');
  es('wiss', 2, 'Bei wie viel Grad Celsius liegt der absolute Nullpunkt?', -273, '°C');
  es('wiss', 3, 'Wie weit ist der Mond im Durchschnitt von der Erde entfernt?', 384400, 'km');

  /* ---------------- GESCHICHTE ---------------- */
  mc('gesch', 1, 'In welchem Jahr fiel die Berliner Mauer?', ['1989', '1990', '1987', '1991']);
  mc('gesch', 1, 'Wer betrat als erster Mensch den Mond?', ['Neil Armstrong', 'Buzz Aldrin', 'Juri Gagarin', 'John Glenn']);
  mc('gesch', 1, 'Welches Schiff sank 1912 nach einer Kollision mit einem Eisberg?', ['Titanic', 'Lusitania', 'Bismarck', 'Britannic']);
  mc('gesch', 1, 'In welchem Land stehen die Pyramiden von Gizeh?', ['Ägypten', 'Mexiko', 'Peru', 'Sudan']);
  mc('gesch', 1, 'Wer war der erste Bundeskanzler der Bundesrepublik?', ['Konrad Adenauer', 'Willy Brandt', 'Ludwig Erhard', 'Helmut Schmidt']);
  mc('gesch', 2, 'In welchem Jahr begann der Zweite Weltkrieg?', ['1939', '1914', '1941', '1933']);
  mc('gesch', 2, 'In welchem Jahr erreichte Kolumbus Amerika?', ['1492', '1498', '1512', '1453']);
  mc('gesch', 2, 'Welcher römische Machthaber wurde an den Iden des März ermordet?', ['Julius Caesar', 'Nero', 'Augustus', 'Caligula']);
  mc('gesch', 2, 'Wie hieß die österreichische Kaiserin „Sisi“ mit Vornamen?', ['Elisabeth', 'Maria Theresia', 'Sophie', 'Marie']);
  mc('gesch', 2, 'Wer erfand in Europa den Buchdruck mit beweglichen Lettern?', ['Johannes Gutenberg', 'Martin Luther', 'Albrecht Dürer', 'Leonardo da Vinci']);
  mc('gesch', 2, 'Welche Stadt war vor Berlin Regierungssitz der Bundesrepublik?', ['Bonn', 'Frankfurt', 'Köln', 'München']);
  mc('gesch', 2, 'Welches Reich gründete Dschingis Khan?', ['Das Mongolische Reich', 'Das Osmanische Reich', 'Das Perserreich', 'Das Kaiserreich China']);
  mc('gesch', 3, 'In welchem Jahr endete der Dreißigjährige Krieg?', ['1648', '1618', '1748', '1555']);
  mc('gesch', 3, 'Welcher Herrscher wurde im Jahr 800 zum Kaiser gekrönt?', ['Karl der Große', 'Otto der Große', 'Friedrich Barbarossa', 'Ludwig der Fromme']);
  mc('gesch', 3, 'In welchem Jahr veröffentlichte Martin Luther seine 95 Thesen?', ['1517', '1525', '1492', '1555']);
  tf('gesch', 1, 'Abraham Lincoln war der erste Präsident der USA.', false);
  tf('gesch', 1, 'Der Erste Weltkrieg begann 1914.', true);
  tf('gesch', 2, 'Wikinger trugen Helme mit Hörnern in der Schlacht.', false);
  tf('gesch', 2, 'Die Französische Revolution begann 1789.', true);
  tf('gesch', 3, 'Kleopatra lebte zeitlich näher an der Mondlandung als am Bau der Cheops-Pyramide.', true);
  tf('gesch', 3, 'Die DDR wurde 1949 gegründet.', true);
  es('gesch', 1, 'In welchem Jahr landeten die ersten Menschen auf dem Mond?', 1969, '');
  es('gesch', 2, 'In welchem Jahr wurde die Bundesrepublik Deutschland gegründet?', 1949, '');
  es('gesch', 3, 'In welchem Jahr v. Chr. wurde Rom der Sage nach gegründet?', 753, 'v. Chr.');
  es('gesch', 3, 'Wie viele Jahre dauerte der Hundertjährige Krieg tatsächlich?', 116, 'Jahre');

  /* ---------------- ESSEN & KOCHEN ---------------- */
  mc('essen', 1, 'Aus welchem Land stammt die Pizza?', ['Italien', 'Griechenland', 'Spanien', 'Frankreich']);
  mc('essen', 1, 'Was ist die Hauptzutat von Guacamole?', ['Avocado', 'Erbsen', 'Gurke', 'Limette']);
  mc('essen', 1, 'Woraus wird Tofu hergestellt?', ['Sojabohnen', 'Reis', 'Kichererbsen', 'Weizen']);
  mc('essen', 1, 'Woraus wird Ketchup hauptsächlich gemacht?', ['Tomaten', 'Paprika', 'Karotten', 'Rote Bete']);
  mc('essen', 1, 'Aus welchem Land kommt die Paella?', ['Spanien', 'Portugal', 'Mexiko', 'Italien']);
  mc('essen', 2, 'Welches ist das teuerste Gewürz der Welt?', ['Safran', 'Vanille', 'Kardamom', 'Zimt']);
  mc('essen', 2, 'Was bedeutet „al dente“?', ['Bissfest', 'Weich gekocht', 'Mit Butter', 'Ungesalzen']);
  mc('essen', 2, 'Welche Nuss ist die Basis von Marzipan?', ['Mandel', 'Haselnuss', 'Walnuss', 'Erdnuss']);
  mc('essen', 2, 'Aus welchem Fleisch besteht ein echtes Wiener Schnitzel?', ['Kalb', 'Schwein', 'Hähnchen', 'Pute']);
  mc('essen', 2, 'Aus welchem Land kommt die Nudelsuppe „Pho“?', ['Vietnam', 'Thailand', 'Japan', 'China']);
  mc('essen', 2, 'Aus welchem Getreide wird schottischer Single Malt Whisky gemacht?', ['Gerste', 'Weizen', 'Roggen', 'Mais']);
  mc('essen', 3, 'Was ist „Mirepoix“ in der Küche?', ['Gewürfeltes Röstgemüse', 'Eine Buttersoße', 'Ein Fischsud', 'Ein Mandeldessert']);
  mc('essen', 3, 'Welche Soße gehört zu Eggs Benedict?', ['Sauce Hollandaise', 'Béchamel', 'Aioli', 'Sauce Tartare']);
  mc('essen', 3, 'Aus welcher italienischen Region stammt der Parmigiano Reggiano?', ['Emilia-Romagna', 'Toskana', 'Sizilien', 'Apulien']);
  mc('essen', 3, 'Wie heißt die japanische Paste aus fermentierten Sojabohnen?', ['Miso', 'Wasabi', 'Mirin', 'Ponzu']);
  mc('essen', 3, 'Was macht ein Risotto cremig?', ['Die Stärke aus dem Reis', 'Sahne', 'Mehl', 'Eigelb']);
  tf('essen', 1, 'Basmati ist eine Reissorte.', true);
  tf('essen', 1, 'Mozzarella wird traditionell auch aus Büffelmilch gemacht.', true);
  tf('essen', 2, 'Erdnüsse sind botanisch gesehen Hülsenfrüchte.', true);
  tf('essen', 2, 'Richtig gelagerter Honig verdirbt praktisch nicht.', true);
  tf('essen', 2, 'Tomaten sind botanisch gesehen Gemüse.', false);
  tf('essen', 3, 'Weiße Schokolade enthält Kakaobutter.', true);
  es('essen', 1, 'Wie viel wiegt ein Hühnerei der Größe M ungefähr?', 58, 'Gramm');
  es('essen', 2, 'Wie viele Kilokalorien steckt in einem Gramm Fett?', 9, 'kcal');
  es('essen', 3, 'Wie viele Eier legt eine Legehenne ungefähr pro Jahr?', 300, 'Eier');
  es('essen', 3, 'Wie viele Liter Milch braucht man ungefähr für 1 kg Hartkäse?', 10, 'Liter');

  /* ---------------- SPIELE ---------------- */
  mc('gaming', 1, 'Wie heißt der berühmte Klempner aus den Nintendo-Spielen?', ['Mario', 'Luigi', 'Wario', 'Toad']);
  mc('spiele', 1, 'Wie viele Felder hat ein Schachbrett?', ['64', '81', '100', '49']);
  mc('gaming', 1, 'Welche Farbe hat Pac-Man?', ['Gelb', 'Rot', 'Grün', 'Blau']);
  mc('spiele', 1, 'Bei welchem Brettspiel kauft man Straßen und baut Häuser?', ['Monopoly', 'Risiko', 'Catan', 'Cluedo']);
  mc('gaming', 1, 'Wie heißt der blaue Igel von Sega?', ['Sonic', 'Knuckles', 'Tails', 'Shadow']);
  mc('spiele', 2, 'Welche Schachfigur zieht nur diagonal?', ['Läufer', 'Turm', 'Springer', 'Dame']);
  mc('spiele', 2, 'Wie viele Augen hat ein normaler Würfel insgesamt?', ['21', '18', '24', '36']);
  mc('gaming', 2, 'Welches Spiel stammt vom schwedischen Studio Mojang?', ['Minecraft', 'Fortnite', 'Roblox', 'Terraria']);
  mc('gaming', 2, 'Welches Pokémon hat die Nummer 25 im Pokédex?', ['Pikachu', 'Glumanda', 'Bisasam', 'Schiggy']);
  mc('gaming', 2, 'In welchem Land wurde „Tetris“ entwickelt?', ['Sowjetunion', 'Japan', 'USA', 'Finnland']);
  mc('spiele', 2, 'Wie viele Karten hat ein Skatblatt?', ['32', '52', '36', '40']);
  mc('gaming', 2, 'Wie heißt die Stadt in „GTA V“?', ['Los Santos', 'Liberty City', 'Vice City', 'San Fierro']);
  mc('gaming', 3, 'In welchem Jahr erschien der erste Game Boy?', ['1989', '1985', '1992', '1996']);
  mc('gaming', 3, 'Welches Studio entwickelte „The Witcher 3“?', ['CD Projekt Red', 'Bethesda', 'BioWare', 'Ubisoft']);
  mc('spiele', 3, 'Wie viele Spielsteine hat jeder Spieler beim Backgammon?', ['15', '12', '16', '10']);
  mc('gaming', 3, 'Welche Konsole brachte Sony 1994 in Japan heraus?', ['PlayStation', 'Dreamcast', 'Saturn', 'GameCube']);
  tf('spiele', 1, 'Bei UNO gibt es eine „+4“-Karte.', true);
  tf('spiele', 1, 'Die Schlossallee ist bei Monopoly die teuerste Straße.', true);
  tf('gaming', 2, 'Pac-Man wurde in Japan entwickelt.', true);
  tf('gaming', 2, 'Die Nintendo Switch kam 2017 auf den Markt.', true);
  tf('spiele', 2, 'Ein klassisches Sudoku hat 81 Kästchen.', true);
  tf('spiele', 3, 'Beim Schach steht die Dame zu Beginn auf einem Feld ihrer eigenen Farbe.', true);
  es('spiele', 2, 'Wie viele Felder hat ein Monopoly-Spielbrett?', 40, 'Felder');
  es('gaming', 2, 'Wie viele Pokémon gab es in der ersten Generation?', 151, 'Pokémon');
  es('gaming', 3, 'In welchem Jahr erschien „Super Mario Bros.“ für das NES?', 1985, '');
  es('spiele', 3, 'Wie viele Schnittpunkte hat ein großes Go-Brett (19 × 19)?', 361, 'Punkte');

  /* ---------------- TIERE ---------------- */
  mc('tiere', 1, 'Welches ist das größte Tier der Welt?', ['Blauwal', 'Afrikanischer Elefant', 'Pottwal', 'Walhai']);
  mc('tiere', 1, 'Wie viele Beine hat eine Spinne?', ['8', '6', '10', '12']);
  mc('tiere', 1, 'Welches Tier ist das Wappentier Deutschlands?', ['Adler', 'Löwe', 'Bär', 'Hirsch']);
  mc('tiere', 1, 'Was fressen Große Pandas hauptsächlich?', ['Bambus', 'Fisch', 'Beeren', 'Insekten']);
  mc('tiere', 1, 'Wie nennt man ein junges Pferd?', ['Fohlen', 'Kalb', 'Lamm', 'Ferkel']);
  mc('tiere', 1, 'Welches ist das schnellste Landtier?', ['Gepard', 'Löwe', 'Antilope', 'Windhund']);
  mc('tiere', 2, 'Wie viele Herzen hat ein Oktopus?', ['3', '1', '2', '8']);
  mc('tiere', 2, 'Welches dieser Säugetiere kann wirklich fliegen?', ['Fledermaus', 'Flughörnchen', 'Gleitbeutler', 'Riesengleiter']);
  mc('tiere', 2, 'Wie lange ist eine Elefantenkuh ungefähr trächtig?', ['22 Monate', '9 Monate', '12 Monate', '36 Monate']);
  mc('tiere', 2, 'Welche Farbe hat die Haut eines Eisbären?', ['Schwarz', 'Weiß', 'Rosa', 'Grau']);
  mc('tiere', 2, 'Welcher Vogel kann rückwärts fliegen?', ['Kolibri', 'Specht', 'Schwalbe', 'Eule']);
  mc('tiere', 2, 'Wie viele Magenabschnitte hat eine Kuh?', ['4', '2', '3', '6']);
  mc('tiere', 3, 'Welches ist das größte Nagetier der Welt?', ['Wasserschwein', 'Biber', 'Stachelschwein', 'Murmeltier']);
  mc('tiere', 3, 'Was ist ein Axolotl?', ['Ein Schwanzlurch', 'Ein Fisch', 'Eine Eidechse', 'Ein Krebs']);
  mc('tiere', 3, 'Welches dieser Tiere hat blaues Blut?', ['Krake', 'Hai', 'Frosch', 'Schildkröte']);
  mc('tiere', 3, 'Wie viele Zähne hat ein erwachsener Hund?', ['42', '32', '28', '46']);
  mc('tiere', 3, 'Wie heißt die Wissenschaft von den Vögeln?', ['Ornithologie', 'Entomologie', 'Herpetologie', 'Ichthyologie']);
  tf('tiere', 1, 'Ein Strauß kann nicht fliegen.', true);
  tf('tiere', 1, 'Pinguine leben am Nordpol.', false);
  tf('tiere', 1, 'Haie sind Säugetiere.', false);
  tf('tiere', 2, 'Delfine schlafen mit nur einer Gehirnhälfte.', true);
  tf('tiere', 2, 'Goldfische haben nur ein Gedächtnis von drei Sekunden.', false);
  tf('tiere', 2, 'Flamingos sind wegen ihrer Nahrung rosa.', true);
  tf('tiere', 3, 'Eine Honigbiene stirbt meist, nachdem sie einen Menschen gestochen hat.', true);
  es('tiere', 2, 'Wie schnell kann ein Gepard ungefähr sprinten?', 100, 'km/h');
  es('tiere', 2, 'Wie viele Beine hat ein Hummer?', 10, 'Beine');
  es('tiere', 3, 'Wie viel wiegt ein ausgewachsener Afrikanischer Elefantenbulle ungefähr?', 6000, 'kg');
  es('tiere', 3, 'Wie alt ist die älteste bekannte lebende Landschildkröte ungefähr?', 190, 'Jahre');

  /* ================= ERWEITERUNGSPAKET 1 ================= */
  /* Neue allgemeine Fragen: Geografie, Technik, Sport, Natur und Popkultur */
  mc('allg', 1, 'Welche Stadt wird auch „Ewige Stadt“ genannt?', ['Rom', 'Athen', 'Paris', 'Istanbul']);
  mc('allg', 2, 'Welches Land hat die Form eines Stiefels?', ['Italien', 'Portugal', 'Griechenland', 'Kroatien']);
  mc('allg', 2, 'Wie heißt die Meerenge zwischen Spanien und Marokko?', ['Straße von Gibraltar', 'Bosporus', 'Ärmelkanal', 'Dardanellen']);
  mc('allg', 3, 'Welcher Staat hat weltweit die meisten Zeitzonen, wenn Überseegebiete mitgezählt werden?', ['Frankreich', 'Russland', 'USA', 'China']);
  mc('allg', 1, 'Wie viele Ringe hat das olympische Symbol?', ['5', '4', '6', '7']);
  mc('allg', 2, 'Wie nennt man die Angst vor engen oder geschlossenen Räumen?', ['Klaustrophobie', 'Akrophobie', 'Arachnophobie', 'Agoraphobie']);
  mc('allg', 3, 'Welche Maßeinheit wird für die Frequenz verwendet?', ['Hertz', 'Newton', 'Joule', 'Pascal']);
  tf('allg', 2, 'Der Äquator verläuft durch Brasilien.', true);
  tf('allg', 3, 'Die Sahara ist die größte Wüste der Erde, wenn auch Kältewüsten mitgezählt werden.', false);

  /* FILME & SERIEN */
  mc('film', 1, 'Wie heißt der Archäologe mit Hut und Peitsche aus der gleichnamigen Filmreihe?', ['Indiana Jones', 'Rick O’Connell', 'Alan Grant', 'Nathan Drake']);
  mc('film', 2, 'Wie heißt die Stadt, in der „The Big Bang Theory“ hauptsächlich spielt?', ['Pasadena', 'Seattle', 'San Francisco', 'New York']);
  mc('film', 2, 'Welcher Schauspieler verkörpert den Joker in „The Dark Knight“?', ['Heath Ledger', 'Joaquin Phoenix', 'Jared Leto', 'Jack Nicholson']);
  mc('film', 2, 'Wie heißt das Hotel im Film „Shining“?', ['Overlook Hotel', 'Bates Motel', 'Grand Budapest Hotel', 'Beverly Wilshire']);
  mc('film', 3, 'Welcher Film war der erste abendfüllende Animationsfilm von Disney?', ['Schneewittchen und die sieben Zwerge', 'Pinocchio', 'Fantasia', 'Bambi']);
  mc('film', 3, 'Wie heißt der fiktive Kontinent, auf dem „Game of Thrones“ größtenteils spielt?', ['Westeros', 'Essos', 'Mittelerde', 'Narnia']);
  tf('film', 1, 'In „Kevin – Allein zu Haus“ wird Kevin versehentlich von seiner Familie zurückgelassen.', true);
  tf('film', 2, 'Die Serie „The Office“ spielt in der US-Version in einer Papierfirma namens Dunder Mifflin.', true);
  es('film', 2, 'In welchem Jahr startete die Serie „The Simpsons“ als eigene TV-Serie?', 1989, '');
  es('film', 3, 'Wie viele Oscars gewann „Der Herr der Ringe: Die Rückkehr des Königs“?', 11, 'Oscars');

  /* MUSIK */
  mc('musik', 1, 'Welches Instrument ist typisch für einen DJ und hat zwei Plattenteller?', ['Plattenspieler', 'Akkordeon', 'Cembalo', 'Oboe']);
  mc('musik', 2, 'Welche Sängerin veröffentlichte das Album „Back to Black“?', ['Amy Winehouse', 'Adele', 'Duffy', 'Lily Allen']);
  mc('musik', 2, 'Welcher Musiker war Frontmann der Band The Police?', ['Sting', 'Bono', 'Phil Collins', 'Mick Jagger']);
  mc('musik', 2, 'Welche Band hatte mit „Wind of Change“ einen weltweiten Hit?', ['Scorpions', 'Europe', 'Bon Jovi', 'Def Leppard']);
  mc('musik', 3, 'Welcher Produzent gilt als maßgeblicher Erfinder des „Wall of Sound“?', ['Phil Spector', 'George Martin', 'Quincy Jones', 'Rick Rubin']);
  mc('musik', 3, 'Auf welchem Album der Beatles erschien „A Day in the Life“?', ['Sgt. Pepper’s Lonely Hearts Club Band', 'Abbey Road', 'Revolver', 'Let It Be']);
  tf('musik', 1, 'Freddie Mercury war der Leadsänger von Queen.', true);
  tf('musik', 2, 'Das Album „Nevermind“ stammt von Pearl Jam.', false);
  es('musik', 2, 'In welchem Jahr wurde Elvis Presley geboren?', 1935, '');

  /* WISSENSCHAFT */
  mc('wiss', 1, 'Welches Vitamin bildet der Körper mithilfe von Sonnenlicht?', ['Vitamin D', 'Vitamin C', 'Vitamin B12', 'Vitamin K']);
  mc('wiss', 2, 'Wie nennt man die kleinste Einheit eines chemischen Elements, die dessen Eigenschaften behält?', ['Atom', 'Molekül', 'Zelle', 'Ion']);
  mc('wiss', 2, 'Welcher Teil des Auges reguliert den Lichteinfall?', ['Iris', 'Netzhaut', 'Hornhaut', 'Linse']);
  mc('wiss', 3, 'Wie heißt die Grenze um ein Schwarzes Loch, jenseits derer nichts entkommen kann?', ['Ereignishorizont', 'Photosphäre', 'Magnetopause', 'Terminator']);
  mc('wiss', 3, 'Welches Teilchen vermittelt die elektromagnetische Wechselwirkung?', ['Photon', 'Neutrino', 'Gluon', 'Graviton']);
  tf('wiss', 1, 'Schall breitet sich in Wasser schneller aus als in Luft.', true);
  tf('wiss', 2, 'Ein Lichtjahr ist eine Zeiteinheit.', false);
  tf('wiss', 3, 'Die DNA-Doppelhelix besteht aus zwei miteinander verbundenen Strängen.', true);

  /* GESCHICHTE */
  mc('gesch', 1, 'Welche antike Stadt wurde beim Ausbruch des Vesuvs im Jahr 79 n. Chr. verschüttet?', ['Pompeji', 'Athen', 'Sparta', 'Alexandria']);
  mc('gesch', 2, 'Wer war während der Kubakrise 1962 US-Präsident?', ['John F. Kennedy', 'Dwight D. Eisenhower', 'Lyndon B. Johnson', 'Richard Nixon']);
  mc('gesch', 2, 'Welche Kultur errichtete Machu Picchu?', ['Inka', 'Maya', 'Azteken', 'Olmeken']);
  mc('gesch', 3, 'Wie hieß der Vertrag, der 1919 den Ersten Weltkrieg für Deutschland formal beendete?', ['Vertrag von Versailles', 'Vertrag von Utrecht', 'Wiener Kongress', 'Vertrag von Tordesillas']);
  mc('gesch', 3, 'Welche Seefahrer-Expedition vollendete die erste Weltumsegelung?', ['Expedition des Magellan-Elcano', 'James Cooks erste Reise', 'Kolumbus’ erste Reise', 'Vasco da Gamas Expedition']);
  tf('gesch', 3, 'Das Byzantinische Reich endete mit der Eroberung Konstantinopels 1453.', true);
  es('gesch', 2, 'In welchem Jahr wurde die erste deutsche Eisenbahn zwischen Nürnberg und Fürth eröffnet?', 1835, '');
  es('gesch', 3, 'In welchem Jahr wurde die Magna Carta besiegelt?', 1215, '');

  /* ESSEN & KOCHEN */
  mc('essen', 1, 'Aus welcher Hülsenfrucht wird klassischer Hummus hauptsächlich hergestellt?', ['Kichererbsen', 'Linsen', 'Weiße Bohnen', 'Erbsen']);
  mc('essen', 2, 'Was ist die Hauptzutat einer klassischen Carbonara neben Ei und Käse?', ['Guanciale', 'Sahne', 'Tomaten', 'Hähnchenbrust']);
  mc('essen', 2, 'Welches Gewürz gibt vielen Currymischungen ihre gelbe Farbe?', ['Kurkuma', 'Paprika edelsüß', 'Safran', 'Kreuzkümmel']);
  mc('essen', 3, 'Welche französische Zubereitung bezeichnet das langsame Garen in Fett?', ['Confit', 'Flambieren', 'Gratinieren', 'Blanchieren']);
  mc('essen', 3, 'Welcher griechische Käse wird besonders häufig für Saganaki verwendet?', ['Kefalotyri', 'Gorgonzola', 'Camembert', 'Gouda']);
  tf('essen', 1, 'Polenta wird traditionell aus Maisgrieß hergestellt.', true);
  tf('essen', 2, 'Sushi bedeutet wörtlich übersetzt „roher Fisch“.', false);
  tf('essen', 3, 'Echter Balsamico-Essig aus Modena reift traditionell in Holzfässern.', true);
  es('essen', 3, 'Bei wie viel Grad Celsius karamellisiert reiner Zucker ungefähr?', 160, '°C');

  /* SPIELE */
  mc('gaming', 1, 'Wie heißt die Prinzessin, die Mario häufig retten muss?', ['Peach', 'Daisy', 'Zelda', 'Rosalina']);
  mc('gaming', 2, 'Wie heißt der Protagonist der „God of War“-Reihe?', ['Kratos', 'Atreus', 'Joel', 'Geralt']);
  mc('gaming', 3, 'Welches Studio entwickelte das Rollenspiel „Skyrim“?', ['Bethesda Game Studios', 'CD Projekt Red', 'BioWare', 'Obsidian Entertainment']);
  mc('gaming', 3, 'Wie heißt die Welt, in der „The Legend of Zelda“ überwiegend spielt?', ['Hyrule', 'Mushroom Kingdom', 'Tamriel', 'Azeroth']);
  tf('gaming', 2, '„The Last of Us Part II“ erschien vor dem ersten Teil.', false);
  tf('gaming', 3, 'Das erste „The Sims“-Spiel erschien im Jahr 2000.', true);
  es('gaming', 3, 'In welchem Jahr erschien die erste PlayStation in Europa?', 1995, '');

  /* TIERE */
  mc('tiere', 1, 'Welches Tier ist das größte heute lebende Landraubtier?', ['Eisbär', 'Löwe', 'Tiger', 'Wolf']);
  mc('tiere', 2, 'Wie nennt man die Verwandlung einer Raupe zum Schmetterling?', ['Metamorphose', 'Mutation', 'Mimikry', 'Migration']);
  mc('tiere', 2, 'Welches Säugetier legt Eier?', ['Schnabeltier', 'Koala', 'Dachs', 'Otter']);
  mc('tiere', 3, 'Wie heißt die Gruppe von Tieren, zu der Salamander gehören?', ['Schwanzlurche', 'Froschlurche', 'Schuppenkriechtiere', 'Schildkröten']);
  mc('tiere', 3, 'Welcher Vogel besitzt die größte Flügelspannweite unter heute lebenden Vögeln?', ['Wanderalbatros', 'Seeadler', 'Andenkondor', 'Schwan']);
  tf('tiere', 1, 'Katzen können ihre Krallen einziehen.', true);
  tf('tiere', 2, 'Koalas sind Bären.', false);
  tf('tiere', 3, 'Bei Seepferdchen übernehmen die Männchen das Austragen der Jungtiere.', true);
  es('tiere', 3, 'Wie viele Kammern hat das Herz eines Krokodils?', 4, 'Kammern');

  /* NEUE KATEGORIE: REALITY-TV */
  mc('reality', 1, 'Wie heißt das RTL-Format, in dem Prominente im australischen Dschungel leben und Prüfungen absolvieren?', ['Ich bin ein Star – Holt mich hier raus!', 'Das Sommerhaus der Stars', 'Die Bachelorette', 'Promi Big Brother']);
  mc('reality', 1, 'Wer moderiert „Germany’s Next Topmodel“?', ['Heidi Klum', 'Barbara Schöneberger', 'Sylvie Meis', 'Frauke Ludowig']);
  mc('reality', 2, 'Wer gewann die erste Staffel von „Deutschland sucht den Superstar“?', ['Alexander Klaws', 'Daniel Küblböck', 'Juliette Schoppmann', 'Elli Erl']);
  mc('reality', 2, 'In welchem Jahr startete die erste deutsche Staffel von „Big Brother“?', ['2000', '1998', '2002', '2004']);
  mc('reality', 2, 'Wie heißt das Format, in dem Paare ihre Beziehung auf einer Insel durch getrennte Villen und Verführer testen?', ['Temptation Island', 'Love Island', 'Bachelor in Paradise', 'Are You The One?']);
  mc('reality', 3, 'Wer moderierte die erste Staffel von „Ich bin ein Star – Holt mich hier raus!“ in Deutschland gemeinsam mit Dirk Bach?', ['Sonja Zietlow', 'Frauke Ludowig', 'Inka Bause', 'Nazaree']);
  mc('reality', 3, 'Wie heißt das RTL-Format, in dem prominente Paare gemeinsam in ein Haus ziehen und gegeneinander antreten?', ['Das Sommerhaus der Stars', 'Die Alm', 'Die Burg', 'Promi Big Brother']);
  tf('reality', 1, 'Bei „The Voice of Germany“ entscheiden die Coaches zunächst anhand des Gesangs, ohne die Talente zu sehen.', true);
  tf('reality', 2, '„Bauer sucht Frau“ wurde ursprünglich von ProSieben produziert.', false);
  tf('reality', 3, 'Die deutsche Ausgabe von „Let’s Dance“ startete 2006.', true);
  es('reality', 2, 'In welchem Jahr lief die erste Staffel von „Ich bin ein Star – Holt mich hier raus!“ in Deutschland?', 2004, '');
  es('reality', 3, 'Wie viele Kandidaten traten in der ersten Staffel von „Big Brother“ in Deutschland ursprünglich ein?', 10, 'Kandidaten');

  /* NEUE KATEGORIE: PROMIS */
  mc('promis', 1, 'Wie heißt der Schauspieler, der Jack Sparrow in „Fluch der Karibik“ spielt?', ['Johnny Depp', 'Orlando Bloom', 'Brad Pitt', 'Jude Law']);
  mc('promis', 1, 'Welche Sängerin wird oft „Queen Bey“ genannt?', ['Beyoncé', 'Rihanna', 'Alicia Keys', 'Shakira']);
  mc('promis', 2, 'Wie heißt der bürgerliche Name von Elton John?', ['Reginald Kenneth Dwight', 'David Robert Jones', 'Gordon Matthew Thomas Sumner', 'Stefani Joanne Angelina Germanotta']);
  mc('promis', 2, 'Welcher Schauspieler spielte Forrest Gump?', ['Tom Hanks', 'Kevin Costner', 'Robin Williams', 'Michael Douglas']);
  mc('promis', 2, 'Welche Schauspielerin verkörperte Hermine Granger in den Harry-Potter-Filmen?', ['Emma Watson', 'Keira Knightley', 'Anne Hathaway', 'Natalie Portman']);
  mc('promis', 3, 'Welcher Regisseur drehte „Inception“ und „Oppenheimer“?', ['Christopher Nolan', 'Denis Villeneuve', 'David Fincher', 'Ridley Scott']);
  mc('promis', 3, 'Welcher Schauspieler erhielt für „The Revenant“ seinen ersten Oscar als bester Hauptdarsteller?', ['Leonardo DiCaprio', 'Matthew McConaughey', 'Brad Pitt', 'Christian Bale']);
  tf('promis', 1, 'Dwayne Johnson wurde vor seiner Schauspielkarriere als Wrestler bekannt.', true);
  tf('promis', 2, 'Rihanna stammt aus Jamaika.', false);
  tf('promis', 3, 'Natalie Portman hat einen Abschluss in Psychologie von der Harvard University.', true);
  es('promis', 2, 'In welchem Jahr wurde Marilyn Monroe geboren?', 1926, '');
  es('promis', 3, 'Wie viele Oscars gewann Meryl Streep als Schauspielerin?', 3, 'Oscars');

  /* SPEZIALRUNDE: DER HERR DER RINGE */
  mc('hdr', 1, 'Wie heißt der Hobbit, der den Einen Ring nach Mordor bringen soll?', ['Frodo Beutlin', 'Samweis Gamdschie', 'Meriadoc Brandybock', 'Peregrin Tuk']);
  mc('hdr', 1, 'Wie heißt Frodos treuer Begleiter, der ihn bis zum Schicksalsberg begleitet?', ['Samweis Gamdschie', 'Gandalf', 'Boromir', 'Legolas']);
  mc('hdr', 1, 'Wie heißt der Zauberer mit dem grauen Mantel zu Beginn der Geschichte?', ['Gandalf', 'Saruman', 'Radagast', 'Sauron']);
  mc('hdr', 2, 'Wie heißt das Elbenreich, in dem Elrond lebt?', ['Bruchtal', 'Lothlórien', 'Moria', 'Gondolin']);
  mc('hdr', 2, 'Wie heißt Aragorns Schwert, das aus den Bruchstücken von Narsil neu geschmiedet wird?', ['Andúril', 'Glamdring', 'Stich', 'Orcrist']);
  mc('hdr', 2, 'Welches Wesen bewacht in Moria die Brücke von Khazad-dûm?', ['Ein Balrog', 'Ein Drache', 'Ein Nazgûl', 'Ein Troll']);
  mc('hdr', 2, 'Wer ist zur Zeit des Ringkriegs König von Rohan?', ['Théoden', 'Denethor', 'Éomer', 'Faramir']);
  mc('hdr', 3, 'Wie lautet der Name des Spinnenwesens, das Frodo in Cirith Ungol angreift?', ['Kankra', 'Ungoliant', 'Glaurung', 'Smaug']);
  mc('hdr', 3, 'Wie heißt der Turm, in dem Saruman in Isengart lebt?', ['Orthanc', 'Barad-dûr', 'Minas Morgul', 'Cirith Ungol']);
  mc('hdr', 3, 'Wie heißt der Elbenfürst, der die Gemeinschaft in Lothlórien empfängt?', ['Celeborn', 'Círdan', 'Glorfindel', 'Thranduil']);
  mc('hdr', 3, 'Wie heißt der Vater von Boromir und Faramir?', ['Denethor', 'Théoden', 'Arathorn', 'Isildur']);
  mc('hdr', 3, 'Welcher Hobbit wird im Buch „Der Herr der Ringe“ zum Thain des Auenlandes?', ['Peregrin Tuk', 'Meriadoc Brandybock', 'Samweis Gamdschie', 'Frodo Beutlin']);
  tf('hdr', 1, 'Gollum nennt den Einen Ring häufig „mein Schatz“.', true);
  tf('hdr', 2, 'Legolas gehört zum Volk der Zwerge.', false);
  tf('hdr', 2, 'Die Gefährten bestehen zu Beginn aus neun Mitgliedern.', true);
  tf('hdr', 3, 'Im Buch wird Saruman nach dem Ende des Ringkriegs im Auenland getötet.', true);
  tf('hdr', 3, 'Der Eine Ring wurde von Sauron im Schicksalsberg geschmiedet.', true);
  es('hdr', 3, 'Wie viele Ringe der Macht erhalten die Zwergenfürsten?', 7, 'Ringe');
  es('hdr', 3, 'Wie viele Jahre liegt zwischen Bilbos Geburtstagsparty und Frodos Aufbruch aus dem Auenland?', 17, 'Jahre');

  /* SPEZIALRUNDE: HARRY POTTER */
  mc('hp', 1, 'Wie heißt Harry Potters Eule?', ['Hedwig', 'Krummbein', 'Errol', 'Fawkes']);
  mc('hp', 1, 'Welches Haus in Hogwarts hat einen Löwen als Wappentier?', ['Gryffindor', 'Slytherin', 'Ravenclaw', 'Hufflepuff']);
  mc('hp', 1, 'Wie heißt Harrys bester Freund mit den roten Haaren?', ['Ron Weasley', 'Neville Longbottom', 'Dean Thomas', 'Seamus Finnigan']);
  mc('hp', 2, 'Wie heißt der Zaubertrank, der dem Trinkenden vorübergehend das Aussehen einer anderen Person verleiht?', ['Vielsafttrank', 'Felix Felicis', 'Veritaserum', 'Amortentia']);
  mc('hp', 2, 'Welches Tier ist das Patronus-Tier von Harry Potter?', ['Hirsch', 'Otter', 'Hund', 'Phoenix']);
  mc('hp', 2, 'Wie heißt der Hauself der Familie Malfoy?', ['Dobby', 'Kreacher', 'Winky', 'Hokey']);
  mc('hp', 2, 'Welches Fach unterrichtet Professor McGonagall?', ['Verwandlung', 'Zaubertränke', 'Kräuterkunde', 'Wahrsagen']);
  mc('hp', 3, 'Wie heißt Voldemort in der deutschen Übersetzung mit bürgerlichem Namen?', ['Tom Vorlost Riddle', 'Thomas Vorlost Riddle', 'Tom Morfin Riddle', 'Tom Salazar Riddle']);
  mc('hp', 3, 'Welches Heiligtum des Todes ist ein unsichtbar machender Umhang?', ['Der Tarnumhang', 'Der Elderstab', 'Der Stein der Auferstehung', 'Der Spiegel Nerhegeb']);
  mc('hp', 3, 'Wie heißt der Zauber, mit dem man einen Patronus heraufbeschwört?', ['Expecto Patronum', 'Expelliarmus', 'Protego', 'Lumos Maxima']);
  mc('hp', 3, 'Wer ist der Halbblutprinz?', ['Severus Snape', 'Harry Potter', 'Tom Riddle', 'Horace Slughorn']);
  mc('hp', 3, 'Wie heißt der Gefangene, der aus Askaban entkommt und Harrys Pate ist?', ['Sirius Black', 'Remus Lupin', 'Rubeus Hagrid', 'Barty Crouch Jr.']);
  tf('hp', 1, 'Hermine Granger ist muggelstämmig.', true);
  tf('hp', 2, 'Der Hogwarts-Express fährt vom Bahnhof King’s Cross ab.', true);
  tf('hp', 2, 'Draco Malfoy gehört zum Haus Gryffindor.', false);
  tf('hp', 3, 'Voldemort wollte seine Seele in sieben Teile spalten.', true);
  tf('hp', 3, 'Luna Lovegood gehört zum Haus Hufflepuff.', false);
  es('hp', 3, 'Wie viele Horkruxe erschafft Voldemort absichtlich?', 6, 'Horkruxe');
  es('hp', 3, 'Wie viele Heiligtümer des Todes gibt es?', 3, 'Heiligtümer');

  /* ---------------- NACHSCHUB ---------------- */
  mc('hdr', 1, 'Wie heißt das Land der Hobbits?', ['Auenland', 'Rohan', 'Gondor', 'Mordor']);
  mc('hdr', 1, 'Wer schrieb „Der Herr der Ringe“?', ['J. R. R. Tolkien', 'C. S. Lewis', 'George R. R. Martin', 'Terry Pratchett']);
  mc('hdr', 2, 'Wie heißt der Zwerg in der Gemeinschaft des Ringes?', ['Gimli', 'Thorin', 'Balin', 'Glóin']);
  mc('hdr', 2, 'Wie heißt Gandalfs Pferd?', ['Schattenfell', 'Hasufel', 'Arod', 'Lutz']);
  mc('hdr', 2, 'Welche Stadt ist zur Zeit des Ringkriegs die Hauptstadt Gondors?', ['Minas Tirith', 'Osgiliath', 'Edoras', 'Helms Klamm']);
  mc('hdr', 3, 'Wie heißt Gandalfs Schwert?', ['Glamdring', 'Orcrist', 'Andúril', 'Stich']);
  mc('hdr', 3, 'Wer tötet den Hexenkönig von Angmar?', ['Éowyn', 'Aragorn', 'Gandalf', 'Éomer']);
  mc('hdr', 3, 'Wie heißt der Ent, der Merry und Pippin durch den Fangornwald trägt?', ['Baumbart', 'Flinkbaum', 'Buchenbein', 'Tom Bombadil']);
  tf('hdr', 2, 'Frodo wirft den Ring am Ende freiwillig ins Feuer.', false);
  tf('hdr', 3, 'Tom Bombadil kommt in Peter Jacksons Filmtrilogie nicht vor.', true);
  es('hdr', 2, 'Welchen Geburtstag feiert Bilbo auf seinem großen Abschiedsfest?', 111, 'Jahre');
  es('hdr', 3, 'Für wie viele Oscars war „Die Rückkehr des Königs“ nominiert?', 11, 'Nominierungen');

  mc('hp', 1, 'Wie heißt der Wildhüter von Hogwarts?', ['Rubeus Hagrid', 'Argus Filch', 'Horace Slughorn', 'Gilderoy Lockhart']);
  mc('hp', 1, 'Wie heißt der Zauberersport, der auf Besen gespielt wird?', ['Quidditch', 'Koboldstein', 'Zauberschach', 'Snape Explodiert']);
  mc('hp', 2, 'Wie heißt die Zaubererbank in der Winkelgasse?', ['Gringotts', 'Askaban', 'Borgin & Burkes', 'Honigtopf']);
  mc('hp', 2, 'Von welchem Gleis fährt der Hogwarts-Express ab?', ['9 ¾', '7 ½', '10 ¼', '8 ⅔']);
  mc('hp', 2, 'Wie heißt Hermines Kater?', ['Krummbein', 'Mrs. Norris', 'Trevor', 'Seidenschnabel']);
  mc('hp', 3, 'Wie heißt der Spiegel, der die tiefsten Wünsche zeigt?', ['Spiegel Nerhegeb', 'Spiegel der Wahrheit', 'Denkarium', 'Spickoskop']);
  mc('hp', 3, 'Wo arbeitet Arthur Weasley?', ['Im Zaubereiministerium', 'In Hogwarts', 'Im St.-Mungo-Hospital', 'Bei Gringotts']);
  mc('hp', 3, 'Welche Schule tritt neben Beauxbatons beim Trimagischen Turnier an?', ['Durmstrang', 'Ilvermorny', 'Castelobruxo', 'Uagadou']);
  tf('hp', 1, 'Harry hat eine blitzförmige Narbe auf der Stirn.', true);
  tf('hp', 2, 'Dumbledores Vorname ist Albus.', true);
  tf('hp', 3, 'Severus Snape unterrichtete in Hogwarts auch Verteidigung gegen die dunklen Künste.', true);
  es('hp', 2, 'Wie alt ist Harry, als er nach Hogwarts kommt?', 11, 'Jahre');
  es('hp', 3, 'In welchem Jahr erschien der erste Harry-Potter-Band im englischen Original?', 1997, '');

  mc('reality', 1, 'In welcher RTL-Show sucht ein Mann unter vielen Frauen die große Liebe und verteilt Rosen?', ['Der Bachelor', 'Bauer sucht Frau', 'Das Sommerhaus der Stars', 'Temptation Island']);
  mc('reality', 2, 'Wer moderiert seit dem Start „Bauer sucht Frau“?', ['Inka Bause', 'Sonja Zietlow', 'Frauke Ludowig', 'Vera Int-Veen']);
  mc('reality', 2, 'Wer war jahrelang Chef-Juror bei „Deutschland sucht den Superstar“?', ['Dieter Bohlen', 'Thomas Gottschalk', 'Bruce Darnell', 'Joachim Llambi']);
  mc('reality', 3, 'Welcher Juror sitzt seit der ersten Staffel bei „Let’s Dance“ in der Jury?', ['Joachim Llambi', 'Motsi Mabuse', 'Jorge González', 'Bruce Darnell']);
  tf('reality', 1, 'Das RTL-Dschungelcamp wird in Australien gedreht.', true);
  tf('reality', 2, '„Germany’s Next Topmodel“ läuft auf ProSieben.', true);
  es('reality', 3, 'In welchem Jahr startete „Bauer sucht Frau“?', 2005, '');
  es('reality', 3, 'In welchem Jahr startete „Germany’s Next Topmodel“?', 2006, '');

  mc('promis', 1, 'Mit welcher Schauspielerin bildete Brad Pitt das Promi-Paar „Brangelina“?', ['Angelina Jolie', 'Jennifer Aniston', 'Gwyneth Paltrow', 'Cameron Diaz']);
  mc('promis', 2, 'Wer moderierte jahrzehntelang „Wetten, dass..?“?', ['Thomas Gottschalk', 'Günther Jauch', 'Stefan Raab', 'Hape Kerkeling']);
  mc('promis', 2, 'Aus welchem Land stammt Shakira?', ['Kolumbien', 'Mexiko', 'Spanien', 'Argentinien']);
  mc('promis', 3, 'Wer spielte James Bond in „Casino Royale“ (2006)?', ['Daniel Craig', 'Pierce Brosnan', 'Sean Connery', 'Timothy Dalton']);
  tf('promis', 1, 'Arnold Schwarzenegger war Gouverneur von Kalifornien.', true);
  tf('promis', 3, 'Keanu Reeves wurde in Kanada geboren.', false);
  es('promis', 3, 'In welchem Jahr wurde Michael Jackson geboren?', 1958, '');

  /* ---------------- NACHSCHUB 2 ---------------- */
  mc('allg', 1, 'Wie viele Tage hat ein Schaltjahr?', ['366', '365', '364', '367']);
  mc('allg', 1, 'Welche Farbe entsteht, wenn man Blau und Gelb mischt?', ['Grün', 'Lila', 'Orange', 'Braun']);
  mc('allg', 1, 'Welcher Fluss fließt durch Hamburg?', ['Elbe', 'Rhein', 'Weser', 'Main']);
  mc('allg', 2, 'Wie heißt die Hauptstadt von Kanada?', ['Ottawa', 'Toronto', 'Vancouver', 'Montreal']);
  mc('allg', 2, 'Welches EU-Land hat die meisten Einwohner?', ['Deutschland', 'Frankreich', 'Italien', 'Spanien']);
  mc('allg', 2, 'Welcher ist der längste Fluss auf deutschem Gebiet?', ['Rhein', 'Donau', 'Elbe', 'Main']);
  mc('allg', 2, 'Wie heißt die Hauptstadt der Türkei?', ['Ankara', 'Istanbul', 'Izmir', 'Antalya']);
  mc('allg', 2, 'Welche Stadt ist die Landeshauptstadt von Hessen?', ['Wiesbaden', 'Frankfurt am Main', 'Kassel', 'Darmstadt']);
  mc('allg', 2, 'Welche Amtssprache hat Brasilien?', ['Portugiesisch', 'Spanisch', 'Englisch', 'Französisch']);
  mc('allg', 3, 'Wie viele Flächen hat ein Ikosaeder?', ['20', '12', '8', '30']);
  tf('allg', 1, 'Australien ist sowohl ein Staat als auch ein Kontinent.', true);
  tf('allg', 2, 'Der Rhein mündet in die Nordsee.', true);
  tf('allg', 3, 'Liechtenstein grenzt an Deutschland.', false);
  es('allg', 1, 'Wie viele Stunden hat eine Woche?', 168, 'Stunden');
  es('allg', 2, 'Wie hoch ist die Zugspitze?', 2962, 'Meter');
  es('allg', 2, 'Wie hoch ist der Burj Khalifa in Dubai?', 828, 'Meter');
  es('allg', 2, 'Wie viele Länder gehören seit dem Brexit zur Europäischen Union?', 27, 'Länder');
  es('allg', 3, 'Wie lang ist der Erdumfang am Äquator ungefähr?', 40075, 'km');
  es('allg', 3, 'Wie lang ist die Chinesische Mauer laut der offiziellen Vermessung von 2012?', 21196, 'km');

  mc('film', 1, 'Wie heißt der Schneemann in „Die Eiskönigin“?', ['Olaf', 'Sven', 'Kristoff', 'Hans']);
  mc('film', 1, 'Welcher Superheld stammt vom Planeten Krypton?', ['Superman', 'Batman', 'Spider-Man', 'Thor']);
  mc('film', 1, 'Wie heißt der grüne Oger aus dem gleichnamigen Animationsfilm?', ['Shrek', 'Fiona', 'Esel', 'Lord Farquaad']);
  mc('film', 1, 'Welche Filmreihe beginnt mit „Es war einmal vor langer Zeit in einer weit, weit entfernten Galaxis …“?', ['Star Wars', 'Star Trek', 'Dune', 'Guardians of the Galaxy']);
  mc('film', 2, 'Wer spielt Neo in „Matrix“?', ['Keanu Reeves', 'Laurence Fishburne', 'Hugo Weaving', 'Brad Pitt']);
  mc('film', 2, 'Wer führte Regie bei „Titanic“?', ['James Cameron', 'Steven Spielberg', 'Ridley Scott', 'Ron Howard']);
  mc('film', 2, 'Wie heißt die Schule in der Serie „Wednesday“?', ['Nevermore Academy', 'Hogwarts', 'Riverdale High', 'Sunnydale High']);
  mc('film', 2, 'Wie heißt der Erfinder der Zeitmaschine in „Zurück in die Zukunft“?', ['Doc Brown', 'Marty McFly', 'Biff Tannen', 'George McFly']);
  mc('film', 2, 'In welchem Jahrzehnt spielt die Serie „Babylon Berlin“?', ['In den 1920er-Jahren', 'In den 1940er-Jahren', 'In den 1960er-Jahren', 'In den 1890er-Jahren']);
  mc('film', 3, 'Wie heißt der Androide in „Star Trek: Das nächste Jahrhundert“?', ['Data', 'Spock', 'Worf', 'Q']);
  mc('film', 3, 'Wer spielte in „Das Leben der Anderen“ den Stasi-Hauptmann Wiesler?', ['Ulrich Mühe', 'Sebastian Koch', 'Daniel Brühl', 'Til Schweiger']);
  tf('film', 1, '„Findet Nemo“ ist ein Pixar-Film.', true);
  tf('film', 2, 'Heath Ledger erhielt nach seinem Tod einen Oscar für seine Rolle als Joker.', true);
  tf('film', 2, '„Casablanca“ wurde in Farbe gedreht.', false);
  es('film', 2, 'In welchem Jahr kam „Jurassic Park“ ins Kino?', 1993, '');
  es('film', 2, 'Wie viele Staffeln hat „Breaking Bad“?', 5, 'Staffeln');
  es('film', 3, 'In welchem Jahr kam „Zurück in die Zukunft“ ins Kino?', 1985, '');
  es('film', 3, 'Wie viele Oscars gewann „Titanic“?', 11, 'Oscars');

  mc('musik', 1, 'Wie viele Mitglieder hatten die Beatles?', ['4', '5', '3', '6']);
  mc('musik', 1, 'Wer landete 2015 mit „Hello“ einen Welthit?', ['Adele', 'Rihanna', 'Beyoncé', 'Lady Gaga']);
  mc('musik', 1, 'Aus welchem Land kommt Ed Sheeran?', ['England', 'Irland', 'Kanada', 'Australien']);
  mc('musik', 2, 'Wie hieß der Sänger der Doors?', ['Jim Morrison', 'Robert Plant', 'Mick Jagger', 'Roger Daltrey']);
  mc('musik', 2, 'Wer singt „Männer“ (1984)?', ['Herbert Grönemeyer', 'Marius Müller-Westernhagen', 'Peter Maffay', 'Udo Lindenberg']);
  mc('musik', 2, 'Welcher Rapper heißt mit bürgerlichem Namen Marshall Mathers?', ['Eminem', 'Jay-Z', 'Snoop Dogg', '50 Cent']);
  mc('musik', 2, 'Aus welchem Land stammt die Band U2?', ['Irland', 'England', 'Schottland', 'USA']);
  mc('musik', 2, 'Wofür steht „BPM“ in der Musik?', ['Schläge pro Minute', 'Bass pro Melodie', 'Bühnen-Pegel-Messung', 'Beats pro Mix']);
  mc('musik', 3, 'Wer komponierte „Die vier Jahreszeiten“?', ['Antonio Vivaldi', 'Johann Sebastian Bach', 'Georg Friedrich Händel', 'Joseph Haydn']);
  mc('musik', 3, 'Mit welchem Lied gewann Nicole 1982 den Eurovision Song Contest?', ['Ein bißchen Frieden', '99 Luftballons', 'Dschinghis Khan', 'Satellite']);
  tf('musik', 1, '„Smells Like Teen Spirit“ ist ein Song von Nirvana.', true);
  tf('musik', 2, 'ABBA gewann 1974 den Eurovision Song Contest.', true);
  tf('musik', 3, 'Johann Sebastian Bach hatte insgesamt 20 Kinder.', true);
  es('musik', 2, 'In welchem Jahr starb Freddie Mercury?', 1991, '');
  es('musik', 2, 'In welchem Jahr erschien „Bohemian Rhapsody“?', 1975, '');
  es('musik', 3, 'In welchem Jahr wurde Ludwig van Beethoven geboren?', 1770, '');
  es('musik', 3, 'Wie viele Saiten hat eine moderne Konzertharfe?', 47, 'Saiten');

  mc('wiss', 1, 'Welcher Planet wird „Roter Planet“ genannt?', ['Mars', 'Venus', 'Jupiter', 'Saturn']);
  mc('wiss', 1, 'Welches Organ pumpt das Blut durch den Körper?', ['Herz', 'Lunge', 'Leber', 'Niere']);
  mc('wiss', 1, 'Wer stellte die Relativitätstheorie auf?', ['Albert Einstein', 'Isaac Newton', 'Galileo Galilei', 'Nikola Tesla']);
  mc('wiss', 2, 'Welches Element hat das chemische Symbol „Au“?', ['Gold', 'Silber', 'Aluminium', 'Argon']);
  mc('wiss', 2, 'Was zeichnet ein Seismograf auf?', ['Erdbeben', 'Luftdruck', 'Windstärke', 'Temperatur']);
  mc('wiss', 2, 'Welcher Zellbestandteil gilt als „Kraftwerk der Zelle“?', ['Mitochondrium', 'Ribosom', 'Zellkern', 'Golgi-Apparat']);
  mc('wiss', 2, 'Wofür steht das „c“ in E = mc²?', ['Lichtgeschwindigkeit', 'Kohlenstoff', 'Celsius', 'Ladung']);
  mc('wiss', 2, 'Welches Gas kommt in der Erdatmosphäre am häufigsten vor?', ['Stickstoff', 'Sauerstoff', 'Argon', 'Kohlendioxid']);
  tf('wiss', 1, 'Die Sonne ist ein Stern.', true);
  tf('wiss', 1, 'Der Mond leuchtet aus eigener Kraft.', false);
  tf('wiss', 3, 'Bananen sind ganz leicht radioaktiv.', true);
  es('wiss', 1, 'Wie hoch ist die normale Körpertemperatur eines Menschen ungefähr?', 37, '°C');
  es('wiss', 2, 'Wie viele Liter Blut hat ein erwachsener Mensch ungefähr?', 5, 'Liter');
  es('wiss', 2, 'Wie oft schlägt das Herz eines Erwachsenen in Ruhe ungefähr pro Minute?', 70, 'Schläge');
  es('wiss', 3, 'Wie viele chemische Elemente sind im Periodensystem bekannt?', 118, 'Elemente');
  es('wiss', 3, 'Wie alt ist das Universum ungefähr?', 13.8, 'Mrd. Jahre');

  mc('gesch', 1, 'Wer war der erste Präsident der USA?', ['George Washington', 'Abraham Lincoln', 'Thomas Jefferson', 'Benjamin Franklin']);
  mc('gesch', 1, 'In welcher Stadt steht das Kolosseum?', ['Rom', 'Athen', 'Neapel', 'Istanbul']);
  mc('gesch', 1, 'Welche Königin regierte Großbritannien von 1952 bis 2022?', ['Elizabeth II.', 'Victoria', 'Anne', 'Mary']);
  mc('gesch', 2, 'Wer war der erste Bundespräsident der Bundesrepublik?', ['Theodor Heuss', 'Heinrich Lübke', 'Richard von Weizsäcker', 'Walter Scheel']);
  mc('gesch', 2, 'Mit welchem Schiff segelten die Pilgerväter 1620 nach Amerika?', ['Mayflower', 'Santa Maria', 'Endeavour', 'Beagle']);
  mc('gesch', 2, 'Wer war Reichskanzler bei der Gründung des Deutschen Kaiserreichs 1871?', ['Otto von Bismarck', 'Friedrich Ebert', 'Wilhelm II.', 'Paul von Hindenburg']);
  mc('gesch', 2, 'Welcher Pharao wurde durch sein 1922 entdecktes, fast unberührtes Grab berühmt?', ['Tutanchamun', 'Ramses II.', 'Cheops', 'Echnaton']);
  mc('gesch', 2, 'Welche Stadt wurde 1945 als erste von einer Atombombe getroffen?', ['Hiroshima', 'Nagasaki', 'Tokio', 'Osaka']);
  tf('gesch', 1, 'Der Zweite Weltkrieg endete in Europa im Mai 1945.', true);
  tf('gesch', 2, 'Die Berliner Mauer wurde 1961 gebaut.', true);
  tf('gesch', 3, 'Julius Caesar war römischer Kaiser.', false);
  es('gesch', 1, 'In welchem Jahr endete der Zweite Weltkrieg?', 1945, '');
  es('gesch', 2, 'In welchem Jahr wurde Deutschland wiedervereinigt?', 1990, '');
  es('gesch', 2, 'Wie viele Jahre regierte Queen Elizabeth II.?', 70, 'Jahre');
  es('gesch', 2, 'In welchem Jahr wurde Angela Merkel erstmals Bundeskanzlerin?', 2005, '');
  es('gesch', 3, 'Wie lang war die Berliner Mauer rund um West-Berlin ungefähr?', 155, 'km');
  es('gesch', 3, 'In welchem Jahr wurde das Brandenburger Tor fertiggestellt?', 1791, '');

  mc('essen', 1, 'Woraus wird Popcorn gemacht?', ['Mais', 'Reis', 'Weizen', 'Hirse']);
  mc('essen', 1, 'Aus welchem Land stammt Sushi?', ['Japan', 'China', 'Korea', 'Thailand']);
  mc('essen', 1, 'Aus welchem Land kommt der Käse Gouda?', ['Niederlande', 'Belgien', 'Schweiz', 'Dänemark']);
  mc('essen', 1, 'Aus welchem Land stammt Gyros?', ['Griechenland', 'Italien', 'Spanien', 'Frankreich']);
  mc('essen', 2, 'Was ist ein „Croque Monsieur“?', ['Ein überbackenes Schinken-Käse-Sandwich', 'Ein süßer Pfannkuchen', 'Eine Fischsuppe', 'Ein Mandelgebäck']);
  mc('essen', 2, 'Aus welcher Pflanze wird Tequila hergestellt?', ['Agave', 'Zuckerrohr', 'Kaktusfeige', 'Mais']);
  mc('essen', 2, 'Von welchem Fisch stammt echter Kaviar?', ['Stör', 'Lachs', 'Forelle', 'Hering']);
  mc('essen', 2, 'Was ist „Umami“?', ['Eine Geschmacksrichtung', 'Ein japanisches Messer', 'Ein Reisgericht', 'Eine Teesorte']);
  mc('essen', 2, 'Wie heißt die kalte spanische Gemüsesuppe?', ['Gazpacho', 'Paella', 'Tortilla', 'Churros']);
  mc('essen', 3, 'Welches Gewürz wird aus der Rinde eines Baumes gewonnen?', ['Zimt', 'Nelke', 'Muskat', 'Pfeffer']);
  tf('essen', 2, 'Kartoffeln stammen ursprünglich aus Südamerika.', true);
  tf('essen', 2, 'Ananas wachsen an Bäumen.', false);
  tf('essen', 3, 'Cashewkerne wachsen außen an einer Frucht, dem Cashewapfel.', true);
  es('essen', 1, 'Wie viele Minuten kocht man ein weiches Frühstücksei ungefähr?', 5, 'Minuten');
  es('essen', 2, 'Wie viele Kilokalorien steckt in einem Gramm Zucker?', 4, 'kcal');
  es('essen', 2, 'Wie viel Prozent Alkohol hat ein typisches deutsches Pils ungefähr?', 5, '%');
  es('essen', 3, 'Wie viel Gramm Zucker steckt ungefähr in einem Liter klassischer Cola?', 106, 'Gramm');

  mc('gaming', 1, 'Wie heißt Marios Bruder?', ['Luigi', 'Wario', 'Toad', 'Yoshi']);
  mc('spiele', 1, 'Bei welchem Spiel muss man vier Steine in eine Reihe bringen?', ['Vier gewinnt', 'Mühle', 'Dame', 'Halma']);
  mc('gaming', 1, 'Wie heißt der grüne Dinosaurier aus den Mario-Spielen?', ['Yoshi', 'Bowser', 'Rex', 'Birdo']);
  mc('gaming', 1, 'Welche Firma stellt die Xbox her?', ['Microsoft', 'Sony', 'Nintendo', 'Sega']);
  mc('gaming', 1, 'Wie heißt die Heldin der „Tomb Raider“-Reihe?', ['Lara Croft', 'Samus Aran', 'Jill Valentine', 'Ellie']);
  mc('spiele', 2, 'Wie viele Steine hat jeder Spieler bei Mühle?', ['9', '7', '12', '10']);
  mc('spiele', 2, 'Wie heißt der Spielzug, bei dem König und Turm gleichzeitig ziehen?', ['Rochade', 'En passant', 'Gambit', 'Patt']);
  mc('gaming', 2, 'In welchem Jahr erschien „Pokémon Go“?', ['2016', '2014', '2018', '2012']);
  mc('gaming', 2, 'Wie heißt der Erzfeind in „The Legend of Zelda“?', ['Ganon', 'Bowser', 'Dr. Wily', 'Ridley']);
  mc('spiele', 3, 'Wer erfand „Die Siedler von Catan“?', ['Klaus Teuber', 'Reiner Knizia', 'Uwe Rosenberg', 'Alex Randolph']);
  tf('spiele', 1, 'Bei „Mensch ärgere dich nicht“ braucht man meist eine Sechs, um eine Figur ins Spiel zu bringen.', true);
  tf('spiele', 2, 'Monopoly wurde in Deutschland erfunden.', false);
  tf('gaming', 3, 'Mario war in seinem ersten Auftritt in „Donkey Kong“ Zimmermann statt Klempner.', true);
  es('spiele', 1, 'Wie viele Karten hat ein Pokerblatt ohne Joker?', 52, 'Karten');
  es('spiele', 3, 'Wie viele Steine hat ein klassisches Domino-Spiel (Doppel-Sechs)?', 28, 'Steine');
  es('spiele', 3, 'Wie viele Punkte, auf die man Steine setzen kann, hat ein Mühlebrett?', 24, 'Punkte');
  es('gaming', 3, 'In welchem Jahr erschien die Vollversion von „Minecraft“?', 2011, '');

  mc('tiere', 1, 'Welches Tier wird „König der Tiere“ genannt?', ['Löwe', 'Tiger', 'Elefant', 'Adler']);
  mc('tiere', 1, 'Wie nennt man ein junges Schaf?', ['Lamm', 'Zicklein', 'Kalb', 'Welpe']);
  mc('tiere', 1, 'Welches Tier hat einen Rüssel?', ['Elefant', 'Nashorn', 'Nilpferd', 'Giraffe']);
  mc('tiere', 1, 'Welcher Vogel gilt als Symbol des Friedens?', ['Taube', 'Adler', 'Rabe', 'Schwan']);
  mc('tiere', 2, 'Wie viele Arme hat ein Seestern meistens?', ['5', '4', '6', '8']);
  mc('tiere', 2, 'Welches dieser Tiere ist ein Beuteltier?', ['Känguru', 'Waschbär', 'Igel', 'Faultier']);
  mc('tiere', 2, 'Wie heißt ein weibliches Pferd?', ['Stute', 'Ricke', 'Fähe', 'Bache']);
  mc('tiere', 2, 'Welches Tier kann seine Farbe wechseln und seine Augen unabhängig bewegen?', ['Chamäleon', 'Gecko', 'Leguan', 'Waran']);
  mc('tiere', 2, 'Wie nennt man männliche Bienen?', ['Drohnen', 'Arbeiter', 'Wächter', 'Hummeln']);
  mc('tiere', 3, 'Zu welcher Tiergruppe gehören Spinnen?', ['Spinnentiere', 'Insekten', 'Krebstiere', 'Tausendfüßer']);
  tf('tiere', 1, 'Wale atmen mit Lungen.', true);
  tf('tiere', 2, 'Fledermäuse sind blind.', false);
  tf('tiere', 3, 'Kolibris können bis zu 50-mal pro Sekunde mit den Flügeln schlagen.', true);
  es('tiere', 1, 'Wie alt werden Hunde durchschnittlich?', 12, 'Jahre');
  es('tiere', 2, 'Wie viele Stunden schläft eine Hauskatze ungefähr pro Tag?', 15, 'Stunden');
  es('tiere', 2, 'Wie groß kann eine Giraffe werden?', 5.5, 'Meter');
  es('tiere', 3, 'Wie viele Eier legt eine Bienenkönigin in der Hochsaison ungefähr pro Tag?', 2000, 'Eier');

  mc('reality', 1, 'In welcher Show lernen Promis vor Publikum Paartanz?', ['Let’s Dance', 'The Masked Singer', 'Das Supertalent', 'Promi Big Brother']);
  mc('reality', 1, 'Wie nennt man die Siegerin oder den Sieger im RTL-Dschungelcamp?', ['Dschungelkönigin bzw. Dschungelkönig', 'Dschungelstar', 'Buschchampion', 'Camp-Legende']);
  mc('reality', 2, 'Auf welchem Sender läuft „Das Sommerhaus der Stars“?', ['RTL', 'ProSieben', 'Sat.1', 'VOX']);
  mc('reality', 2, 'In welcher Sat.1-Show heiraten sich Paare, die sich vorher nie gesehen haben?', ['Hochzeit auf den ersten Blick', 'Bauer sucht Frau', 'Love Island', 'Ex on the Beach']);
  mc('reality', 3, 'Welche Band ging 2001 aus der zweiten Staffel von „Popstars“ hervor?', ['Bro’Sis', 'No Angels', 'Monrose', 'US5']);
  mc('reality', 3, 'Wer wurde 2004 erster Dschungelkönig?', ['Costa Cordalis', 'Daniel Küblböck', 'Werner Böhm', 'Mariella Ahrens']);
  tf('reality', 1, 'Bei „Germany’s Next Topmodel“ fällt oft der Satz „Ich habe heute leider kein Foto für dich“.', true);
  tf('reality', 3, 'Daniel Küblböck war Kandidat in der ersten Staffel des Dschungelcamps.', true);
  es('reality', 2, 'In welchem Jahr startete „Deutschland sucht den Superstar“?', 2002, '');

  mc('promis', 1, 'Welcher Fußballer hat den Spitznamen „CR7“?', ['Cristiano Ronaldo', 'Lionel Messi', 'Neymar', 'Kylian Mbappé']);
  mc('promis', 1, 'Mit welchem Fußballer ist Victoria Beckham verheiratet?', ['David Beckham', 'Wayne Rooney', 'Steven Gerrard', 'Frank Lampard']);
  mc('promis', 1, 'Wer moderiert „Wer wird Millionär?“?', ['Günther Jauch', 'Thomas Gottschalk', 'Jörg Pilawa', 'Frank Elstner']);
  mc('promis', 2, 'Wer spielte den SS-Offizier Hans Landa in „Inglourious Basterds“?', ['Christoph Waltz', 'Til Schweiger', 'Daniel Brühl', 'August Diehl']);
  mc('promis', 2, 'Wer spielte die Hauptrolle in „Pretty Woman“?', ['Julia Roberts', 'Meg Ryan', 'Sandra Bullock', 'Demi Moore']);
  mc('promis', 3, 'Wie heißt Elon Musks Raumfahrtunternehmen?', ['SpaceX', 'Blue Origin', 'Virgin Galactic', 'Rocket Lab']);
  tf('promis', 2, 'Helene Fischer wurde in Sibirien geboren.', true);
  tf('promis', 3, 'Heidi Klum stammt aus Bergisch Gladbach.', true);
  es('promis', 2, 'In welchem Jahr starb Prinzessin Diana?', 1997, '');
  es('promis', 3, 'Wie alt wurde Marilyn Monroe?', 36, 'Jahre');

  mc('hdr', 1, 'In welchem Berg wird der Eine Ring am Ende zerstört?', ['Schicksalsberg', 'Einsamer Berg', 'Caradhras', 'Wetterspitze']);
  mc('hdr', 2, 'Wie heißt das Schwert, das Bilbo später an Frodo weitergibt?', ['Stich', 'Glamdring', 'Orcrist', 'Andúril']);
  mc('hdr', 2, 'Wie heißt Aragorns große Liebe aus dem Elbenvolk?', ['Arwen', 'Galadriel', 'Éowyn', 'Tauriel']);
  mc('hdr', 2, 'Welche Farbe trägt Gandalf nach seiner Rückkehr aus Moria?', ['Weiß', 'Grau', 'Braun', 'Blau']);
  mc('hdr', 2, 'Wie hieß Gollum, bevor der Ring ihn veränderte?', ['Sméagol', 'Déagol', 'Gríma', 'Bolger']);
  mc('hdr', 3, 'Wie heißt das Gasthaus in Bree, in dem die Hobbits Streicher treffen?', ['Zum Tänzelnden Pony', 'Zum Grünen Drachen', 'Zum Goldenen Barsch', 'Zum Eberkopf']);
  tf('hdr', 2, 'Arwen ist die Tochter von Elrond.', true);
  es('hdr', 2, 'In welchem Jahr kam „Die Gefährten“ in die Kinos?', 2001, '');
  es('hdr', 3, 'Wie alt ist Aragorn ungefähr zur Zeit des Ringkriegs?', 87, 'Jahre');

  mc('hp', 1, 'Wer ist Schulleiter von Hogwarts, als Harry dort anfängt?', ['Albus Dumbledore', 'Severus Snape', 'Minerva McGonagall', 'Horace Slughorn']);
  mc('hp', 2, 'Wie heißt das Zaubererdorf in der Nähe von Hogwarts?', ['Hogsmeade', 'Godric’s Hollow', 'Little Whinging', 'Ottery St. Catchpole']);
  mc('hp', 2, 'In welcher Straße wohnen die Dursleys?', ['Ligusterweg', 'Winkelgasse', 'Nokturngasse', 'Grimmauldplatz']);
  mc('hp', 2, 'Wie heißt Voldemorts Schlange?', ['Nagini', 'Aragog', 'Fluffy', 'Norbert']);
  mc('hp', 2, 'Auf welcher Position spielt Harry Quidditch?', ['Sucher', 'Hüter', 'Treiber', 'Jäger']);
  mc('hp', 3, 'Wie heißt der Hippogreif, den Harry und Hermine retten?', ['Seidenschnabel', 'Fang', 'Norbert', 'Fluffy']);
  tf('hp', 2, 'Ron Weasley hat große Angst vor Spinnen.', true);
  es('hp', 2, 'In welchem Jahr kam der erste Harry-Potter-Film in die Kinos?', 2001, '');
  es('hp', 3, 'Wie viele Kinder haben Molly und Arthur Weasley?', 7, 'Kinder');

  /* ---------------- AUS CHATGPT-LIEFERUNG 2 (geprüft) ---------------- */
  mc('reality', 1, 'Welche Girlgroup ging aus der ersten deutschen Staffel von „Popstars“ hervor?', ['No Angels', 'Monrose', 'Queensberry', 'Bro’Sis']);
  mc('reality', 2, 'Auf welchem britischen Format basiert die deutsche Sendung „Let’s Dance“?', ['Strictly Come Dancing', 'The X Factor', 'Britain’s Got Talent', 'Dancing on Ice']);
  mc('reality', 3, 'Wer moderierte die erste deutsche Staffel von „Big Brother“ als Hauptmoderator?', ['Percy Hoven', 'Oliver Geissen', 'Jochen Schropp', 'Jürgen Milski']);
  es('reality', 3, 'In welchem Jahr startete die erste deutsche Staffel von „Popstars“?', 2000, '');
  mc('promis', 1, 'Wie heißt der Schauspieler, der Hannibal Lecter in „Das Schweigen der Lämmer“ spielte?', ['Anthony Hopkins', 'Al Pacino', 'Jack Nicholson', 'Gary Oldman']);
  mc('promis', 2, 'Welchen bürgerlichen Vornamen trägt der Musiker Sting?', ['Gordon', 'David', 'Robert', 'Michael']);
  mc('promis', 2, 'Wie lautet der Geburtsname von Freddie Mercury?', ['Farrokh Bulsara', 'Frederick Mercury', 'Farid Bulsara', 'Freddie Bukhara']);
  mc('promis', 3, 'Welche Schauspielerin spielte Clarice Starling in „Das Schweigen der Lämmer“?', ['Jodie Foster', 'Sigourney Weaver', 'Glenn Close', 'Michelle Pfeiffer']);
  es('promis', 2, 'In welchem Jahr wurde Freddie Mercury geboren?', 1946, '');
  es('promis', 3, 'Wie alt war James Dean, als er 1955 starb?', 24, 'Jahre');
  es('promis', 3, 'Wie viele Oscars gewann Daniel Day-Lewis als bester Hauptdarsteller?', 3, 'Oscars');
  es('hdr', 2, 'Wie viele der Ringe der Macht wurden den Elben gegeben?', 3, 'Ringe');
  es('hdr', 2, 'Wie viele der Ringe der Macht wurden den Menschen gegeben?', 9, 'Ringe');

  /* =================== NEUE KATEGORIEN (Stufe 2) =================== */

  /* ---------------- GEOGRAFIE ---------------- */
  mc('geo', 1, 'Wie heißt die Hauptstadt von Frankreich?', ['Paris', 'Lyon', 'Marseille', 'Nizza']);
  mc('geo', 1, 'Wie heißt die Hauptstadt von Spanien?', ['Madrid', 'Barcelona', 'Sevilla', 'Valencia']);
  mc('geo', 1, 'Welcher ist der größte Ozean der Erde?', ['Pazifik', 'Atlantik', 'Indischer Ozean', 'Arktischer Ozean']);
  mc('geo', 1, 'Auf welchem Kontinent liegt Ägypten?', ['Afrika', 'Asien', 'Europa', 'Australien']);
  mc('geo', 1, 'Welches ist flächenmäßig das größte Land der Erde?', ['Russland', 'Kanada', 'China', 'USA']);
  mc('geo', 1, 'Welches Meer liegt zwischen Europa und Afrika?', ['Mittelmeer', 'Nordsee', 'Rotes Meer', 'Schwarzes Meer']);
  mc('geo', 2, 'Wie heißt die Hauptstadt von Norwegen?', ['Oslo', 'Bergen', 'Stockholm', 'Kopenhagen']);
  mc('geo', 2, 'Wie heißt die Hauptstadt von Polen?', ['Warschau', 'Krakau', 'Danzig', 'Breslau']);
  mc('geo', 2, 'Welcher Fluss fließt durch Paris?', ['Seine', 'Loire', 'Rhône', 'Garonne']);
  mc('geo', 2, 'Welches ist die größte Insel der Welt?', ['Grönland', 'Borneo', 'Madagaskar', 'Neuguinea']);
  mc('geo', 2, 'Welches ist das flächenmäßig größte Land Südamerikas?', ['Brasilien', 'Argentinien', 'Peru', 'Kolumbien']);
  mc('geo', 2, 'Welche Wüste liegt in der Mongolei und im Norden Chinas?', ['Gobi', 'Sahara', 'Atacama', 'Kalahari']);
  mc('geo', 2, 'Wie heißt die Hauptstadt von Ägypten?', ['Kairo', 'Alexandria', 'Luxor', 'Gizeh']);
  mc('geo', 2, 'Welcher ist der höchste Berg Afrikas?', ['Kilimandscharo', 'Mount Kenya', 'Toubkal', 'Ruwenzori']);
  mc('geo', 2, 'Welcher Fluss führt weltweit am meisten Wasser?', ['Amazonas', 'Nil', 'Jangtsekiang', 'Kongo']);
  mc('geo', 3, 'Wie heißt die Hauptstadt von Neuseeland?', ['Wellington', 'Auckland', 'Christchurch', 'Queenstown']);
  mc('geo', 3, 'Wie heißt die Hauptstadt von Kasachstan?', ['Astana', 'Almaty', 'Taschkent', 'Bischkek']);
  mc('geo', 3, 'Welcher ist der tiefste See der Welt?', ['Baikalsee', 'Tanganjikasee', 'Kaspisches Meer', 'Oberer See']);
  mc('geo', 3, 'Welcher Staat ist vollständig von Südafrika umschlossen?', ['Lesotho', 'Eswatini', 'Botswana', 'Namibia']);
  mc('geo', 3, 'Wie heißt die Hauptstadt von Marokko?', ['Rabat', 'Casablanca', 'Marrakesch', 'Fès']);
  mc('geo', 3, 'Welcher ist der längste Fluss Europas?', ['Wolga', 'Donau', 'Rhein', 'Dnepr']);
  tf('geo', 1, 'Die Schweiz hat einen direkten Zugang zum Meer.', false);
  tf('geo', 1, 'Tokio ist die Hauptstadt von Japan.', true);
  tf('geo', 2, 'Der Nil fließt von Süden nach Norden.', true);
  tf('geo', 2, 'Der Bodensee grenzt an drei Länder.', true);
  tf('geo', 3, 'Island liegt auf zwei Kontinentalplatten.', true);
  es('geo', 1, 'Wie viele Millionen Menschen leben ungefähr in Deutschland?', 84, 'Mio.');
  es('geo', 2, 'Wie hoch ist der Mount Everest?', 8849, 'Meter');
  es('geo', 2, 'Wie viele Nachbarländer hat Deutschland?', 9, 'Länder');
  es('geo', 3, 'Wie viele Staaten gibt es in Afrika?', 54, 'Staaten');
  es('geo', 3, 'Durch wie viele Länder fließt die Donau?', 10, 'Länder');
  es('geo', 3, 'Wie lang ist der Rhein insgesamt?', 1233, 'km');
  es('geo', 3, 'Wie tief ist der Marianengraben ungefähr?', 11000, 'Meter');

  /* ---------------- SPORT ---------------- */
  mc('sport', 1, 'Wie viele Spieler einer Basketballmannschaft stehen gleichzeitig auf dem Feld?', ['5', '6', '7', '4']);
  mc('sport', 1, 'Welche Farbe hat das Trikot des Gesamtführenden der Tour de France?', ['Gelb', 'Grün', 'Rot', 'Weiß']);
  mc('sport', 1, 'Wie viele Löcher hat ein normaler Golfplatz?', ['18', '12', '9', '21']);
  mc('sport', 1, 'In welcher Sportart wurde Michael Schumacher Weltmeister?', ['Formel 1', 'Tennis', 'Skispringen', 'Boxen']);
  mc('sport', 1, 'Welche Sportart wird in Wimbledon gespielt?', ['Tennis', 'Golf', 'Cricket', 'Badminton']);
  mc('sport', 1, 'Wie heißt die höchste deutsche Fußballliga?', ['Bundesliga', 'Premier League', 'Oberliga', 'Champions League']);
  mc('sport', 2, 'Welches Land gewann die Fußball-WM 2014?', ['Deutschland', 'Argentinien', 'Brasilien', 'Spanien']);
  mc('sport', 2, 'Wo fanden die Olympischen Sommerspiele 2024 statt?', ['Paris', 'Los Angeles', 'Tokio', 'London']);
  mc('sport', 2, 'Wie viele Grand-Slam-Turniere gibt es im Tennis pro Jahr?', ['4', '3', '5', '6']);
  mc('sport', 2, 'Welcher Fußballer wurde „Der Kaiser“ genannt?', ['Franz Beckenbauer', 'Gerd Müller', 'Lothar Matthäus', 'Oliver Kahn']);
  mc('sport', 2, 'Wie viele Punkte gibt ein Touchdown im American Football?', ['6', '3', '7', '2']);
  mc('sport', 2, 'Welcher Boxer nannte sich selbst „The Greatest“?', ['Muhammad Ali', 'Mike Tyson', 'George Foreman', 'Joe Frazier']);
  mc('sport', 2, 'Wer hält den Weltrekord über 100 Meter der Männer?', ['Usain Bolt', 'Carl Lewis', 'Tyson Gay', 'Yohan Blake']);
  mc('sport', 2, 'In welcher Stadt steht der Signal Iduna Park?', ['Dortmund', 'Gelsenkirchen', 'München', 'Hamburg']);
  mc('sport', 3, 'Welches Land gewann 1930 die erste Fußball-WM?', ['Uruguay', 'Brasilien', 'Italien', 'Argentinien']);
  mc('sport', 3, 'Wie viele Spieler hat eine Rugby-Union-Mannschaft auf dem Feld?', ['15', '11', '13', '12']);
  mc('sport', 3, 'Wer gewann 2013 das rein deutsche Champions-League-Finale in Wembley?', ['FC Bayern München', 'Borussia Dortmund', 'Bayer Leverkusen', 'Schalke 04']);
  mc('sport', 3, 'Was ist beim Darts die höchste Punktzahl mit drei Pfeilen?', ['180', '150', '170', '200']);
  tf('sport', 1, 'Die Olympischen Sommerspiele finden normalerweise alle vier Jahre statt.', true);
  tf('sport', 2, 'Deutschland ist viermal Fußball-Weltmeister der Männer geworden.', true);
  tf('sport', 2, 'Tischtennis ist eine olympische Sportart.', true);
  tf('sport', 2, 'Beim Volleyball darf eine Mannschaft den Ball höchstens dreimal berühren, bevor er übers Netz muss (der Block zählt nicht mit).', true);
  tf('sport', 3, 'Ein Tennissatz kann mit 6:5 enden.', false);
  tf('sport', 3, 'Golf war schon vor 2016 einmal olympisch.', true);
  es('sport', 2, 'In welchem Jahr wurde Deutschland zum ersten Mal Fußball-Weltmeister?', 1954, '');
  es('sport', 2, 'Wie viele Minuten reine Spielzeit hat ein Eishockeyspiel?', 60, 'Minuten');
  es('sport', 2, 'Wie viele nummerierte Felder hat eine Dartscheibe?', 20, 'Felder');
  es('sport', 3, 'Wie hoch hängt ein Basketballkorb?', 305, 'cm');
  es('sport', 3, 'Wie breit ist ein Fußballtor?', 7.32, 'Meter');
  es('sport', 3, 'Wie viel wiegt eine Bowlingkugel höchstens?', 7.26, 'kg');

  /* ---------------- TECHNIK & INTERNET ---------------- */
  mc('tech', 1, 'Wofür steht „WWW“?', ['World Wide Web', 'World Web Window', 'Wide World Wireless', 'Web Wide World']);
  mc('tech', 1, 'Welche Firma stellt das iPhone her?', ['Apple', 'Samsung', 'Google', 'Nokia']);
  mc('tech', 1, 'Welches Zeichen steht in jeder E-Mail-Adresse?', ['@', '#', '&', '%']);
  mc('tech', 1, 'Welches Handy-Betriebssystem stammt von Google?', ['Android', 'iOS', 'Windows Phone', 'Symbian']);
  mc('tech', 1, 'Wer gründete Facebook?', ['Mark Zuckerberg', 'Jeff Bezos', 'Elon Musk', 'Bill Gates']);
  mc('tech', 2, 'Wer gründete Microsoft zusammen mit Paul Allen?', ['Bill Gates', 'Steve Jobs', 'Larry Page', 'Steve Wozniak']);
  mc('tech', 2, 'Wofür steht „USB“?', ['Universal Serial Bus', 'Universal System Board', 'Unified Serial Bridge', 'User Service Bus']);
  mc('tech', 2, 'Was ist RAM in einem Computer?', ['Arbeitsspeicher', 'Festplatte', 'Prozessor', 'Grafikkarte']);
  mc('tech', 2, 'Wie viele Bit hat ein Byte?', ['8', '4', '10', '16']);
  mc('tech', 2, 'In welchem Land wurde Nokia gegründet?', ['Finnland', 'Schweden', 'Norwegen', 'Dänemark']);
  mc('tech', 2, 'Mit welcher Sprache wird der Aufbau von Webseiten beschrieben?', ['HTML', 'Python', 'SQL', 'C++']);
  mc('tech', 2, 'Wofür steht das „S“ in „HTTPS“?', ['Secure', 'Server', 'Speed', 'Standard']);
  mc('tech', 2, 'Welche Firma brachte den Walkman heraus?', ['Sony', 'Philips', 'Panasonic', 'Grundig']);
  mc('tech', 2, 'Mit welchem Zahlensystem rechnen Computer intern?', ['Dualsystem', 'Dezimalsystem', 'Römische Zahlen', 'Zwölfersystem']);
  mc('tech', 3, 'Wer gilt als Erfinder des World Wide Web?', ['Tim Berners-Lee', 'Vint Cerf', 'Bill Gates', 'Alan Turing']);
  mc('tech', 3, 'Wofür steht „PDF“?', ['Portable Document Format', 'Printable Data File', 'Public Document Folder', 'Personal Digital Format']);
  mc('tech', 3, 'Was bedeutet die Abkürzung „CPU“?', ['Hauptprozessor', 'Bildschirm', 'Netzteil', 'Arbeitsspeicher']);
  tf('tech', 1, '„LOL“ steht für „Laughing out loud“.', true);
  tf('tech', 2, 'Amazon begann als Online-Buchhändler.', true);
  tf('tech', 2, 'Das Internet und das World Wide Web sind genau dasselbe.', false);
  tf('tech', 3, 'Bluetooth ist nach einem dänischen König benannt.', true);
  tf('tech', 3, '1947 wurde eine echte Motte in einem Computer gefunden und als „Bug“ dokumentiert.', true);
  es('tech', 2, 'In welchem Jahr erschien das erste iPhone?', 2007, '');
  es('tech', 2, 'In welchem Jahr wurde Google gegründet?', 1998, '');
  es('tech', 2, 'In welchem Jahr ging Facebook online?', 2004, '');
  es('tech', 2, 'Wie viele Zeichen durfte ein Tweet ursprünglich haben?', 140, 'Zeichen');
  es('tech', 3, 'Wie viele Zeichen passen in eine klassische SMS?', 160, 'Zeichen');
  es('tech', 3, 'In welchem Jahr wurde YouTube gegründet?', 2005, '');

  /* ---------------- 2000ER-NOSTALGIE ---------------- */
  mc('nostalgie', 1, 'Welches Nokia-Handy galt als praktisch unkaputtbar?', ['Nokia 3310', 'Nokia N95', 'Nokia Lumia 920', 'Nokia 8800']);
  mc('nostalgie', 1, 'Welchen Musikplayer brachte Apple 2001 heraus?', ['iPod', 'iPhone', 'iPad', 'iMac']);
  mc('nostalgie', 1, 'Welcher grüne Klingelton-Frosch stürmte 2005 die Charts?', ['Crazy Frog', 'Kermit', 'Pepe', 'Frogger']);
  mc('nostalgie', 1, 'Welche Nintendo-Konsole machte ab 2006 Bewegungssteuerung beliebt?', ['Wii', 'GameCube', 'Switch', 'Nintendo 64']);
  mc('nostalgie', 1, 'Wer moderierte „TV total“?', ['Stefan Raab', 'Oliver Pocher', 'Harald Schmidt', 'Anke Engelke']);
  mc('nostalgie', 2, 'Mit welchem Messenger konnte man Freunden einen „Nudge“ (Anstupser) schicken?', ['MSN Messenger', 'WhatsApp', 'Skype', 'Telegram']);
  mc('nostalgie', 2, 'Welches kleine Krokodil sang sich 2004/05 an die Spitze der Charts?', ['Schnappi', 'Kroko', 'Dino', 'Lacoste']);
  mc('nostalgie', 2, 'Welche Boyband sang 2000 „Bye Bye Bye“?', ['*NSYNC', 'Backstreet Boys', 'Westlife', 'Take That']);
  mc('nostalgie', 2, 'Wie hieß das deutsche soziale Netzwerk für Schüler in den 2000ern?', ['SchülerVZ', 'Myspace', 'Lokalisten', 'Xing']);
  mc('nostalgie', 2, 'Welche Serie über vier Freundinnen in New York lief von 1998 bis 2004?', ['Sex and the City', 'Gossip Girl', 'Girls', 'Desperate Housewives']);
  mc('nostalgie', 2, 'Welcher Sommerhit von 2002 stammt von Las Ketchup?', ['The Ketchup Song (Aserejé)', 'Macarena', 'Dragostea din tei', 'La Bamba']);
  mc('nostalgie', 2, 'Wie heißt der „Numa Numa“-Song von O-Zone aus dem Jahr 2004 eigentlich?', ['Dragostea din tei', 'Aserejé', 'Despacito', 'Mambo No. 5']);
  mc('nostalgie', 2, 'Welches Online-Rollenspiel erschien 2004 und wurde riesig erfolgreich?', ['World of Warcraft', 'Fortnite', 'League of Legends', 'Minecraft']);
  mc('nostalgie', 2, 'Welches soziale Netzwerk mit Musikprofilen war vor Facebook populär?', ['Myspace', 'TikTok', 'Instagram', 'Snapchat']);
  mc('nostalgie', 3, 'Welches flache Klapphandy von Motorola war Mitte der 2000er Kult?', ['Razr', 'StarTAC', 'Milestone', 'Moto G']);
  mc('nostalgie', 3, 'Wer war bei der Heim-WM 2006 Kapitän der deutschen Mannschaft?', ['Michael Ballack', 'Oliver Kahn', 'Philipp Lahm', 'Miroslav Klose']);
  mc('nostalgie', 3, 'Wie hieß das Löwen-Maskottchen der WM 2006?', ['Goleo VI', 'Footix', 'Zakumi', 'Fuleco']);
  mc('nostalgie', 3, 'Welcher Klingeltonanbieter warb mit Crazy Frog und Schnappi im Musikfernsehen?', ['Jamba', 'Zattoo', 'Musicload', 'Napster']);
  tf('nostalgie', 1, 'Die Fußball-WM 2006 fand in Deutschland statt.', true);
  tf('nostalgie', 2, 'Myspace wurde vor Facebook gegründet.', true);
  tf('nostalgie', 2, 'Auf dem Nokia 3310 konnte man Snake spielen.', true);
  tf('nostalgie', 2, 'Der klassische iPod wurde mit einem Klickrad bedient.', true);
  tf('nostalgie', 3, 'Die Wii kam in Europa vor der PlayStation 3 auf den Markt.', true);
  es('nostalgie', 2, 'In welchem Jahr kam der erste „Fluch der Karibik“-Film ins Kino?', 2003, '');
  es('nostalgie', 3, 'In welchem Jahr erschien Windows XP?', 2001, '');
  es('nostalgie', 3, 'Mit wie vielen Songs „in der Hosentasche“ warb Apple für den ersten iPod?', 1000, 'Songs');
  es('nostalgie', 3, 'Wie viel kostete eine SMS in Deutschland Anfang der 2000er meist?', 19, 'Cent');

  /* ---------------- SPRACHE & SPRICHWÖRTER ---------------- */
  mc('sprache', 1, 'Vervollständige: „Morgenstund hat …“', ['Gold im Mund', 'Brot im Mund', 'Kraft im Arm', 'Glück im Haus']);
  mc('sprache', 1, 'Vervollständige: „Wer zuletzt lacht, …“', ['lacht am besten', 'lacht allein', 'hat verloren', 'lacht zu spät']);
  mc('sprache', 1, 'Vervollständige: „Der Apfel fällt nicht weit vom …“', ['Stamm', 'Baum', 'Ast', 'Korb']);
  mc('sprache', 1, 'Vervollständige: „Ohne Fleiß kein …“', ['Preis', 'Schweiß', 'Reis', 'Fleisch']);
  mc('sprache', 1, 'Vervollständige: „Lügen haben kurze …“', ['Beine', 'Arme', 'Haare', 'Wege']);
  mc('sprache', 1, 'Vervollständige: „Wer anderen eine Grube gräbt, …“', ['fällt selbst hinein', 'hat Muskeln', 'findet Gold', 'braucht eine Schaufel']);
  mc('sprache', 2, 'Was bedeutet „jemandem einen Bären aufbinden“?', ['Jemanden anlügen', 'Jemandem helfen', 'Jemanden ärgern', 'Jemanden beschenken']);
  mc('sprache', 2, 'Was bedeutet „Tomaten auf den Augen haben“?', ['Etwas Offensichtliches nicht sehen', 'Müde sein', 'Verliebt sein', 'Weinen']);
  mc('sprache', 2, 'Was bedeutet „ins Gras beißen“?', ['Sterben', 'Hunger haben', 'Aufgeben', 'Picknicken']);
  mc('sprache', 2, 'Was bedeutet „die Katze im Sack kaufen“?', ['Etwas ungeprüft kaufen', 'Zu viel bezahlen', 'Ein Geheimnis verraten', 'Ein Haustier kaufen']);
  mc('sprache', 2, 'Was bedeutet „Schwein haben“?', ['Glück haben', 'Unordentlich sein', 'Viel essen', 'Pech haben']);
  mc('sprache', 2, 'Wie nennt man ein Wort mit gegenteiliger Bedeutung?', ['Antonym', 'Synonym', 'Homonym', 'Pseudonym']);
  mc('sprache', 2, 'Welches dieser Wörter ist ein Palindrom?', ['Rentner', 'Fenster', 'Sonne', 'Treppe']);
  mc('sprache', 2, 'Zu welcher Wortart gehört „schnell“?', ['Adjektiv', 'Verb', 'Substantiv', 'Präposition']);
  mc('sprache', 2, 'Was ist ein Anglizismus?', ['Ein aus dem Englischen übernommenes Wort', 'Ein englischer Dialekt', 'Ein Rechtschreibfehler', 'Ein Wort mit vielen Konsonanten']);
  mc('sprache', 3, 'Was bedeutet „Fersengeld geben“?', ['Fliehen', 'Bezahlen', 'Trinkgeld geben', 'Stolpern']);
  mc('sprache', 3, 'Was bedeutet „jemandem nicht das Wasser reichen können“?', ['Ihm unterlegen sein', 'Ihm nicht helfen wollen', 'Keinen Durst haben', 'Zu weit weg sein']);
  mc('sprache', 3, 'Wie nennt man ein Kurzwort aus Anfangsbuchstaben, das wie ein Wort gesprochen wird (z. B. „NATO“)?', ['Akronym', 'Antonym', 'Anagramm', 'Apostroph']);
  mc('sprache', 3, 'Was bedeutet „etwas auf dem Kerbholz haben“?', ['Etwas verbrochen haben', 'Viel Holz besitzen', 'Gut schnitzen können', 'Etwas vergessen haben']);
  tf('sprache', 1, '„Handy“ ist im Englischen das übliche Wort für Mobiltelefon.', false);
  tf('sprache', 2, 'Seit der Rechtschreibreform schreibt man „Schifffahrt“ mit drei f.', true);
  tf('sprache', 2, '„Sich mit fremden Federn schmücken“ bedeutet, sich fremde Leistungen zuzuschreiben.', true);
  tf('sprache', 3, '„Kindergarten“ ist auch im Englischen gebräuchlich.', true);
  es('sprache', 1, 'Wie viele Buchstaben hat das Alphabet ohne Umlaute und ß?', 26, 'Buchstaben');
  es('sprache', 2, 'Wie viele Amtssprachen hat die Schweiz?', 4, 'Sprachen');
  es('sprache', 3, 'Wie viele Buchstaben hat „Donaudampfschifffahrtsgesellschaft“?', 34, 'Buchstaben');
  es('sprache', 3, 'Wie viele Sprachen werden weltweit ungefähr gesprochen?', 7000, 'Sprachen');

  /* =================== SORTIERFRAGEN (Runde 3) ===================
     so(kategorie, schwierigkeit, 'Aufgabe', [['Erstes', Wert], ['Zweites', Wert], ...])
     Die Liste steht IN DER RICHTIGEN REIHENFOLGE, der Wert wird bei der Auflösung angezeigt. */
  so('film', 2, 'Sortiere nach Kinostart: der älteste zuerst', [['Der Pate', 1972], ['Star Wars', 1977], ['Titanic', 1997], ['Avatar', 2009]]);
  so('film', 2, 'Sortiere nach Kinostart: der älteste zuerst', [['Jurassic Park', 1993], ['Matrix', 1999], ['Inception', 2010], ['Barbie', 2023]]);
  so('musik', 2, 'Sortiere die Bands nach Gründungsjahr: die älteste zuerst', [['The Beatles', 1960], ['Queen', 1970], ['Nirvana', 1987], ['Tokio Hotel', 2001]]);
  so('gesch', 1, 'Sortiere die Ereignisse: das früheste zuerst', [['Kolumbus erreicht Amerika', 1492], ['Französische Revolution', 1789], ['Mondlandung', 1969], ['Mauerfall', 1989]]);
  so('gesch', 3, 'Sortiere die Ereignisse: das früheste zuerst', [['Gründung Roms (Sage)', '753 v. Chr.'], ['Kaiserkrönung Karls des Großen', 800], ['Gutenbergs Buchdruck', 'um 1450'], ['Luthers Thesen', 1517]]);
  so('gesch', 2, 'Sortiere die Bundeskanzler nach Amtsantritt: der erste zuerst', [['Konrad Adenauer', 1949], ['Willy Brandt', 1969], ['Helmut Kohl', 1982], ['Angela Merkel', 2005]]);
  so('wiss', 1, 'Sortiere nach Abstand zur Sonne: der nächste zuerst', [['Merkur', '1.'], ['Venus', '2.'], ['Erde', '3.'], ['Mars', '4.']]);
  so('wiss', 2, 'Sortiere nach Größe: der kleinste Planet zuerst', [['Merkur', '4.879 km'], ['Mars', '6.779 km'], ['Erde', '12.742 km'], ['Jupiter', '139.820 km']]);
  so('tiere', 1, 'Sortiere nach Gewicht: das leichteste zuerst', [['Kolibri', 'ca. 4 g'], ['Hauskatze', 'ca. 4 kg'], ['Löwe', 'ca. 190 kg'], ['Elefant', 'ca. 6 t']]);
  so('tiere', 2, 'Sortiere nach Höchstgeschwindigkeit: das langsamste zuerst', [['Weinbergschnecke', '0,005 km/h'], ['Mensch', 'ca. 44 km/h'], ['Rennpferd', 'ca. 70 km/h'], ['Gepard', 'ca. 100 km/h']]);
  so('geo', 2, 'Sortiere nach Fläche: das kleinste Land zuerst', [['Deutschland', '357.000 km²'], ['Frankreich', '552.000 km²'], ['Indien', '3,3 Mio. km²'], ['Russland', '17,1 Mio. km²']]);
  so('geo', 1, 'Sortiere die Berge nach Höhe: der niedrigste zuerst', [['Zugspitze', '2.962 m'], ['Mont Blanc', '4.806 m'], ['Kilimandscharo', '5.895 m'], ['Mount Everest', '8.849 m']]);
  so('geo', 2, 'Sortiere nach Einwohnern: die kleinste Stadt zuerst', [['Bonn', 'ca. 0,3 Mio.'], ['Frankfurt am Main', 'ca. 0,8 Mio.'], ['München', 'ca. 1,5 Mio.'], ['Berlin', 'ca. 3,8 Mio.']]);
  so('geo', 2, 'Sortiere die Flüsse nach Länge: der kürzeste zuerst', [['Main', '527 km'], ['Elbe', '1.094 km'], ['Rhein', '1.233 km'], ['Donau', '2.857 km']]);
  so('allg', 3, 'Sortiere die Mengen: die kleinste zuerst', [['Ein Dutzend', 12], ['Ein Schock', 60], ['Ein Gros', 144], ['Ein Tausend', 1000]]);
  so('gaming', 2, 'Sortiere die Konsolen nach Erscheinen: die älteste zuerst', [['Game Boy', 1989], ['PlayStation', 1994], ['Wii', 2006], ['Nintendo Switch', 2017]]);
  so('spiele', 2, 'Sortiere die Schachfiguren nach Wert: die schwächste zuerst', [['Bauer', '1 Punkt'], ['Springer', '3 Punkte'], ['Turm', '5 Punkte'], ['Dame', '9 Punkte']]);
  so('essen', 2, 'Sortiere nach Schärfe: das mildeste zuerst', [['Gemüsepaprika', 'mild'], ['Jalapeño', 'scharf'], ['Habanero', 'sehr scharf'], ['Carolina Reaper', 'extrem scharf']]);
  so('essen', 2, 'Sortiere nach Kalorien pro 100 g: das kalorienärmste zuerst', [['Gurke', 'ca. 15 kcal'], ['Banane', 'ca. 90 kcal'], ['Brot', 'ca. 250 kcal'], ['Butter', 'ca. 740 kcal']]);
  so('tech', 2, 'Sortiere nach Gründung: das älteste zuerst', [['Google', 1998], ['Facebook', 2004], ['YouTube', 2005], ['Instagram', 2010]]);
  so('tech', 1, 'Sortiere die Speichergrößen: die kleinste zuerst', [['Kilobyte', 'KB'], ['Megabyte', 'MB'], ['Gigabyte', 'GB'], ['Terabyte', 'TB']]);
  so('nostalgie', 2, 'Sortiere nach Erscheinen: das älteste zuerst', [['Nokia 3310', 2000], ['iPod', 2001], ['Wii', 2006], ['iPhone', 2007]]);
  so('sport', 2, 'Sortiere die Fußball-WM-Gastgeber nach Jahr: der früheste zuerst', [['Deutschland', 2006], ['Südafrika', 2010], ['Brasilien', 2014], ['Russland', 2018]]);
  so('sport', 3, 'Sortiere die Sommerspiele-Orte nach Jahr: der früheste zuerst', [['Peking', 2008], ['London', 2012], ['Rio de Janeiro', 2016], ['Tokio', '2021']]);
  so('promis', 2, 'Sortiere nach Geburtsjahr: der älteste Star zuerst', [['Elvis Presley', 1935], ['Madonna', 1958], ['Beyoncé', 1981], ['Billie Eilish', 2001]]);
  so('reality', 2, 'Sortiere nach dem Start der ersten deutschen Staffel: die älteste Show zuerst', [['Big Brother', 2000], ['DSDS', 2002], ['Dschungelcamp', 2004], ['Germany’s Next Topmodel', 2006]]);
  so('hp', 2, 'Sortiere die Bände in der richtigen Reihenfolge', [['Der Stein der Weisen', 'Band 1'], ['Die Kammer des Schreckens', 'Band 2'], ['Der Gefangene von Askaban', 'Band 3'], ['Der Feuerkelch', 'Band 4']]);
  so('hdr', 2, 'Sortiere die Filme nach Kinostart: der älteste zuerst', [['Die Gefährten', 2001], ['Die zwei Türme', 2002], ['Die Rückkehr des Königs', 2003], ['Der Hobbit: Eine unerwartete Reise', 2012]]);

  /* =================== NACHSCHUB 4 (Stufe 2.1) =================== */

  /* ---------------- BRETT- & KARTENSPIELE ---------------- */
  mc('spiele', 1, 'Bei welchem Kartenspiel sagt man „Mau“, wenn man nur noch eine Karte hat?', ['Mau-Mau', 'Skat', 'Rommé', 'Canasta']);
  mc('spiele', 1, 'Welche Farbe zieht beim Schach zuerst?', ['Weiß', 'Schwarz', 'Die Farbe, die ausgelost wird', 'Rot']);
  mc('spiele', 1, 'Bei welchem Spiel legt man aus Buchstabensteinen Wörter auf ein Brett?', ['Scrabble', 'Boggle', 'Tabu', 'Activity']);
  mc('spiele', 1, 'Bei welchem Spiel muss man Begriffe erklären, ohne bestimmte verbotene Wörter zu sagen?', ['Tabu', 'Activity', 'Pictionary', 'Wer bin ich?']);
  mc('spiele', 1, 'Wie viele Würfel braucht man für Kniffel?', ['5', '6', '4', '3']);
  mc('spiele', 1, 'Bei welchem Strategiespiel erobert man mit Armeen die Welt?', ['Risiko', 'Monopoly', 'Halma', 'Catan']);
  mc('spiele', 1, 'Bei welchem Kartenspiel versucht man, möglichst nah an 21 Punkte zu kommen?', ['Black Jack', 'Poker', 'Rommé', 'Canasta']);
  mc('spiele', 1, 'Wie heißt bei Rommé die Karte, die jede andere Karte ersetzen kann?', ['Joker', 'Ass', 'Bube', 'Trumpf']);
  mc('spiele', 1, 'Wie heißt bei Kniffel der Wurf mit fünf gleichen Würfeln?', ['Kniffel', 'Full House', 'Große Straße', 'Chance']);
  mc('spiele', 2, 'Welche dieser Kartenfarben gibt es im französischen Blatt NICHT?', ['Eichel', 'Herz', 'Karo', 'Pik']);
  mc('spiele', 2, 'Welche Karte ist beim Skat der höchste Trumpf?', ['Kreuz-Bube', 'Herz-Ass', 'Pik-Dame', 'Karo-König']);
  mc('spiele', 2, 'Wie viele Personen spielen eine normale Runde Skat?', ['3', '4', '2', '5']);
  mc('spiele', 2, 'In welchem Spiel gibt es Oberst von Gatow und Professor Bloom?', ['Cluedo', 'Scotland Yard', 'Risiko', 'Das verrückte Labyrinth']);
  mc('spiele', 2, 'In welchem Spiel jagen Detektive „Mister X“ durch London?', ['Scotland Yard', 'Cluedo', 'Sagaland', 'Risiko']);
  mc('spiele', 2, 'Welcher dieser Rohstoffe kommt im Grundspiel von „Catan“ NICHT vor?', ['Gold', 'Holz', 'Lehm', 'Erz']);
  mc('spiele', 2, 'Was ist beim Poker ein „Royal Flush“?', ['Zehn bis Ass in einer Farbe', 'Vier Asse', 'Fünf beliebige Karten einer Farbe', 'Zwei Paare']);
  mc('spiele', 3, 'Wie heißt beim Schach das Schlagen eines Bauern „im Vorbeigehen“?', ['En passant', 'Rochade', 'Gambit', 'Zugzwang']);
  mc('spiele', 3, 'Wie viele Augen zählen alle Karten beim Skat zusammen?', ['120', '100', '90', '140']);
  mc('spiele', 3, 'Wie heißt der bekannteste deutsche Preis für Brettspiele mit dem roten Pöppel-Logo?', ['Spiel des Jahres', 'Goldene Kamera', 'Würfel des Jahres', 'Brettspiel-Oscar']);
  tf('spiele', 1, 'Bei „Vier gewinnt“ zählen auch diagonale Reihen.', true);
  tf('spiele', 1, 'Bei „Mensch ärgere dich nicht“ darf man nach einer Sechs nochmal würfeln.', true);
  tf('spiele', 2, 'Beim Schach wird der König nie geschlagen, das Spiel endet vorher mit Schachmatt.', true);
  tf('spiele', 2, 'Doppelkopf wird mit zwei Kartensätzen gespielt.', true);
  tf('spiele', 2, 'Zu einem Skatblatt gehören die Sieben, die Acht und die Neun.', true);
  tf('spiele', 3, 'Scrabble wurde in Deutschland erfunden.', false);
  es('spiele', 2, 'Wie viele Karten bekommt jeder Spieler beim Skat?', 10, 'Karten');
  es('spiele', 3, 'In welchem Jahr erschien „Die Siedler von Catan“?', 1995, '');
  es('spiele', 3, 'Wie viele Felder hat die Laufbahn bei „Mensch ärgere dich nicht“ (ohne Start- und Zielfelder)?', 40, 'Felder');
  es('spiele', 3, 'Wie viele Buchstabensteine liegen bei der deutschen Scrabble-Ausgabe im Beutel?', 102, 'Steine');
  es('spiele', 3, 'Wie viele Karten hat ein Doppelkopfblatt?', 48, 'Karten');
  so('spiele', 2, 'Sortiere die Poker-Hände: die schwächste zuerst', [['Ein Paar', 'schwach'], ['Drilling', 'mittel'], ['Full House', 'stark'], ['Royal Flush', 'unschlagbar']]);
  so('spiele', 2, 'Sortiere nach Spielerzahl: das Spiel für die wenigsten zuerst', [['Schach', '2 Spieler'], ['Skat', '3 Spieler'], ['Doppelkopf', '4 Spieler'], ['Werwölfe vom Düsterwald', '8 bis 18 Spieler']]);

  /* ---------------- GAMING ---------------- */
  mc('gaming', 1, 'Wie heißt der Held der „Zelda“-Spiele?', ['Link', 'Zelda', 'Ganon', 'Epona']);
  mc('gaming', 1, 'In welchem Battle-Royale-Spiel baut man blitzschnell Wände und Rampen?', ['Fortnite', 'PUBG', 'Apex Legends', 'Call of Duty: Warzone']);
  mc('gaming', 1, 'Welches Unternehmen stellt die PlayStation her?', ['Sony', 'Microsoft', 'Nintendo', 'Sega']);
  mc('gaming', 1, 'Welche Farbe hat Luigis Mütze?', ['Grün', 'Rot', 'Blau', 'Gelb']);
  mc('gaming', 1, 'Wie heißt der Bösewicht, der in den Mario-Spielen die Prinzessin entführt?', ['Bowser', 'Wario', 'Donkey Kong', 'Ganon']);
  mc('gaming', 1, 'In welchem Spiel verteidigen sich Pflanzen gegen Zombies?', ['Plants vs. Zombies', 'Minecraft', 'Fortnite', 'The Sims']);
  mc('gaming', 2, 'Wie heißt Sonics fliegender Fuchs-Freund?', ['Tails', 'Knuckles', 'Amy', 'Shadow']);
  mc('gaming', 2, 'In welcher Spielereihe ist „Master Chief“ der Held?', ['Halo', 'Destiny', 'Gears of War', 'Doom']);
  mc('gaming', 2, 'Wie nennt man die Verräter in „Among Us“?', ['Impostor', 'Crewmate', 'Saboteur', 'Spion']);
  mc('gaming', 2, 'Wer erfand Super Mario?', ['Shigeru Miyamoto', 'Hideo Kojima', 'Satoru Iwata', 'Yuji Naka']);
  mc('gaming', 3, 'Wie heißt die Währung in „Animal Crossing“?', ['Sternis', 'Rubine', 'Münzen', 'Gil']);
  mc('gaming', 3, 'In welcher Spielereihe liegt die Unterwasserstadt Rapture?', ['BioShock', 'Fallout', 'Half-Life', 'Prey']);
  mc('gaming', 3, 'Wie heißt der stumme Held von „Half-Life“?', ['Gordon Freeman', 'Master Chief', 'Isaac Clarke', 'Marcus Fenix']);
  mc('gaming', 3, 'Wie heißt die Hauptfigur der „Metal Gear Solid“-Reihe?', ['Solid Snake', 'Revolver Ocelot', 'Gordon Freeman', 'Marcus Fenix']);
  tf('gaming', 1, 'Pikachu ist ein Elektro-Pokémon.', true);
  tf('gaming', 1, 'In „Minecraft“ explodieren Creeper.', true);
  tf('gaming', 2, 'Die erste Xbox erschien vor der PlayStation 2.', false);
  tf('gaming', 2, 'Der erste Game Boy hatte ein Farbdisplay.', false);
  es('gaming', 2, 'Wie viele Spieler starten in einer klassischen Fortnite-Battle-Royale-Runde?', 100, 'Spieler');
  es('gaming', 2, 'In welchem Jahr erschien die PlayStation 5?', 2020, '');
  es('gaming', 3, 'In welchem Jahr erschien das Arcade-Spiel „Pong“?', 1972, '');
  so('gaming', 2, 'Sortiere nach Erscheinen: das älteste Spiel zuerst', [['Pong', 1972], ['Pac-Man', 1980], ['Tetris', 1984], ['Minecraft', 2011]]);
  so('gaming', 1, 'Sortiere die PlayStations nach Erscheinen: die älteste zuerst', [['PlayStation', 1994], ['PlayStation 2', 2000], ['PlayStation 4', 2013], ['PlayStation 5', 2020]]);

  /* ---------------- SPORT ---------------- */
  mc('sport', 1, 'Wie viele Spieler einer Volleyballmannschaft stehen auf dem Feld?', ['6', '5', '7', '11']);
  mc('sport', 1, 'Wie heißt das Endspiel der American-Football-Liga NFL?', ['Super Bowl', 'World Series', 'Stanley Cup', 'Final Four']);
  mc('sport', 1, 'In welcher Sportart wurde Dirk Nowitzki weltberühmt?', ['Basketball', 'Handball', 'Tennis', 'Eishockey']);
  mc('sport', 1, 'Welcher Verein ist deutscher Rekordmeister im Fußball?', ['FC Bayern München', 'Borussia Dortmund', '1. FC Nürnberg', 'Hamburger SV']);
  mc('sport', 2, 'Welcher Deutsche gewann 1985 mit 17 Jahren Wimbledon?', ['Boris Becker', 'Michael Stich', 'Alexander Zverev', 'Tommy Haas']);
  mc('sport', 2, 'Welche deutsche Tennisspielerin gewann 22 Grand-Slam-Titel im Einzel?', ['Steffi Graf', 'Angelique Kerber', 'Anke Huber', 'Andrea Petković']);
  mc('sport', 2, 'In welcher Stadt fanden die Olympischen Sommerspiele 1972 statt?', ['München', 'Berlin', 'Rom', 'Montreal']);
  mc('sport', 2, 'Wie lang ist ein olympisches Schwimmbecken?', ['50 Meter', '25 Meter', '100 Meter', '33 Meter']);
  mc('sport', 2, 'Wie nennt man es im Golf, wenn der Ball mit einem einzigen Schlag ins Loch geht?', ['Hole-in-One', 'Birdie', 'Eagle', 'Bogey']);
  mc('sport', 3, 'Wie viele Runden dauert ein WM-Boxkampf der Profis höchstens?', ['12', '10', '15', '8']);
  mc('sport', 3, 'Welches Trikot trägt der beste Bergfahrer der Tour de France?', ['Das gepunktete Trikot', 'Das grüne Trikot', 'Das gelbe Trikot', 'Das weiße Trikot']);
  tf('sport', 1, 'Ein Marathon ist länger als 40 Kilometer.', true);
  tf('sport', 1, 'Die Fußball-Europameisterschaft 2024 fand in Deutschland statt.', true);
  tf('sport', 2, 'Im Tennis sagt man zu null Punkten auch „Love“.', true);
  es('sport', 2, 'Wie viele Spieler einer Handballmannschaft stehen inklusive Torwart auf dem Feld?', 7, 'Spieler');
  es('sport', 2, 'In welchem Jahr fanden die ersten Olympischen Spiele der Neuzeit statt?', 1896, '');
  es('sport', 3, 'Wie lang ist ein Fußballfeld nach FIFA-Empfehlung für internationale Spiele?', 105, 'Meter');
  so('sport', 1, 'Sortiere die Laufstrecken: die kürzeste zuerst', [['Sprint', '100 m'], ['Mittelstrecke', '1.500 m'], ['Halbmarathon', '21,1 km'], ['Marathon', '42,2 km']]);
  so('sport', 2, 'Sortiere die Bälle nach Größe: der kleinste zuerst', [['Tischtennisball', '4 cm'], ['Golfball', '4,3 cm'], ['Tennisball', 'ca. 6,7 cm'], ['Fußball', 'ca. 22 cm']]);

  /* ---------------- TECHNIK & INTERNET ---------------- */
  mc('tech', 1, 'Wie heißt der Sprachassistent von Apple?', ['Siri', 'Alexa', 'Cortana', 'Bixby']);
  mc('tech', 1, 'Welches Unternehmen steckt hinter dem Sprachassistenten Alexa?', ['Amazon', 'Google', 'Apple', 'Microsoft']);
  mc('tech', 1, 'Mit welcher Tastenkombination kopiert man unter Windows markierten Text?', ['Strg + C', 'Strg + V', 'Strg + X', 'Strg + Z']);
  mc('tech', 1, 'Wie heißt Twitter seit 2023?', ['X', 'Threads', 'Bluesky', 'Tweetly']);
  mc('tech', 1, 'Wer gründete Apple zusammen mit Steve Wozniak?', ['Steve Jobs', 'Bill Gates', 'Jeff Bezos', 'Larry Page']);
  mc('tech', 2, 'Wofür steht „WLAN“?', ['Wireless Local Area Network', 'World Link Access Network', 'Wide Line Area Network', 'Web Local Access Node']);
  mc('tech', 2, 'Wofür steht „GPS“?', ['Global Positioning System', 'General Phone Service', 'Global Power Supply', 'Ground Position Scanner']);
  mc('tech', 2, 'In welcher Einheit wird die Taktfrequenz eines Prozessors angegeben?', ['Hertz', 'Watt', 'Byte', 'Volt']);
  mc('tech', 2, 'Was ist „Phishing“?', ['Betrügerisches Abgreifen von Zugangsdaten', 'Eine Angel-App', 'Ein Virenscanner', 'Das Komprimieren von Dateien']);
  mc('tech', 3, 'Welche Firma brachte 1971 mit dem 4004 den ersten kommerziellen Mikroprozessor heraus?', ['Intel', 'IBM', 'AMD', 'Apple']);
  tf('tech', 1, 'Ein QR-Code kann eine Internetadresse enthalten.', true);
  tf('tech', 1, 'Ein Megabyte ist größer als ein Gigabyte.', false);
  tf('tech', 3, 'Das iPhone war das erste Handy mit Touchscreen.', false);
  es('tech', 2, 'In welchem Jahr kam das erste iPad heraus?', 2010, '');
  es('tech', 3, 'In welchem Jahr wurde die erste E-Mail verschickt?', 1971, '');
  so('tech', 2, 'Sortiere nach Markteinführung: das älteste zuerst', [['Walkman', 1979], ['CD', 1982], ['DVD', 1996], ['Blu-ray', 2006]]);

  /* ---------------- 2000ER-NOSTALGIE ---------------- */
  mc('nostalgie', 1, 'Womit schaute man in den 2000ern Filme von der Scheibe?', ['DVD-Player', 'Kassettenrekorder', 'Plattenspieler', 'Diaprojektor']);
  mc('nostalgie', 1, 'Welche Nintendo-Konsole mit zwei Bildschirmen erschien 2004?', ['Nintendo DS', 'Game Boy Color', 'Wii U', 'Virtual Boy']);
  mc('nostalgie', 1, 'Welche Sängerin landete 2003 mit „Crazy in Love“ einen Welthit?', ['Beyoncé', 'Rihanna', 'Shakira', 'Christina Aguilera']);
  mc('nostalgie', 1, 'In welchem Pixar-Film von 2007 träumt eine Ratte davon, Koch zu werden?', ['Ratatouille', 'Findet Nemo', 'Cars', 'Oben']);
  mc('nostalgie', 2, 'Mit welchen Kreiseln wurden ab 2002 auf Schulhöfen Duelle ausgetragen?', ['Beyblades', 'Jo-Jos', 'Tamagotchis', 'Pogs']);
  mc('nostalgie', 2, 'Welcher Rapper hatte 2003 mit „In da Club“ einen Welthit?', ['50 Cent', 'Eminem', 'Nelly', 'Jay-Z']);
  mc('nostalgie', 2, 'In welcher Show ab 2006 konnten Kandidaten gegen Stefan Raab antreten?', ['Schlag den Raab', 'TV total', 'Wok-WM', 'Bundesvision Song Contest']);
  mc('nostalgie', 2, 'Welche Serie über reiche Teenager in Kalifornien lief ab 2003?', ['O.C., California', 'One Tree Hill', 'Gossip Girl', 'Gilmore Girls']);
  mc('nostalgie', 2, 'Welche Girlgroup sang 2001 „Daylight in Your Eyes“?', ['No Angels', 'Monrose', 'Tic Tac Toe', 'Sugababes']);
  mc('nostalgie', 3, 'Wer gewann 2006 die erste Staffel von „Germany’s Next Topmodel“?', ['Lena Gercke', 'Barbara Meier', 'Sara Nuru', 'Lena Meyer-Landrut']);
  mc('nostalgie', 3, 'Welche Band sang zur WM 2006 „’54, ’74, ’90, 2006“?', ['Sportfreunde Stiller', 'Die Fantastischen Vier', 'Revolverheld', 'Silbermond']);
  mc('nostalgie', 3, 'Welcher Messenger hatte eine Blume als Logo und machte „Uh-oh“?', ['ICQ', 'MSN Messenger', 'AIM', 'Skype']);
  tf('nostalgie', 1, 'In den 2000ern konnte man Klingeltöne per SMS bestellen.', true);
  tf('nostalgie', 3, 'Der iPod nano kam 2005 auf den Markt.', true);
  es('nostalgie', 2, 'In welchem Jahr erschien der erste „Shrek“-Film?', 2001, '');
  es('nostalgie', 3, 'In welchem Jahr kam die PlayStation 2 in Europa heraus?', 2000, '');
  es('nostalgie', 3, 'Wie viele Megapixel hatte die Kamera des ersten iPhones?', 2, 'Megapixel');
  so('nostalgie', 2, 'Sortiere nach Start: das älteste zuerst', [['MSN Messenger', 1999], ['Myspace', 2003], ['YouTube', 2005], ['WhatsApp', 2009]]);

  /* ---------------- SPRACHE & SPRICHWÖRTER ---------------- */
  mc('sprache', 1, 'Vervollständige: „Übung macht den …“', ['Meister', 'Sieger', 'Lehrer', 'Profi']);
  mc('sprache', 1, 'Vervollständige: „Reden ist Silber, Schweigen ist …“', ['Gold', 'Bronze', 'Platin', 'Diamant']);
  mc('sprache', 1, 'Vervollständige: „Wer nicht wagt, der nicht …“', ['gewinnt', 'verliert', 'lacht', 'lebt']);
  mc('sprache', 1, 'Vervollständige: „Aller guten Dinge sind …“', ['drei', 'zwei', 'vier', 'sieben']);
  mc('sprache', 1, 'Was wünscht man mit „Hals- und Beinbruch!“?', ['Viel Glück', 'Gute Besserung', 'Vorsicht', 'Gute Nacht']);
  mc('sprache', 1, 'Welches dieser Wörter ist ein Substantiv?', ['Freude', 'freuen', 'fröhlich', 'froh']);
  mc('sprache', 2, 'Was bedeutet „jemandem auf den Keks gehen“?', ['Jemanden nerven', 'Jemanden einladen', 'Jemanden trösten', 'Jemandem etwas wegessen']);
  mc('sprache', 2, 'Was bedeutet „den Nagel auf den Kopf treffen“?', ['Genau das Richtige sagen', 'Sich verletzen', 'Etwas reparieren', 'Wütend werden']);
  mc('sprache', 2, 'Was bedeutet „etwas durch die Blume sagen“?', ['Etwas vorsichtig andeuten', 'Ein Kompliment machen', 'Laut schimpfen', 'Etwas verschenken']);
  mc('sprache', 2, 'Was bedeutet „ein Brett vor dem Kopf haben“?', ['Etwas nicht verstehen', 'Kopfschmerzen haben', 'Sehr stur sein', 'Viel arbeiten']);
  mc('sprache', 2, 'Was bedeutet „jemandem reinen Wein einschenken“?', ['Ihm die Wahrheit sagen', 'Ihn betrunken machen', 'Ihn bewirten', 'Ihn belügen']);
  mc('sprache', 2, 'Was bedeutet „Perlen vor die Säue werfen“?', ['Etwas Wertvolles an jemanden geben, der es nicht schätzt', 'Geld verschwenden', 'Tiere füttern', 'Schmuck verlieren']);
  mc('sprache', 3, 'Wie nennt man ein Wort aus den umgestellten Buchstaben eines anderen (z. B. „Lampe“ – „Ampel“)?', ['Anagramm', 'Palindrom', 'Akronym', 'Homonym']);
  tf('sprache', 2, '„Kummerspeck“ ist Gewicht, das man sich aus Frust angefuttert hat.', true);
  tf('sprache', 3, 'Den Begriff „Kindergarten“ prägte der Pädagoge Friedrich Fröbel.', true);
  es('sprache', 1, 'Wie viele Fälle hat die deutsche Grammatik?', 4, 'Fälle');
  es('sprache', 3, 'Wie viele Buchstaben hat das Wort „Rhabarberbarbara“?', 16, 'Buchstaben');
  so('sprache', 3, 'Sortiere die Zahlen: die kleinste zuerst', [['Million', '10⁶'], ['Milliarde', '10⁹'], ['Billion', '10¹²'], ['Billiarde', '10¹⁵']]);

  /* ---------------- REALITY-TV ---------------- */
  mc('reality', 1, 'In welcher Show singen Promis versteckt in großen Kostümen?', ['The Masked Singer', 'The Voice of Germany', 'Let’s Dance', 'Das Supertalent']);
  mc('reality', 2, 'In welcher Show leben Singles in einer Villa und müssen Paare bilden?', ['Love Island', 'Bauer sucht Frau', 'Der Bachelor', 'Hochzeit auf den ersten Blick']);
  mc('reality', 2, 'Wer saß von der ersten Staffel an in der Jury von „Das Supertalent“?', ['Dieter Bohlen', 'Bruce Darnell', 'Joachim Llambi', 'Heidi Klum']);
  tf('reality', 1, '„Bauer sucht Frau“ läuft auf RTL.', true);
  tf('reality', 2, 'Pietro Lombardi hat eine Staffel von „DSDS“ gewonnen.', true);

  /* ---------------- PROMIS ---------------- */
  mc('promis', 1, 'Mit wem bildet Klaas Heufer-Umlauf ein bekanntes Moderations-Duo?', ['Joko Winterscheidt', 'Stefan Raab', 'Jan Böhmermann', 'Olli Schulz']);
  mc('promis', 2, 'Welcher Hollywoodstar ist mit der Anwältin Amal verheiratet?', ['George Clooney', 'Brad Pitt', 'Matt Damon', 'Ben Affleck']);
  mc('promis', 2, 'Wer spielte Lara Croft im Kinofilm von 2001?', ['Angelina Jolie', 'Alicia Vikander', 'Milla Jovovich', 'Megan Fox']);
  tf('promis', 1, 'Dwayne „The Rock“ Johnson war früher Wrestler.', true);
  tf('promis', 1, 'Helene Fischer und Florian Silbereisen waren ein Paar.', true);
  es('promis', 2, 'Wie alt wurde Elvis Presley?', 42, 'Jahre');
  es('promis', 3, 'In welchem Jahr wurde Thomas Gottschalk geboren?', 1950, '');

  /* ---------------- GEOGRAFIE ---------------- */
  mc('geo', 1, 'Wie heißt das höchste Gebirge der Welt?', ['Himalaya', 'Alpen', 'Anden', 'Rocky Mountains']);
  mc('geo', 2, 'Wie heißt die Hauptstadt von Portugal?', ['Lissabon', 'Porto', 'Faro', 'Coimbra']);
  mc('geo', 2, 'Welcher Fluss fließt durch Wien?', ['Donau', 'Rhein', 'Inn', 'Elbe']);
  mc('geo', 2, 'Wie heißt die Hauptstadt von Irland?', ['Dublin', 'Cork', 'Belfast', 'Galway']);
  mc('geo', 2, 'Wie heißt die Hauptstadt von Island?', ['Reykjavík', 'Akureyri', 'Oslo', 'Tórshavn']);
  mc('geo', 3, 'Welches Land hat die meisten Einwohner Afrikas?', ['Nigeria', 'Äthiopien', 'Ägypten', 'Südafrika']);
  tf('geo', 2, 'Grönland gehört zum Königreich Dänemark.', true);
  tf('geo', 3, 'Mexiko-Stadt liegt höher als 2.000 Meter über dem Meer.', true);
  es('geo', 2, 'Wie viele Bundesländer hat Österreich?', 9, 'Bundesländer');
  es('geo', 3, 'Wie hoch ist der Brocken im Harz?', 1141, 'Meter');
  so('geo', 2, 'Sortiere die Kontinente nach Fläche: der kleinste zuerst', [['Australien', '8,6 Mio. km²'], ['Europa', '10,5 Mio. km²'], ['Nordamerika', '24,7 Mio. km²'], ['Asien', '44,6 Mio. km²']]);

  /* ---------------- WEITERE KATEGORIEN ---------------- */
  mc('allg', 1, 'Wie viele Seiten hat ein Sechseck?', ['6', '5', '8', '7']);
  mc('allg', 2, 'Welches Metall ist der Hauptbestandteil von Stahl?', ['Eisen', 'Kupfer', 'Aluminium', 'Zink']);
  mc('allg', 2, 'Welches Tier ist auf der deutschen 1-Euro-Münze zu sehen?', ['Adler', 'Löwe', 'Eule', 'Bär']);
  tf('allg', 3, 'Ein Jahr hat 52 volle Wochen und noch ein oder zwei Tage.', true);
  es('allg', 2, 'Wie viele Minuten hat ein Tag?', 1440, 'Minuten');

  mc('film', 1, 'Wie heißt der Cowboy in „Toy Story“?', ['Woody', 'Buzz', 'Jessie', 'Rex']);
  mc('film', 1, 'In welchem Film von 1975 terrorisiert ein Hai einen Badeort?', ['Der weiße Hai', 'Deep Blue Sea', 'Meg', 'Open Water']);
  mc('film', 2, 'In welcher Stadt lebt Batman?', ['Gotham City', 'Metropolis', 'Star City', 'Central City']);
  tf('film', 1, '„Der König der Löwen“ wurde 2019 neu verfilmt.', true);
  es('film', 2, 'Wie viele Episoden hat die Star-Wars-Hauptreihe (Episode I bis …)?', 9, 'Episoden');

  mc('musik', 1, 'Wer sang „Thriller“?', ['Michael Jackson', 'Prince', 'Lionel Richie', 'Stevie Wonder']);
  mc('musik', 2, 'Welche Band spielte „Smoke on the Water“?', ['Deep Purple', 'Led Zeppelin', 'AC/DC', 'Black Sabbath']);
  mc('musik', 2, 'Welches Stück ist die Hymne der Europäischen Union?', ['Ode an die Freude', 'Die Moldau', 'Bolero', 'Kleine Nachtmusik']);
  tf('musik', 2, 'Die Band „Die Ärzte“ stammt aus Berlin.', true);
  es('musik', 2, 'In welchem Jahr starb Elvis Presley?', 1977, '');

  mc('wiss', 1, 'Wie viele Beine hat ein Insekt?', ['6', '8', '4', '10']);
  mc('wiss', 1, 'Welcher Planet hat die auffälligsten Ringe?', ['Saturn', 'Jupiter', 'Mars', 'Venus']);
  mc('wiss', 2, 'Wie heißt das ungeladene Teilchen im Atomkern?', ['Neutron', 'Proton', 'Elektron', 'Photon']);
  tf('wiss', 1, 'Licht ist schneller als Schall.', true);
  es('wiss', 3, 'Bei wie viel Grad Celsius schmilzt Eisen ungefähr?', 1538, '°C');

  mc('gesch', 2, 'Wer flog 1961 als erster Mensch ins Weltall?', ['Juri Gagarin', 'Neil Armstrong', 'John Glenn', 'Alan Shepard']);
  mc('gesch', 2, 'Wie hieß der letzte deutsche Kaiser?', ['Wilhelm II.', 'Friedrich III.', 'Wilhelm I.', 'Ludwig II.']);
  tf('gesch', 2, 'Die Chinesische Mauer wurde innerhalb eines einzigen Jahrhunderts gebaut.', false);
  es('gesch', 2, 'In welchem Jahr endete der Erste Weltkrieg?', 1918, '');

  mc('essen', 1, 'Aus welchem Land stammen Tacos?', ['Mexiko', 'Spanien', 'Argentinien', 'USA']);
  mc('essen', 2, 'Was ist Prosecco?', ['Ein italienischer Schaumwein', 'Ein Käse', 'Eine Nudelsorte', 'Ein Schinken']);
  tf('essen', 1, 'Die Brezel ist ein typisches Gebäck aus Süddeutschland.', true);
  es('essen', 3, 'Bei wie viel Grad Celsius kocht Wasser auf dem Gipfel der Zugspitze ungefähr?', 90, '°C');

  mc('tiere', 1, 'Welches Tier baut Dämme in Flüssen?', ['Biber', 'Otter', 'Bisamratte', 'Nutria']);
  mc('tiere', 2, 'Welches ist im Sturzflug das schnellste Tier der Welt?', ['Wanderfalke', 'Gepard', 'Steinadler', 'Mauersegler']);
  tf('tiere', 2, 'Schweine schwitzen genauso wie Menschen.', false);
  es('tiere', 3, 'Wie alt kann ein Grönlandwal werden?', 200, 'Jahre');

  mc('hdr', 1, 'Welcher Zauberer verrät Gandalf und verbündet sich mit Sauron?', ['Saruman', 'Radagast', 'Alatar', 'Pallando']);
  mc('hdr', 2, 'Wie heißt die Elbenherrin von Lothlórien?', ['Galadriel', 'Arwen', 'Lúthien', 'Tauriel']);
  mc('hdr', 2, 'Wie nennt man die neun Ringgeister auch?', ['Nazgûl', 'Uruk-hai', 'Balrogs', 'Ents']);

  mc('hp', 2, 'Mit welchem Zauberspruch entwaffnet man einen Gegner?', ['Expelliarmus', 'Stupor', 'Alohomora', 'Lumos']);
  mc('hp', 3, 'Wie heißt Dumbledores Phönix?', ['Fawkes', 'Hedwig', 'Seidenschnabel', 'Krummbein']);
  es('hp', 2, 'In welchem Jahr kam der letzte Harry-Potter-Film in die Kinos?', 2011, '');

  /* =================== NACHSCHUB 5 (Schwerpunkt Schätzen & Sortieren) =================== */
  so('allg', 1, 'Sortiere die Münzen nach Wert: die kleinste zuerst', [['1 Cent', '0,01 €'], ['10 Cent', '0,10 €'], ['50 Cent', '0,50 €'], ['2 Euro', '2,00 €']]);
  so('musik', 1, 'Sortiere die Instrumente nach Größe: das kleinste zuerst', [['Piccoloflöte', 'ca. 32 cm'], ['Geige', 'ca. 60 cm'], ['Cello', 'ca. 120 cm'], ['Kontrabass', 'ca. 190 cm']]);
  so('film', 2, 'Sortiere die Pixar-Filme nach Kinostart: der älteste zuerst', [['Toy Story', 1995], ['Findet Nemo', 2003], ['Oben', 2009], ['Alles steht Kopf', 2015]]);
  so('wiss', 1, 'Sortiere die Längeneinheiten: die kleinste zuerst', [['Millimeter', 'mm'], ['Zentimeter', 'cm'], ['Meter', 'm'], ['Kilometer', 'km']]);
  so('gesch', 2, 'Sortiere die Epochen: die früheste zuerst', [['Antike', 'bis ca. 500'], ['Mittelalter', 'ca. 500–1500'], ['Renaissance', 'ca. 1400–1600'], ['Industrialisierung', 'ab ca. 1800']]);
  so('essen', 1, 'Sortiere nach Gewicht: das leichteste zuerst', [['Erbse', 'ca. 0,2 g'], ['Erdbeere', 'ca. 15 g'], ['Apfel', 'ca. 150 g'], ['Wassermelone', 'ca. 5 kg']]);
  so('tiere', 1, 'Sortiere nach Lebenserwartung: das kürzeste Leben zuerst', [['Eintagsfliege', 'Stunden bis Tage'], ['Hamster', '2–3 Jahre'], ['Hund', 'ca. 12 Jahre'], ['Riesenschildkröte', 'über 100 Jahre']]);
  so('hp', 2, 'Sortiere die Bände: der früheste zuerst', [['Der Feuerkelch', 'Band 4'], ['Der Orden des Phönix', 'Band 5'], ['Der Halbblutprinz', 'Band 6'], ['Die Heiligtümer des Todes', 'Band 7']]);
  so('hdr', 3, 'Sortiere nach Alter zu Beginn der Reise (Buch): der jüngste zuerst', [['Pippin', '28 Jahre'], ['Frodo', '50 Jahre'], ['Aragorn', '87 Jahre'], ['Gandalf', 'über 2.000 Jahre']]);
  so('nostalgie', 3, 'Sortiere die Handys nach Erscheinen: das älteste zuerst', [['Nokia 3310', 2000], ['Motorola Razr V3', 2004], ['iPhone', 2007], ['Samsung Galaxy S', 2010]]);
  so('reality', 2, 'Sortiere nach Start der deutschen Version: die älteste Show zuerst', [['Bauer sucht Frau', 2005], ['Let’s Dance', 2006], ['The Voice of Germany', 2011], ['The Masked Singer', 2019]]);

  es('allg', 2, 'Wie viele Kanten hat ein Würfel?', 12, 'Kanten');
  es('film', 2, 'In welchem Jahr kam „Findet Nemo“ ins Kino?', 2003, '');
  es('film', 3, 'Wie lang ist „Titanic“ (1997)?', 194, 'Minuten');
  es('musik', 3, 'Wie viele Nummer-eins-Hits hatten die Beatles in den US-Charts?', 20, 'Hits');
  es('wiss', 2, 'Wie viele Monde hat der Mars?', 2, 'Monde');
  es('wiss', 2, 'Wie viele Zähne hat ein vollständiges Milchgebiss?', 20, 'Zähne');
  es('gesch', 3, 'In welchem Jahr wurde Martin Luther King ermordet?', 1968, '');
  es('essen', 2, 'Wie viele Kilokalorien hat eine mittelgroße Banane ungefähr?', 100, 'kcal');
  es('tiere', 3, 'Wie oft kann das Herz eines Kolibris maximal pro Minute schlagen?', 1200, 'Schläge');
  es('geo', 2, 'Wie viele Millionen Menschen leben ungefähr in Hamburg?', 1.9, 'Mio.');
  es('sport', 1, 'Wie lang ist eine Runde auf der Stadion-Laufbahn (Innenbahn)?', 400, 'Meter');
  es('tech', 2, 'In welchem Jahr erschien WhatsApp?', 2009, '');
  es('gaming', 2, 'Wie viele verschiedene Steinformen gibt es im klassischen Tetris?', 7, 'Formen');

  mc('sprache', 1, 'Was bedeutet „ins Fettnäpfchen treten“?', ['Sich ungeschickt blamieren', 'Zu viel essen', 'Ausrutschen', 'Geld verlieren']);
  mc('sprache', 2, 'Was bedeutet „die Kuh vom Eis holen“?', ['Ein Problem lösen', 'Ein Tier retten', 'Etwas Gefährliches tun', 'Zu spät kommen']);
  mc('sprache', 2, 'Was bedeutet „die Flinte ins Korn werfen“?', ['Aufgeben', 'Jagen gehen', 'Ernten', 'Streit anfangen']);
  mc('sprache', 3, 'Was bedeutet „Eulen nach Athen tragen“?', ['Etwas Überflüssiges tun', 'Eine weite Reise machen', 'Weisheit verbreiten', 'Etwas schmuggeln']);
  tf('sprache', 2, '„Bank“ hat zwei Bedeutungen: Sitzbank und Geldinstitut.', true);

  mc('tech', 1, 'Wofür steht die Abkürzung „KI“?', ['Künstliche Intelligenz', 'Kabellose Internetverbindung', 'Kodierte Information', 'Kontrollierte Installation']);
  mc('tech', 1, 'Was ist Bluetooth?', ['Eine Funktechnik für kurze Entfernungen', 'Eine Zahnpasta-Marke', 'Ein Betriebssystem', 'Ein Bildschirmtyp']);
  mc('tech', 2, 'Zu welchem Konzern gehört Instagram?', ['Meta', 'Google', 'Microsoft', 'ByteDance']);
  tf('tech', 1, 'Ein Router verbindet Geräte im Heimnetz mit dem Internet.', true);

  mc('nostalgie', 1, 'Wie heißt der gelbe Schwamm, der in einer Ananas unter dem Meer wohnt?', ['SpongeBob Schwammkopf', 'Patrick Star', 'Thaddäus Tentakel', 'Mr. Krabs']);
  mc('nostalgie', 2, 'Mit welchem Song war Shakira 2006 überall zu hören?', ['Hips Don’t Lie', 'Waka Waka', 'Whenever, Wherever', 'Chantaje']);
  tf('nostalgie', 3, '„Matrix Reloaded“ und „Matrix Revolutions“ kamen beide 2003 ins Kino.', true);

  tf('reality', 1, '„Das Supertalent“ läuft auf RTL.', true);

  mc('gaming', 1, 'In welcher Spielereihe fahren Nintendo-Figuren Kart-Rennen?', ['Mario Kart', 'Need for Speed', 'Gran Turismo', 'Crash Bandicoot']);
  mc('gaming', 1, 'Wie heißt der Gorilla aus den Nintendo-Spielen?', ['Donkey Kong', 'King Kong', 'Diddy Kong', 'Bowser']);
  mc('gaming', 2, 'In welcher Spielereihe ist Geralt von Riva die Hauptfigur?', ['The Witcher', 'Dark Souls', 'Skyrim', 'Dragon Age']);
  mc('gaming', 3, 'Welches Pokémon hat die Nummer 1 im Pokédex?', ['Bisasam', 'Pikachu', 'Glumanda', 'Mew']);
  tf('gaming', 1, 'Fortnite kann man kostenlos spielen.', true);

  mc('hp', 2, 'Welches Getränk trinken die Schüler gern in Hogsmeade?', ['Butterbier', 'Kürbissaft', 'Feuerwhisky', 'Honigmet']);
  mc('hp', 2, 'Wie heißt Hagrids dreiköpfiger Hund?', ['Fluffy', 'Fang', 'Norbert', 'Seidenschnabel']);
  mc('hp', 2, 'Wer tötet Albus Dumbledore?', ['Severus Snape', 'Draco Malfoy', 'Bellatrix Lestrange', 'Lord Voldemort']);

  mc('hdr', 1, 'Wie heißt der Drache im „Hobbit“?', ['Smaug', 'Glaurung', 'Ancalagon', 'Scatha']);

  mc('spiele', 1, 'Was muss man bei UNO tun, wenn man keine passende Karte hat?', ['Eine Karte ziehen', 'Eine Runde aussetzen', 'Alle Karten abgeben', 'Neu mischen']);
  tf('spiele', 1, 'Beim Schach hat jede Seite zu Beginn zwei Läufer.', true);

  mc('sport', 2, 'In welcher Disziplin gibt es den „Fosbury-Flop“?', ['Hochsprung', 'Weitsprung', 'Stabhochsprung', 'Turmspringen']);
  mc('sport', 2, 'Wie viele Gewinnsätze braucht ein Herr in einem Grand-Slam-Match?', ['3', '2', '4', '5']);
  tf('sport', 1, 'Beim Basketball zählt ein Treffer von jenseits der Dreierlinie drei Punkte.', true);

  mc('geo', 2, 'Welche Stadt ist Sitz der Schweizer Regierung?', ['Bern', 'Zürich', 'Genf', 'Basel']);
  mc('geo', 3, 'Welcher ist der größte See, der komplett in Deutschland liegt?', ['Müritz', 'Chiemsee', 'Starnberger See', 'Steinhuder Meer']);
  tf('geo', 2, 'Die Donau mündet ins Schwarze Meer.', true);

  mc('promis', 2, 'Mit wem ist Heidi Klum seit 2019 verheiratet?', ['Tom Kaulitz', 'Bill Kaulitz', 'Seal', 'Vito Schnabel']);
  mc('promis', 2, 'Wer spielte den Joker im Film „Joker“ von 2019?', ['Joaquin Phoenix', 'Heath Ledger', 'Jared Leto', 'Jack Nicholson']);
  tf('promis', 2, 'Til Schweiger spielte im „Tatort“ einen Kommissar.', true);

  /* =================== AUS CHATGPT-LIEFERUNG 3 (geprüft: 124 von 200 übernommen) =================== */
  mc('allg', 1, 'Wie nennt man einen Winkel, der größer als 90 Grad und kleiner als 180 Grad ist?', ['Stumpfer Winkel', 'Spitzer Winkel', 'Rechter Winkel', 'Vollwinkel']);
  mc('allg', 2, 'Welches dieser Länder gehört nicht zu den nordischen Ländern?', ['Estland', 'Norwegen', 'Schweden', 'Dänemark']);
  mc('allg', 1, 'Was bedeutet ein blaues Verkehrsschild mit einem weißen „P“?', ['Parkplatz', 'Parkverbot', 'Fußgängerzone', 'Einbahnstraße']);
  mc('allg', 2, 'Wie heißt die Maßeinheit für die elektrische Stromstärke?', ['Ampere', 'Volt', 'Watt', 'Ohm']);
  tf('allg', 2, 'Der Äquator teilt die Erde in eine Nord- und eine Südhalbkugel.', true);
  tf('allg', 2, 'Ein Quadrat ist immer auch ein Rechteck.', true);
  tf('allg', 3, 'Die Flagge Dänemarks gilt als eine der ältesten noch verwendeten Nationalflaggen.', true);
  es('allg', 3, 'Wie viele Nullen hat eine Billion im deutschen Zahlensystem?', 12, 'Nullen');
  mc('allg', 1, 'Wie nennt man die erwachsene weibliche Form eines Hirsches?', ['Hirschkuh', 'Reh', 'Geiß', 'Stute']);
  mc('film', 1, 'Wie heißt der Roboter in „Star Wars“, der oft mit C-3PO unterwegs ist?', ['R2-D2', 'BB-8', 'K-2SO', 'IG-11']);
  mc('film', 3, 'Welcher Regisseur drehte „Goodfellas“?', ['Martin Scorsese', 'Francis Ford Coppola', 'Brian De Palma', 'Stanley Kubrick']);
  tf('film', 2, 'Der Film „Forrest Gump“ erschien erstmals 1994.', true);
  tf('film', 3, '„Blade Runner“ basiert auf einem Roman von Philip K. Dick.', true);
  es('film', 2, 'In welchem Jahr erschien der erste „Der Pate“-Film?', 1972, '');
  so('film', 2, 'Ordne die Science-Fiction-Filme nach Kinostart: der älteste zuerst', [['E.T.', 1982], ['Jurassic Park', 1993], ['Matrix', 1999], ['Avatar', 2009]]);
  mc('musik', 1, 'Welches Instrument gehört typischerweise zu einem Schlagzeug?', ['Snare Drum', 'Oboe', 'Fagott', 'Mandoline']);
  mc('musik', 2, 'Welche Band veröffentlichte das Album „Rumours“?', ['Fleetwood Mac', 'The Eagles', 'ABBA', 'The Clash']);
  mc('musik', 2, 'Wer sang den Hit „Like a Prayer“?', ['Madonna', 'Cyndi Lauper', 'Whitney Houston', 'Tina Turner']);
  mc('musik', 2, 'Welche deutsche Band veröffentlichte „Tage wie diese“?', ['Die Toten Hosen', 'Die Ärzte', 'Revolverheld', 'Silbermond']);
  tf('musik', 1, 'Bob Marley wurde auf Jamaika geboren.', true);
  tf('musik', 2, 'Das Album „The Joshua Tree“ stammt von U2.', true);
  tf('musik', 3, 'Claude Debussy komponierte „Clair de Lune“.', true);
  so('musik', 2, 'Sortiere die Alben nach Veröffentlichung: das älteste zuerst', [['Abbey Road', 1969], ['The Dark Side of the Moon', 1973], ['Nevermind', 1991], ['Back to Black', 2006]]);
  mc('wiss', 2, 'Welches Vitamin ist besonders wichtig für die Blutgerinnung?', ['Vitamin K', 'Vitamin C', 'Vitamin B1', 'Vitamin D']);
  mc('wiss', 2, 'Wie nennt man Tiere, die sowohl Pflanzen als auch Fleisch fressen?', ['Allesfresser', 'Pflanzenfresser', 'Fleischfresser', 'Aasfresser']);
  mc('wiss', 1, 'Wie heißt die kleinste Einheit eines lebenden Organismus?', ['Zelle', 'Atom', 'Gewebe', 'Organ']);
  tf('wiss', 1, 'Der menschliche Körper besitzt zwei Nieren.', true);
  tf('wiss', 2, 'Schwarze Löcher können Licht nicht wieder entkommen lassen, sobald es den Ereignishorizont überschritten hat.', true);
  tf('wiss', 3, 'Ein erwachsener Mensch besitzt normalerweise mehr als 600 Muskeln.', true);
  mc('gesch', 2, 'Welche antike Stadt gilt als Geburtsort der Olympischen Spiele?', ['Olympia', 'Athen', 'Sparta', 'Korinth']);
  mc('gesch', 3, 'Welcher englische König unterzeichnete 1215 die Magna Carta?', ['Johann Ohneland', 'Richard Löwenherz', 'Heinrich VIII.', 'Eduard III.']);
  tf('gesch', 2, 'Die DDR trat 1955 dem Warschauer Pakt bei.', true);
  tf('gesch', 3, 'Die Schlacht bei Waterloo fand 1815 statt.', true);
  es('gesch', 3, 'In welchem Jahr wurde die Bastille in Paris gestürmt?', 1789, '');
  mc('essen', 1, 'Welche Zutat macht ein klassisches Pesto alla Genovese grün?', ['Basilikum', 'Petersilie', 'Spinat', 'Rucola']);
  mc('essen', 2, 'Aus welcher Milch wird traditioneller Roquefort hergestellt?', ['Schafsmilch', 'Kuhmilch', 'Ziegenmilch', 'Büffelmilch']);
  mc('essen', 2, 'Was ist die Hauptzutat von Polenta?', ['Maisgrieß', 'Weizengrieß', 'Kartoffelstärke', 'Reismehl']);
  mc('essen', 3, 'Welche französische Soße gehört zu den fünf klassischen Grundsoßen?', ['Velouté', 'Pesto', 'Tzatziki', 'Guacamole']);
  mc('essen', 2, 'Welches Gewürz wird aus den getrockneten Narben einer Krokusart gewonnen?', ['Safran', 'Kurkuma', 'Muskat', 'Kardamom']);
  tf('essen', 1, 'Couscous wird traditionell aus Hartweizengrieß hergestellt.', true);
  tf('essen', 2, 'Parmesan ist von Natur aus laktosefrei beziehungsweise enthält nur noch Spuren.', true);
  tf('essen', 3, 'Wasabi aus dem Handel besteht häufig nicht ausschließlich aus echtem Wasabi.', true);
  es('essen', 2, 'Wie viele Milliliter fasst ein deutscher Esslöffel als Küchenmaß ungefähr?', 15, 'ml');
  mc('essen', 1, 'Welche Frucht ist die Grundlage von klassischem Cider?', ['Apfel', 'Birne', 'Traube', 'Pflaume']);
  mc('spiele', 2, 'Welche Farbe hat beim klassischen Roulette die Null?', ['Grün', 'Rot', 'Schwarz', 'Blau']);
  mc('spiele', 3, 'Wie nennt man beim Bridge die Ansage, die den Vertrag festlegt?', ['Reizung', 'Stich', 'Trumpfzwang', 'Abwurf']);
  tf('spiele', 1, 'Beim klassischen Schach stehen zu Beginn acht Bauern pro Seite auf dem Brett.', true);
  tf('spiele', 2, 'Bei Backgammon würfelt man mit zwei Würfeln.', true);
  tf('spiele', 3, 'Beim Doppelkopf gibt es zwei Kreuz-Damen als sogenannte Alten.', true);
  es('spiele', 2, 'Wie viele Steine hat jeder Spieler zu Beginn einer Dame-Partie auf einem 8×8-Brett?', 12, 'Steine');
  mc('gaming', 2, 'Wie heißt die Hauptfigur der „Assassin’s Creed“-Reihe im ersten Spiel?', ['Altaïr Ibn-La’Ahad', 'Ezio Auditore', 'Bayek', 'Eivor']);
  mc('gaming', 2, 'In welchem Spiel erkundet man die Insel Vvardenfell?', ['The Elder Scrolls III: Morrowind', 'Skyrim', 'Oblivion', 'Fallout 3']);
  mc('gaming', 3, 'Wie heißt die künstliche Intelligenz in „Portal“?', ['GLaDOS', 'Cortana', 'EDI', 'SHODAN']);
  mc('gaming', 2, 'Welches Spiel machte den Satz „The cake is a lie“ bekannt?', ['Portal', 'Half-Life 2', 'BioShock', 'Doom']);
  tf('gaming', 1, 'In „Super Mario“ kann Mario durch einen Pilz größer werden.', true);
  tf('gaming', 2, '„Red Dead Redemption 2“ spielt größtenteils im Jahr 1899.', true);
  tf('gaming', 3, '„Elden Ring“ wurde von FromSoftware entwickelt.', true);
  es('gaming', 2, 'In welchem Jahr erschien „The Legend of Zelda: Ocarina of Time“ erstmals?', 1998, '');
  mc('tiere', 1, 'Welches Tier ist für seinen schwarz-weißen Streifenlook bekannt?', ['Zebra', 'Okapi', 'Tapir', 'Hyäne']);
  mc('tiere', 2, 'Wie nennt man die Wissenschaft von Insekten?', ['Entomologie', 'Ornithologie', 'Ichthyologie', 'Herpetologie']);
  mc('tiere', 3, 'Welcher Hai gilt als größte heute lebende Haiart?', ['Walhai', 'Weißer Hai', 'Hammerhai', 'Tigerhai']);
  mc('tiere', 2, 'Wie nennt man eine Gruppe Wölfe?', ['Rudel', 'Herde', 'Schwarm', 'Kolonie']);
  tf('tiere', 3, 'Koalas schlafen häufig bis zu etwa 20 Stunden am Tag.', true);
  es('tiere', 3, 'Wie viele Halswirbel hat eine Giraffe normalerweise?', 7, 'Wirbel');
  mc('reality', 2, 'Welcher Sender zeigte die erste deutsche Staffel von „Big Brother“?', ['RTL II', 'ProSieben', 'Sat.1', 'VOX']);
  mc('reality', 1, 'Wie heißt die Realityshow, in der Promis in einem Haus unter Kamerabeobachtung leben?', ['Promi Big Brother', 'Bares für Rares', 'Wer wird Millionär?', 'Kitchen Impossible']);
  tf('reality', 1, 'Bei „The Voice of Germany“ gibt es sogenannte Blind Auditions.', true);
  tf('reality', 2, '„Love Island“ ist ursprünglich ein britisches Reality-TV-Format.', true);
  tf('reality', 1, '„The Amazing Race“ ist ein Wettbewerbsformat, bei dem Teams reisen und Aufgaben lösen.', true);
  es('reality', 2, 'In welchem Jahr startete die deutsche Version von „The Voice of Germany“?', 2011, '');
  es('reality', 3, 'Wie viele Juroren sitzen bei den klassischen Blind Auditions von „The Voice of Germany“ üblicherweise auf den Drehstühlen?', 4, 'Coaches');
  mc('promis', 1, 'Welcher Schauspieler spielte den Zauberer Gandalf in der „Herr der Ringe“-Filmtrilogie?', ['Ian McKellen', 'Patrick Stewart', 'Michael Gambon', 'Jeremy Irons']);
  mc('promis', 2, 'Wie heißt die Sängerin mit dem Spitznamen „Material Girl“?', ['Madonna', 'Cher', 'Cyndi Lauper', 'Lady Gaga']);
  mc('promis', 3, 'Welche Schauspielerin gewann für „La La Land“ den Oscar als beste Hauptdarstellerin?', ['Emma Stone', 'Natalie Portman', 'Jennifer Lawrence', 'Brie Larson']);
  tf('promis', 2, 'Adele stammt aus Großbritannien.', true);
  es('promis', 2, 'In welchem Jahr wurde Cher geboren?', 1946, '');
  es('promis', 3, 'Wie viele Oscars gewann der Schauspieler Jack Nicholson insgesamt?', 3, 'Oscars');
  so('promis', 2, 'Sortiere die Schauspieler nach Geburtsjahr: der älteste zuerst', [['Morgan Freeman', 1937], ['Al Pacino', 1940], ['Robert De Niro', 1943], ['Tom Hanks', 1956]]);
  mc('promis', 1, 'Welche Sängerin veröffentlichte den Hit „Umbrella“?', ['Rihanna', 'Shakira', 'Adele', 'Katy Perry']);
  mc('geo', 1, 'Welcher Fluss fließt durch Rom?', ['Tiber', 'Arno', 'Po', 'Ebro']);
  mc('geo', 2, 'Welches Land hat die Hauptstadt Ljubljana?', ['Slowenien', 'Slowakei', 'Kroatien', 'Serbien']);
  mc('geo', 2, 'Auf welchem Kontinent liegt die Atacama-Wüste?', ['Südamerika', 'Afrika', 'Asien', 'Australien']);
  mc('geo', 3, 'Welcher See ist flächenmäßig der größte Süßwassersee der Welt?', ['Oberer See', 'Victoriasee', 'Baikalsee', 'Tanganjikasee']);
  mc('geo', 2, 'Welche Meerenge trennt Großbritannien vom europäischen Festland?', ['Ärmelkanal', 'Straße von Gibraltar', 'Bosporus', 'Skagerrak']);
  es('geo', 2, 'Wie viele Kantone hat die Schweiz?', 26, 'Kantone');
  so('geo', 2, 'Sortiere die Länder nach Fläche: das kleinste zuerst', [['Belgien', 'ca. 30.500 km²'], ['Deutschland', 'ca. 357.000 km²'], ['Spanien', 'ca. 506.000 km²'], ['Frankreich', 'ca. 551.000 km²']]);
  tf('sport', 1, 'Beim Tennis wird ein Satz häufig mit mindestens sechs gewonnenen Spielen entschieden.', true);
  tf('sport', 2, 'Ein Biathlon kombiniert Skilanglauf und Schießen.', true);
  so('sport', 2, 'Sortiere die Fußball-Weltmeisterschaften nach Austragungsjahr: die früheste zuerst', [['Italien', 1990], ['Frankreich', 1998], ['Südafrika', 2010], ['Brasilien', 2014]]);
  mc('sport', 1, 'In welcher Sportart wird der Ryder Cup ausgetragen?', ['Golf', 'Tennis', 'Rugby', 'Cricket']);
  mc('tech', 2, 'Welche Technologie wird für kontaktloses Bezahlen über kurze Distanz häufig genutzt?', ['NFC', 'VHS', 'DSL', 'GPS']);
  mc('tech', 2, 'Welches Unternehmen entwickelte den Webbrowser Firefox?', ['Mozilla', 'Oracle', 'Adobe', 'IBM']);
  mc('tech', 2, 'Was bezeichnet man als „Cloud“ im IT-Kontext?', ['Internetbasierte Speicherung und Dienste', 'Ein lokales Kabel', 'Eine Grafikkarte', 'Ein Bildschirmfilter']);
  tf('tech', 1, 'Eine SSD besitzt keine beweglichen mechanischen Teile wie eine klassische Festplatte.', true);
  tf('tech', 3, 'IPv6-Adressen bestehen aus 128 Bit.', true);
  es('tech', 2, 'In welchem Jahr wurde Wikipedia gegründet?', 2001, '');
  so('tech', 2, 'Sortiere die Mobilfunkgenerationen: die älteste zuerst', [['2G', '1990er'], ['3G', '2000er'], ['4G', '2010er'], ['5G', 'ab 2019']]);
  mc('tech', 1, 'Welche Taste löscht auf einer üblichen PC-Tastatur das Zeichen links vom Cursor?', ['Backspace', 'Shift', 'Tab', 'Esc']);
  mc('nostalgie', 1, 'Welche virtuelle Haustier-Konsole war in den 1990ern und 2000ern beliebt?', ['Tamagotchi', 'Game Gear', 'Discman', 'Walkman']);
  tf('nostalgie', 3, 'Das soziale Netzwerk StudiVZ startete in Deutschland 2005.', true);
  es('nostalgie', 3, 'Wie viele Staffeln hatte die US-Serie „Lost“ insgesamt?', 6, 'Staffeln');
  so('nostalgie', 2, 'Sortiere die Geräte nach Markteinführung: das älteste zuerst', [['PlayStation 2', 2000], ['Xbox', 2001], ['Nintendo DS', 2004], ['Wii', 2006]]);
  mc('nostalgie', 1, 'Welche Plattform war vor allem für kurze Statusmeldungen und „Pokes“ bekannt?', ['Facebook', 'Spotify', 'Netflix', 'Dropbox']);
  mc('sprache', 2, 'Was ist ein Palindrom?', ['Ein Wort oder Satz, der vorwärts und rückwärts gleich gelesen werden kann', 'Ein Wort mit mehreren Bedeutungen', 'Ein zusammengesetztes Hauptwort', 'Ein Fremdwort ohne Übersetzung']);
  mc('sprache', 2, 'Welches Wort ist ein Synonym für „beharrlich“?', ['Hartnäckig', 'Zufällig', 'Flüchtig', 'Gleichgültig']);
  mc('sprache', 3, 'Wie nennt man ein Wort, das den Klang eines Geräusches nachahmt?', ['Onomatopoesie', 'Metapher', 'Hyperbel', 'Ironie']);
  mc('sprache', 2, 'Was bedeutet „jemandem den Kopf waschen“?', ['Jemanden deutlich zurechtweisen', 'Jemandem die Haare schneiden', 'Jemanden beruhigen', 'Jemanden loben']);
  tf('sprache', 1, '„Eitel“ kann bedeuten, dass jemand sehr auf sein Äußeres bedacht ist.', true);
  tf('sprache', 2, 'Ein Oxymoron verbindet zwei Begriffe, die sich scheinbar widersprechen.', true);
  tf('sprache', 3, '„Das Gleiche“ und „dasselbe“ bedeuten sprachlich immer exakt dasselbe.', false);
  es('sprache', 2, 'Wie viele Silben hat das Wort „Schokolade“?', 4, 'Silben');
  mc('hdr', 2, 'Wie heißt die Hauptstadt von Rohan?', ['Edoras', 'Minas Tirith', 'Osgiliath', 'Bruchtal']);
  mc('hdr', 2, 'Welcher Gegenstand leuchtet blau, wenn Orks in der Nähe sind?', ['Stich', 'Andúril', 'Glamdring', 'Narsil']);
  mc('hdr', 3, 'Wie heißt Saurons Festung in Mordor?', ['Barad-dûr', 'Orthanc', 'Minas Morgul', 'Helms Klamm']);
  tf('hdr', 2, 'Boromir gehört zur Gemeinschaft des Ringes.', true);
  tf('hdr', 3, 'Im Buch „Der Hobbit“ wird Bilbo von Gandalf begleitet.', true);
  tf('hdr', 2, 'Die Gemeinschaft verlässt Bruchtal am 25. Dezember des Jahres 3018.', true);
  mc('hp', 2, 'Welches Haus hat einen Dachs als Wappentier?', ['Hufflepuff', 'Gryffindor', 'Ravenclaw', 'Slytherin']);
  mc('hp', 2, 'Wie heißt der Zauber, mit dem Türen geöffnet werden?', ['Alohomora', 'Lumos', 'Nox', 'Accio']);
  mc('hp', 3, 'Welcher Drache tritt im ersten Durchgang des Trimagischen Turniers gegen Harry an?', ['Ungarischer Hornschwanz', 'Chinesischer Feuerball', 'Schwedischer Kurzschnäuzler', 'Gemeiner Walisischer Grünling']);
  tf('hp', 3, 'Der Elderstab ist eines der Heiligtümer des Todes.', true);
  es('hp', 3, 'Wie viele Prüfungen muss Harry im Trimagischen Turnier bestehen?', 3, 'Aufgaben');
  so('hp', 2, 'Sortiere die ersten vier Harry-Potter-Filme nach Kinostart: der älteste zuerst', [['Der Stein der Weisen', 2001], ['Die Kammer des Schreckens', 2002], ['Der Gefangene von Askaban', 2004], ['Der Feuerkelch', 2005]]);

  /* =================== SCHWERE FRAGEN (Profi-Niveau) =================== */
  mc('allg', 3, 'Wie heißt die Hauptstadt von Myanmar?', ['Naypyidaw', 'Yangon', 'Mandalay', 'Bagan']);
  mc('allg', 3, 'Welches Land hat als einziges eine Nationalflagge, die weder rechteckig noch quadratisch ist?', ['Nepal', 'Bhutan', 'Schweiz', 'Vatikanstadt']);
  mc('allg', 3, 'Welche Farbe hat ein Flugschreiber („Black Box“) tatsächlich?', ['Orange', 'Schwarz', 'Silber', 'Rot']);
  tf('allg', 3, 'Der Eiffelturm ist im Sommer einige Zentimeter höher als im Winter.', true);
  es('allg', 3, 'Wie viele farbige Felder hat ein klassischer Zauberwürfel (3 × 3 × 3) insgesamt?', 54, 'Felder');
  es('allg', 3, 'Wie viele Amtssprachen hat die Europäische Union?', 24, 'Sprachen');

  mc('film', 3, 'Welcher Film gewann 1929 als erster den Oscar als bester Film?', ['Wings (Flügel aus Stahl)', 'Casablanca', 'Vom Winde verweht', 'Metropolis']);
  mc('film', 3, 'Welches Wort flüstert Charles Foster Kane in „Citizen Kane“ als Letztes?', ['Rosebud', 'Xanadu', 'Mother', 'Kane']);
  mc('film', 3, 'In welchem Film fällt der Satz „Ich glaube, das ist der Beginn einer wunderbaren Freundschaft“?', ['Casablanca', 'Vom Winde verweht', 'Der dritte Mann', 'Frühstück bei Tiffany']);
  mc('film', 3, 'Wer komponierte die Filmmusik zu „Gladiator“ und „Inception“?', ['Hans Zimmer', 'John Williams', 'Howard Shore', 'James Horner']);
  mc('film', 2, 'Wie heißt das Raumschiff von Han Solo?', ['Millennium Falke', 'Sternenzerstörer', 'X-Wing', 'Todesstern']);
  tf('film', 3, 'Alfred Hitchcock hat nie einen Oscar als bester Regisseur gewonnen.', true);
  es('film', 3, 'In welchem Jahr kam Fritz Langs „Metropolis“ in die Kinos?', 1927, '');

  mc('musik', 3, 'Welche dieser Opern stammt von Giuseppe Verdi?', ['Aida', 'Carmen', 'Tosca', 'Die Fledermaus']);
  mc('musik', 3, 'Unter welchem Namen traten die Beatles ursprünglich auf?', ['The Quarrymen', 'The Silver Birds', 'The Liverpudlians', 'The Cavern Boys']);
  mc('musik', 3, 'Welche Instrumente bilden ein klassisches Streichquartett?', ['Zwei Violinen, Bratsche, Cello', 'Violine, Bratsche, Cello, Kontrabass', 'Vier Violinen', 'Violine, Cello, Harfe, Gitarre']);
  mc('musik', 3, 'Wer spielte 1969 in Woodstock als letzter Künstler die US-Nationalhymne auf der E-Gitarre?', ['Jimi Hendrix', 'Carlos Santana', 'Eric Clapton', 'Jimmy Page']);
  tf('musik', 3, 'Freddie Mercury wurde auf Sansibar geboren.', true);
  tf('musik', 3, 'Die Beatles sind nie in Deutschland aufgetreten.', false);
  es('musik', 3, 'Wie viele Sekunden dauert John Cages Stück „4′33″“?', 273, 'Sekunden');

  mc('wiss', 3, 'Welches ist das häufigste Element im Universum?', ['Wasserstoff', 'Helium', 'Sauerstoff', 'Kohlenstoff']);
  mc('wiss', 3, 'Welches ist das häufigste Element in der Erdkruste?', ['Sauerstoff', 'Silizium', 'Eisen', 'Aluminium']);
  mc('wiss', 3, 'Welches menschliche Organ kann sich zu großen Teilen selbst nachbilden?', ['Leber', 'Herz', 'Niere', 'Bauchspeicheldrüse']);
  mc('wiss', 3, 'Wie heißt der kleinste Knochen des Menschen?', ['Steigbügel', 'Amboss', 'Hammer', 'Kuckucksbein']);
  mc('wiss', 2, 'Wie lautet die chemische Formel von Kochsalz?', ['NaCl', 'KCl', 'NaOH', 'CaCO₃']);
  mc('wiss', 3, 'Wie heißt die große Nachbargalaxie der Milchstraße?', ['Andromeda', 'Orion', 'Kassiopeia', 'Sombrero']);
  tf('wiss', 3, 'Ein Tag auf der Venus dauert länger als ein Venus-Jahr.', true);
  es('wiss', 3, 'Wie viele Knochen hat ein Neugeborenes ungefähr?', 300, 'Knochen');
  so('wiss', 3, 'Sortiere die Entdeckungen: die früheste zuerst', [['Röntgenstrahlen', 1895], ['Relativitätstheorie', 1905], ['Penicillin', 1928], ['DNA-Doppelhelix', 1953]]);

  mc('gesch', 3, 'Wer erhielt als erste Frau einen Nobelpreis?', ['Marie Curie', 'Bertha von Suttner', 'Lise Meitner', 'Florence Nightingale']);
  mc('gesch', 3, 'Unter welchem Kaiser begann der Bau des Kolosseums?', ['Vespasian', 'Nero', 'Augustus', 'Trajan']);
  mc('gesch', 3, 'In welcher Stadt tagte 1919 die Nationalversammlung, die die erste deutsche Demokratie begründete?', ['Weimar', 'Berlin', 'Frankfurt am Main', 'Bonn']);
  mc('gesch', 3, 'Welcher Bundeskanzler kniete 1970 in Warschau vor dem Ghetto-Mahnmal nieder?', ['Willy Brandt', 'Helmut Schmidt', 'Konrad Adenauer', 'Kurt Georg Kiesinger']);
  mc('gesch', 3, 'Wer erreichte 1911 als Erster den Südpol?', ['Roald Amundsen', 'Robert Falcon Scott', 'Ernest Shackleton', 'Fridtjof Nansen']);
  mc('gesch', 3, 'Welches Land kaufte 1867 Alaska von Russland?', ['Die USA', 'Kanada', 'Großbritannien', 'Japan']);
  tf('gesch', 3, 'Der Hundertjährige Krieg wurde zwischen England und Frankreich geführt.', true);
  es('gesch', 3, 'In welchem Jahr endete das Weströmische Reich?', 476, 'n. Chr.');
  so('gesch', 3, 'Sortiere die Herrscher nach Regierungsbeginn: der früheste zuerst', [['Karl der Große', 768], ['Friedrich Barbarossa', 1152], ['Maria Theresia', 1740], ['Wilhelm II.', 1888]]);

  mc('essen', 3, 'Aus welchem Land stammt der Käse Manchego?', ['Spanien', 'Italien', 'Portugal', 'Mexiko']);
  mc('essen', 3, 'Welches Obst ist die Hauptzutat einer „Tarte Tatin“?', ['Äpfel', 'Birnen', 'Pflaumen', 'Aprikosen']);
  mc('essen', 3, 'Was bedeutet „Mise en place“ in der Küche?', ['Alle Zutaten vor dem Kochen bereitstellen', 'Das Anrichten auf dem Teller', 'Das Abschmecken am Schluss', 'Das Reinigen der Küche']);
  mc('essen', 3, 'Welche Hülsenfrucht wird als „Edamame“ gegessen?', ['Junge Sojabohnen', 'Kichererbsen', 'Kidneybohnen', 'Linsen']);
  tf('essen', 2, 'Der Kaiserschmarrn stammt aus Österreich.', true);
  tf('essen', 3, 'Ketchup wurde ursprünglich ohne Tomaten hergestellt.', true);

  mc('gaming', 3, 'Wie hieß Mario in seinem allerersten Spiel „Donkey Kong“?', ['Jumpman', 'Mr. Video', 'Plumber', 'Red Hat']);
  mc('gaming', 3, 'Wer erfand Tetris?', ['Alexei Paschitnow', 'Shigeru Miyamoto', 'Hideo Kojima', 'Sid Meier']);
  mc('gaming', 3, 'Welches Unternehmen entwickelte „Pac-Man“?', ['Namco', 'Nintendo', 'Sega', 'Atari']);
  tf('gaming', 3, 'Nintendo wurde ursprünglich als Hersteller von Spielkarten gegründet.', true);
  es('gaming', 3, 'In welchem Jahr erschien das erste „Grand Theft Auto“?', 1997, '');

  mc('spiele', 3, 'Aus welchem Land stammt das Brettspiel Go ursprünglich?', ['China', 'Japan', 'Korea', 'Indien']);
  mc('spiele', 3, 'Wie heißt beim Skat das Spiel, bei dem der Alleinspieler keinen einzigen Stich machen darf?', ['Null', 'Grand', 'Ramsch', 'Schneider']);
  tf('spiele', 3, 'Monopoly geht auf „The Landlord’s Game“ von Elizabeth Magie zurück.', true);
  es('spiele', 3, 'Wie viele Felder hat ein Sternhalma-Brett?', 121, 'Felder');
  es('spiele', 3, 'Wie viele Joker enthält ein klassisches Rommé-Spiel mit zwei Kartensätzen?', 6, 'Joker');

  mc('tiere', 3, 'Welches Landtier ist der nächste lebende Verwandte der Wale?', ['Flusspferd', 'Seekuh', 'Elefant', 'Tapir']);
  tf('tiere', 2, 'Elefanten können nicht springen.', true);
  mc('tiere', 3, 'Wie heißt die Wissenschaft von den Fischen?', ['Ichthyologie', 'Ornithologie', 'Entomologie', 'Herpetologie']);
  tf('tiere', 3, 'Oktopusse können mit ihren Saugnäpfen schmecken.', true);
  tf('tiere', 2, 'Kamele speichern Wasser in ihren Höckern.', false);
  es('tiere', 3, 'Wie viel kann das Herz eines Blauwals ungefähr wiegen?', 180, 'kg');

  mc('geo', 3, 'Wie heißt die Hauptstadt von Brasilien?', ['Brasília', 'Rio de Janeiro', 'São Paulo', 'Salvador']);
  mc('geo', 3, 'Welches Land hat die längste Küstenlinie der Welt?', ['Kanada', 'Australien', 'Russland', 'Indonesien']);
  mc('geo', 3, 'Welcher Fluss bildet einen großen Teil der Grenze zwischen den USA und Mexiko?', ['Rio Grande', 'Colorado', 'Mississippi', 'Missouri']);
  mc('geo', 3, 'In welchem Land liegt die Stadt Timbuktu?', ['Mali', 'Niger', 'Marokko', 'Sudan']);
  tf('geo', 2, 'Die Türkei liegt auf zwei Kontinenten.', true);
  es('geo', 3, 'Wie viele Zeitzonen hat Russland?', 11, 'Zeitzonen');

  mc('sport', 3, 'Wer schoss im WM-Finale 2014 das Siegtor für Deutschland?', ['Mario Götze', 'Thomas Müller', 'André Schürrle', 'Miroslav Klose']);
  mc('sport', 2, 'In welcher Sportart wird um den Stanley Cup gespielt?', ['Eishockey', 'Basketball', 'Baseball', 'American Football']);
  mc('sport', 3, 'Welches Land hat die meisten Fußball-WM-Titel der Männer gewonnen?', ['Brasilien', 'Deutschland', 'Italien', 'Argentinien']);
  tf('sport', 3, 'Beim Curling führt der sogenannte „Skip“ das Team an.', true);
  es('sport', 3, 'Wie viele Formel-1-Weltmeistertitel gewann Michael Schumacher?', 7, 'Titel');

  mc('tech', 3, 'Wie hieß der erste funktionsfähige, programmierbare Computer von Konrad Zuse (1941)?', ['Z3', 'ENIAC', 'Colossus', 'Mark I']);
  mc('tech', 3, 'Wofür steht „HTML“?', ['Hypertext Markup Language', 'High Transfer Machine Language', 'Home Tool Markup Language', 'Hyperlink Text Management Logic']);
  mc('tech', 3, 'Wer gilt als erste Programmiererin der Welt?', ['Ada Lovelace', 'Grace Hopper', 'Marie Curie', 'Hedy Lamarr']);
  tf('tech', 3, 'Der Begriff „Spam“ für Werbemüll geht auf einen Sketch von Monty Python zurück.', true);
  es('tech', 3, 'Aus wie vielen Bit besteht eine IPv4-Adresse?', 32, 'Bit');

  mc('nostalgie', 3, 'Wer sang 2001 den Hit „Can’t Get You Out of My Head“?', ['Kylie Minogue', 'Britney Spears', 'Nelly Furtado', 'Sophie Ellis-Bextor']);
  mc('nostalgie', 3, 'Welcher Film gewann 2004 den Oscar als bester Film?', ['Der Herr der Ringe: Die Rückkehr des Königs', 'Lost in Translation', 'Master and Commander', 'Mystic River']);
  tf('nostalgie', 2, 'Der erste iPod hatte einen Touchscreen.', false);

  mc('sprache', 2, 'Was bedeutet „etwas auf die lange Bank schieben“?', ['Etwas aufschieben', 'Etwas teilen', 'Etwas verstecken', 'Etwas verschenken']);
  mc('sprache', 3, 'Wie nennt man Wörter, die gleich klingen, aber verschieden geschrieben werden (z. B. „Lehre“ – „Leere“)?', ['Homophone', 'Synonyme', 'Antonyme', 'Anagramme']);
  mc('sprache', 3, 'Was bedeutet „sein Licht unter den Scheffel stellen“?', ['Seine Fähigkeiten bescheiden verbergen', 'Strom sparen', 'Andere bloßstellen', 'Früh schlafen gehen']);
  tf('sprache', 3, 'Laut Duden darf man sowohl „der Joghurt“ als auch „das Joghurt“ sagen.', true);
  es('sprache', 3, 'Wie viele Buchstaben hat „Kraftfahrzeughaftpflichtversicherung“?', 36, 'Buchstaben');

  mc('promis', 3, 'Wie heißt das erste Studioalbum von Lady Gaga?', ['The Fame', 'Born This Way', 'Artpop', 'Chromatica']);
  mc('promis', 3, 'Wer spielte Don Vito Corleone in „Der Pate“ (1972)?', ['Marlon Brando', 'Al Pacino', 'Robert De Niro', 'James Caan']);
  tf('promis', 3, 'Leonardo DiCaprio spielte als Jugendlicher in der Sitcom „Unser lautes Heim“ mit.', true);

  mc('hdr', 3, 'Unter welchem Namen täuschte Sauron die Elbenschmiede von Eregion?', ['Annatar', 'Melkor', 'Gil-galad', 'Celebrimbor']);
  mc('hdr', 2, 'Wie heißt Bilbos und später Frodos Wohnhöhle im Auenland?', ['Beutelsend', 'Bockland', 'Hobbingen', 'Krickloch']);
  es('hdr', 3, 'Wie viele Jahre besaß Gollum den Ring ungefähr?', 478, 'Jahre');

  mc('hp', 3, 'Wie lautet Harry Potters zweiter Vorname?', ['James', 'Arthur', 'Sirius', 'Albus']);
  mc('hp', 3, 'Wie heißt Hermines Verein zum Schutz der Hauselfen?', ['B.Elfe.R.', 'D.A.', 'U.T.Z.', 'Orden des Phönix']);
  tf('hp', 3, 'Laut der Prophezeiung hätte auch Neville Longbottom der „Auserwählte“ sein können.', true);

  /* ================= TIERE & NATUR (v7) ================= */
  mc('tiere', 2, 'Aus dem Holz welches Baumes werden Weinfässer (Barrique) traditionell gebaut?', ['Eiche', 'Buche', 'Fichte', 'Kiefer']);
  mc('tiere', 2, 'Welcher Nadelbaum verliert im Herbst seine Nadeln?', ['Lärche', 'Fichte', 'Tanne', 'Kiefer']);
  mc('tiere', 2, 'Wie heißen die Früchte der Buche?', ['Bucheckern', 'Eicheln', 'Zapfen', 'Hagebutten']);
  mc('tiere', 1, 'Welcher dieser Pilze ist einer der giftigsten in Deutschland?', ['Grüner Knollenblätterpilz', 'Steinpilz', 'Pfifferling', 'Wiesenchampignon']);
  mc('tiere', 2, 'Wohin gehören Pilze in der Biologie?', ['In ein eigenes Reich – weder Pflanze noch Tier', 'Zu den Pflanzen', 'Zu den Tieren', 'Zu den Bakterien']);
  mc('tiere', 2, 'Welche Wolken bringen typischerweise Gewitter?', ['Cumulonimbus', 'Cirrus', 'Stratus', 'Altostratus']);
  mc('tiere', 3, 'Wie heißen die hohen, federartigen Wolken aus Eiskristallen?', ['Cirren', 'Cumuli', 'Strati', 'Nimbostrati']);
  mc('tiere', 2, 'Was misst die Beaufort-Skala?', ['Windstärke', 'Erdbebenstärke', 'Temperatur', 'Luftfeuchtigkeit']);
  mc('tiere', 1, 'Welche Skala kennt man vor allem von Erdbeben?', ['Richterskala', 'Beaufort-Skala', 'Mohs-Skala', 'Kelvin-Skala']);
  mc('tiere', 2, 'Was misst die Mohs-Skala?', ['Die Härte von Mineralen', 'Die Windstärke', 'Die Schärfe von Chilis', 'Den Säuregehalt']);
  mc('tiere', 1, 'Welches ist das härteste natürliche Mineral?', ['Diamant', 'Quarz', 'Topas', 'Saphir']);
  mc('tiere', 1, 'Wie heißt die glühende Gesteinsschmelze, die aus einem Vulkan austritt?', ['Lava', 'Magma', 'Bims', 'Basalt']);
  mc('tiere', 2, 'Wie heißt der höchste aktive Vulkan Europas?', ['Ätna', 'Vesuv', 'Stromboli', 'Hekla']);
  mc('tiere', 2, 'Wodurch werden Ebbe und Flut hauptsächlich verursacht?', ['Durch die Anziehungskraft des Mondes', 'Durch den Wind', 'Durch Unterwasservulkane', 'Durch Meeresströmungen']);
  mc('tiere', 2, 'Wie oft ist an der Nordsee normalerweise Ebbe – pro Tag?', ['Zweimal', 'Einmal', 'Viermal', 'Sechsmal']);
  mc('tiere', 2, 'Was ist ein Fjord?', ['Ein von Gletschern geformter, langer Meeresarm', 'Ein Wasserfall', 'Ein erloschener Vulkan', 'Eine Wanderdüne']);
  mc('tiere', 2, 'Welche Pflanze fängt Insekten mit zuschnappenden Blättern?', ['Venusfliegenfalle', 'Kannenpflanze', 'Sonnentau', 'Aloe vera']);
  mc('tiere', 1, 'Welche Pflanze speichert Wasser in dicken Blättern, deren Gel bei Sonnenbrand hilft?', ['Aloe vera', 'Lavendel', 'Efeu', 'Farn']);
  mc('tiere', 2, 'Welche Blume löste im 17. Jahrhundert in den Niederlanden einen Spekulationsrausch aus?', ['Tulpe', 'Rose', 'Narzisse', 'Orchidee']);
  mc('tiere', 3, 'Welche Pflanze hat die größte Einzelblüte der Welt?', ['Rafflesia', 'Titanwurz', 'Riesenseerose', 'Sonnenblume']);
  mc('tiere', 3, 'Wie heißt die Wissenschaft von den Pilzen?', ['Mykologie', 'Botanik', 'Entomologie', 'Limnologie']);
  mc('tiere', 1, 'Was ist ein Tsunami?', ['Eine riesige Flutwelle, meist durch ein Seebeben', 'Ein Wirbelsturm', 'Ein Vulkanausbruch', 'Ein Sandsturm']);
  mc('tiere', 3, 'Wie heißt ein tropischer Wirbelsturm im Nordwestpazifik, etwa vor Japan?', ['Taifun', 'Hurrikan', 'Tornado', 'Monsun']);
  mc('tiere', 1, 'Welcher Regenwald wird oft „Lunge der Erde“ genannt?', ['Amazonas-Regenwald', 'Schwarzwald', 'Taiga', 'Bayerischer Wald']);
  mc('tiere', 2, 'Wie heißt der riesige Nadelwaldgürtel im Norden Russlands und Kanadas?', ['Taiga', 'Tundra', 'Savanne', 'Pampa']);
  mc('tiere', 2, 'Wie heißt die baumlose Kältesteppe im hohen Norden?', ['Tundra', 'Taiga', 'Prärie', 'Macchie']);
  mc('tiere', 3, 'Woran erkennt man das ungefähre Alter eines gefällten Baumes?', ['An den Jahresringen', 'An der Rindenfarbe', 'An der Zahl der Äste', 'An der Wurzeltiefe']);
  tf('tiere', 2, 'Bambus ist botanisch gesehen ein Gras.', true);
  tf('tiere', 2, 'Pilze betreiben Fotosynthese.', false);
  tf('tiere', 3, 'Junge Sonnenblumen drehen ihre Knospen im Laufe des Tages mit der Sonne.', true);
  tf('tiere', 3, 'Ein Regenbogen kann auch nachts im Mondlicht entstehen.', true);
  tf('tiere', 3, 'Kakteen stammen – bis auf eine Ausnahme – ursprünglich alle aus Amerika.', true);
  tf('tiere', 1, 'Bäume können über 1.000 Jahre alt werden.', true);
  tf('tiere', 3, 'Die ältesten bekannten lebenden Bäume sind über 4.500 Jahre alt.', true);
  tf('tiere', 2, 'Die Kokosnuss ist botanisch gesehen eine Nuss.', false);
  tf('tiere', 2, 'Blitze schlagen nie zweimal an derselben Stelle ein.', false);
  es('tiere', 3, 'Wie hoch ist der höchste bekannte Baum der Welt, ein Küstenmammutbaum in Kalifornien?', 116, 'Meter');
  es('tiere', 3, 'Wie viele Blitze zucken weltweit ungefähr – pro Sekunde?', 44, 'Blitze');
  es('tiere', 2, 'Wie heiß ist frisch austretende Lava ungefähr?', 1100, '°C');
  es('tiere', 3, 'Wie viele Baumarten gibt es laut Forschern ungefähr weltweit?', 73000, 'Arten');
  so('tiere', 3, 'Sortiere nach Höhe: die tiefste Wolke zuerst', [['Nebel', 'am Boden'], ['Stratus', 'bis ca. 2 km'], ['Altocumulus', 'ca. 2–7 km'], ['Cirrus', 'ca. 5–13 km']]);
  so('tiere', 2, 'Sortiere nach Härte (Mohs-Skala): das weichste zuerst', [['Talk', 1], ['Gips', 2], ['Quarz', 7], ['Diamant', 10]]);
  so('tiere', 2, 'Sortiere die Schichten der Erde: von außen nach innen', [['Erdkruste', 'außen'], ['Erdmantel', 'darunter'], ['Äußerer Kern', 'flüssig'], ['Innerer Kern', 'fest']]);

  /* ================= HINWEIS-JAGD =================
     hj(kategorie, schwierigkeit, 'Frage', ['Hinweis 1 (schwer)', … , 'Hinweis 5 (leicht)'], 'RICHTIG', ['falsch', 'falsch', 'falsch']); */
  hj('tiere', 2, 'Welches Tier ist gesucht?', ['Ich lebe nur auf einem einzigen Kontinent.', 'Ich bin ein Beuteltier.', 'Ich schlafe bis zu 20 Stunden am Tag.', 'Ich fresse fast nur Eukalyptusblätter.', 'Ich sehe aus wie ein Teddy und klammere mich an Bäume.'], 'Koala', ['Känguru', 'Wombat', 'Faultier']);
  hj('tiere', 2, 'Welches Tier ist gesucht?', ['Ich bin ein Vogel.', 'Fliegen kann ich trotzdem nicht.', 'Dafür bin ich ein hervorragender Schwimmer.', 'Fast alle meine Arten leben auf der Südhalbkugel.', 'Ich sehe aus, als würde ich einen Frack tragen.'], 'Pinguin', ['Strauß', 'Kiwi', 'Papageitaucher']);
  hj('tiere', 2, 'Welches Tier ist gesucht?', ['Ich lebe im Meer.', 'Ich habe drei Herzen.', 'Mein Blut ist blau.', 'Ich kann meine Farbe blitzschnell ändern.', 'Ich habe genau acht Arme.'], 'Oktopus', ['Kalmar', 'Qualle', 'Seepferdchen']);
  hj('tiere', 2, 'Welches Tier ist gesucht?', ['Ich bin ein Säugetier.', 'Ich halte Winterschlaf.', 'Ich bin vor allem nachts unterwegs.', 'Bei Gefahr rolle ich mich zu einer Kugel zusammen.', 'Mein Rücken ist mit Tausenden Stacheln bedeckt.'], 'Igel', ['Dachs', 'Siebenschläfer', 'Stachelschwein']);
  hj('tiere', 2, 'Welches Tier ist gesucht?', ['Ich lebe in Afrika.', 'Ich schlafe nur wenige Stunden am Tag.', 'Meine Zunge ist bläulich-schwarz und rund 50 cm lang.', 'Ich habe genauso viele Halswirbel wie ein Mensch.', 'Ich bin das höchste Tier der Welt.'], 'Giraffe', ['Okapi', 'Zebra', 'Elefant']);
  hj('tiere', 2, 'Welcher Baum ist gesucht?', ['Ich wachse ursprünglich in Nordamerika.', 'Ich kann über 3.000 Jahre alt werden.', 'Meine dicke, rotbraune Rinde schützt mich vor Waldbränden.', 'Zu meiner Familie gehören die höchsten Bäume der Welt.', 'Man nennt mich auch Sequoia.'], 'Mammutbaum', ['Eiche', 'Douglasie', 'Ginkgo']);
  hj('tiere', 2, 'Was ist gesucht?', ['Man sieht mich am Himmel.', 'Ich entstehe, wenn Licht gebrochen wird.', 'Damit du mich siehst, muss die Sonne hinter dir stehen.', 'Ich brauche Licht und viele Wassertropfen.', 'Ich zeige die Farben von Rot bis Violett als Bogen.'], 'Regenbogen', ['Polarlicht', 'Halo', 'Abendrot']);
  hj('tiere', 2, 'Was ist gesucht?', ['Ich bin Millionen Jahre alt.', 'Man findet mich oft am Ostseestrand.', 'Manchmal sind Insekten in mir eingeschlossen.', 'Ich bin kein Stein, sondern versteinertes Baumharz.', 'Ich bin goldgelb und werde zu Schmuck verarbeitet.'], 'Bernstein', ['Bergkristall', 'Koralle', 'Perle']);
  hj('geo', 2, 'Welche Stadt ist gesucht?', ['Ich bin eine Hauptstadt in Europa.', 'Bei mir gibt es angeblich mehr Fahrräder als Einwohner.', 'Meine Grachten gehören zum UNESCO-Welterbe.', 'Das Anne-Frank-Haus steht bei mir.', 'Ich bin die Hauptstadt der Niederlande.'], 'Amsterdam', ['Kopenhagen', 'Brügge', 'Den Haag']);
  hj('geo', 2, 'Welches Land ist gesucht?', ['Ich bin eine Insel im Nordatlantik.', 'Bei mir gibt es Vulkane und Geysire.', 'Ich habe keine eigene Armee.', 'Meine Hauptstadt ist die nördlichste Hauptstadt eines unabhängigen Staates.', 'Meine Hauptstadt heißt Reykjavík.'], 'Island', ['Grönland', 'Norwegen', 'Färöer']);
  hj('geo', 2, 'Welches Land ist gesucht?', ['Ich liege auf zwei Kontinenten.', 'Durch mich führt ein berühmter Kanal.', 'Der längste Fluss Afrikas fließt durch mich.', 'Meine Hauptstadt ist die größte Stadt der arabischen Welt.', 'Bei mir stehen die Pyramiden von Gizeh.'], 'Ägypten', ['Türkei', 'Sudan', 'Marokko']);
  hj('geo', 2, 'Was ist gesucht?', ['Ich liege in Asien.', 'Durch mich verläuft die Grenze zwischen zwei Ländern.', 'Die Tibeter nennen mich Chomolungma.', 'Edmund Hillary und Tenzing Norgay standen 1953 auf mir.', 'Ich bin der höchste Berg der Erde.'], 'Mount Everest', ['K2', 'Kilimandscharo', 'Mont Blanc']);
  hj('film', 2, 'Welcher Film ist gesucht?', ['Ich kam 1997 in die Kinos.', 'Ich habe 11 Oscars gewonnen.', 'Mein Titelsong wird von Céline Dion gesungen.', 'Am Ende spielt eine Tür eine große Rolle.', 'Mein Schiff sinkt nach der Kollision mit einem Eisberg.'], 'Titanic', ['Pearl Harbor', 'Der Soldat James Ryan', 'Armageddon']);
  hj('film', 1, 'Welcher Film ist gesucht?', ['Ich bin ein Animationsfilm von Pixar.', 'Ich spiele größtenteils unter Wasser.', 'Eine sehr vergessliche Fischdame hilft mit.', 'Ein Vater sucht seinen Sohn bis nach Sydney.', 'Mein Held ist ein kleiner Clownfisch.'], 'Findet Nemo', ['Arielle, die Meerjungfrau', 'Große Haie – Kleine Fische', 'Luca']);
  hj('film', 2, 'Welcher Film ist gesucht?', ['Ich kam 1985 in die Kinos.', 'Ein Teenager landet aus Versehen in der Vergangenheit.', 'Dort muss er dafür sorgen, dass sich seine Eltern verlieben.', 'Man braucht 1,21 Gigawatt.', 'Die Zeitmaschine ist ein DeLorean.'], 'Zurück in die Zukunft', ['Terminator', 'Ghostbusters', 'Der Flug des Navigators']);
  hj('film', 2, 'Welche Serie ist gesucht?', ['Ich bin eine Sitcom aus den USA.', 'Ich lief von 1994 bis 2004.', 'Meine sechs Hauptfiguren treffen sich ständig in einem Café.', 'Ross und Rachel gehören zu mir.', 'Das Café heißt Central Perk.'], 'Friends', ['How I Met Your Mother', 'Seinfeld', 'The Big Bang Theory']);
  hj('musik', 2, 'Wer ist gesucht?', ['Ich wurde 1958 geboren.', 'Meine Karriere begann ich zusammen mit meinen Brüdern.', 'Mein Album „Thriller“ ist das meistverkaufte Album aller Zeiten.', 'Ich trug gern einen einzelnen Glitzerhandschuh.', 'Man nennt mich den „King of Pop“.'], 'Michael Jackson', ['Prince', 'Madonna', 'Lionel Richie']);
  hj('musik', 2, 'Welche Band ist gesucht?', ['Wir sind eine britische Rockband.', 'Wir wurden 1970 gegründet.', 'Unser Gitarrist ist promovierter Astrophysiker.', 'Ein Film über uns gewann 2019 vier Oscars.', 'Unser Sänger hieß Freddie Mercury.'], 'Queen', ['The Rolling Stones', 'Led Zeppelin', 'Pink Floyd']);
  hj('musik', 2, 'Welches Instrument ist gesucht?', ['Ich habe Saiten.', 'Trotzdem zählt man mich meist zu den Tasteninstrumenten.', 'Meine Saiten werden mit kleinen Hämmern angeschlagen.', 'Ich habe meistens 88 Tasten.', 'Mich gibt es als Flügel oder fürs Wohnzimmer an der Wand.'], 'Klavier', ['Cembalo', 'Harfe', 'Orgel']);
  hj('wiss', 2, 'Welches Element ist gesucht?', ['Ich bin ein Metall.', 'Ich roste nicht.', 'Mein chemisches Zeichen hat nichts mit meinem deutschen Namen zu tun.', 'Meine Ordnungszahl ist 79.', 'Olympiasieger bekommen eine Medaille, die nach mir benannt ist.'], 'Gold', ['Silber', 'Platin', 'Kupfer']);
  hj('wiss', 1, 'Was ist gesucht?', ['Ich bin ein Planet unseres Sonnensystems.', 'Ich habe zwei kleine Monde.', 'Auf mir steht der höchste Vulkan des Sonnensystems.', 'Mehrere Rover fahren auf mir herum.', 'Man nennt mich den Roten Planeten.'], 'Mars', ['Venus', 'Merkur', 'Jupiter']);
  hj('wiss', 2, 'Wer ist gesucht?', ['Ich wurde in Ulm geboren.', 'Ich arbeitete einige Jahre im Patentamt in Bern.', 'Ich bekam den Nobelpreis für Physik des Jahres 1921.', 'Meine berühmteste Formel ist E = mc².', 'Ein bekanntes Foto zeigt mich mit herausgestreckter Zunge.'], 'Albert Einstein', ['Max Planck', 'Isaac Newton', 'Niels Bohr']);
  hj('gesch', 2, 'Wer ist gesucht?', ['Ich war eine Herrscherin.', 'Ich lebte im 1. Jahrhundert vor Christus.', 'Ich hatte Beziehungen zu Julius Cäsar und Marcus Antonius.', 'Ich war die letzte Pharaonin Ägyptens.', 'Der Legende nach starb ich durch einen Schlangenbiss.'], 'Kleopatra', ['Nofretete', 'Hatschepsut', 'Boudicca']);
  hj('gesch', 2, 'Welches Ereignis ist gesucht?', ['Ich geschah an einem 9. November.', 'Ich geschah in Deutschland.', 'Eine missverständliche Pressekonferenz löste mich aus.', 'Noch in der Nacht strömten Tausende zu den Grenzübergängen.', 'Ich geschah 1989 in Berlin.'], 'Der Fall der Berliner Mauer', ['Die Deutsche Wiedervereinigung', 'Der Volksaufstand vom 17. Juni', 'Die Novemberpogrome']);
  hj('gesch', 2, 'Wer ist gesucht?', ['Ich wurde auf einer Mittelmeerinsel geboren.', 'Ich setzte mir die Kaiserkrone selbst auf.', 'Ich verlor eine berühmte Schlacht im heutigen Belgien.', 'Ich starb in der Verbannung auf St. Helena.', 'Ich war Kaiser der Franzosen.'], 'Napoleon Bonaparte', ['Ludwig XIV.', 'Karl der Große', 'Julius Cäsar']);
  hj('essen', 2, 'Welches Gericht ist gesucht?', ['Ich komme aus Asien.', 'Reis ist meine wichtigste Zutat.', 'Mein Reis wird mit Essig gewürzt.', 'Oft werde ich in Nori-Algen eingerollt.', 'Man isst mich mit Stäbchen, Sojasoße und Wasabi.'], 'Sushi', ['Dim Sum', 'Bibimbap', 'Pad Thai']);
  hj('essen', 2, 'Welches Gewürz ist gesucht?', ['Ich färbe Speisen gelb.', 'Ich werde aus einer Blüte gewonnen.', 'Ich bin die Narbe einer Krokusart.', 'Für ein Gramm braucht man die Fäden von über 100 Blüten.', 'Ich bin das teuerste Gewürz der Welt.'], 'Safran', ['Kurkuma', 'Vanille', 'Paprika']);
  hj('essen', 2, 'Welches Lebensmittel ist gesucht?', ['Ich stamme ursprünglich aus Südamerika.', 'Friedrich der Große ließ mich in Preußen anbauen.', 'Meine grünen Stellen sind giftig.', 'Botanisch bin ich eine Knolle.', 'Mich gibt es festkochend oder mehligkochend.'], 'Kartoffel', ['Tomate', 'Süßkartoffel', 'Mais']);
  hj('spiele', 1, 'Welches Spiel ist gesucht?', ['Ich bin ein Brettspiel.', 'Man würfelt mit zwei Würfeln.', 'Man kann im Gefängnis landen.', 'Ziel ist es, alle anderen in die Pleite zu treiben.', 'Die teuerste Straße heißt bei mir Schlossallee.'], 'Monopoly', ['Mensch ärgere dich nicht', 'Spiel des Lebens', 'Cluedo']);
  hj('spiele', 2, 'Welches Spiel ist gesucht?', ['Ich bin ein Spiel für zwei.', 'Mein Spielbrett hat 64 Felder.', 'Bei mir gibt es keinen Würfel und kein Glück.', 'Ein Bauer kann sich bei mir in eine andere Figur verwandeln.', 'Ziel ist es, den gegnerischen König mattzusetzen.'], 'Schach', ['Dame', 'Go', 'Mühle']);
  hj('spiele', 2, 'Welches Spiel ist gesucht?', ['Ich bin ein Kartenspiel.', 'Ich wurde 1971 in den USA erfunden.', 'Bei mir gibt es eine „Zieh vier“-Karte.', 'Meine Farben sind Rot, Gelb, Grün und Blau.', 'Wer nur noch eine Karte hat, muss meinen Namen rufen.'], 'UNO', ['Skip-Bo', 'Phase 10', 'Mau-Mau']);
  hj('gaming', 1, 'Wer ist gesucht?', ['Ich bin eine Videospielfigur.', 'Mein erster Auftritt war 1981 in „Donkey Kong“.', 'Damals war ich noch Zimmermann.', 'Mein Bruder trägt Grün.', 'Ich bin Klempner, trage eine rote Mütze und einen Schnurrbart.'], 'Mario', ['Wario', 'Luigi', 'Link']);
  hj('gaming', 2, 'Welches Spiel ist gesucht?', ['Ich erschien 2011 in der fertigen Version.', 'Ich bin das meistverkaufte Videospiel aller Zeiten.', 'Microsoft kaufte meine Firma 2014.', 'Nachts kommen bei mir Zombies und Creeper.', 'Meine Welt besteht komplett aus Blöcken.'], 'Minecraft', ['Roblox', 'Terraria', 'Fortnite']);
  hj('gaming', 1, 'Welches Spiel ist gesucht?', ['Ich bin ein Spielhallen-Klassiker.', 'Ich kam 1980 aus Japan.', 'Vier Geister jagen mich durch ein Labyrinth.', 'Nach einer Kraftpille kann ich die Geister fressen.', 'Ich bin gelb, rund und habe einen großen Mund.'], 'Pac-Man', ['Space Invaders', 'Frogger', 'Donkey Kong']);
  hj('tech', 2, 'Welcher Dienst ist gesucht?', ['Ich wurde 2009 gegründet.', 'Facebook kaufte mich 2014 für rund 19 Milliarden Dollar.', 'Gelesene Nachrichten erkennt man bei mir an zwei blauen Haken.', 'Mein Logo ist ein Telefonhörer in einer Sprechblase.', 'Ich bin der meistgenutzte Messenger in Deutschland.'], 'WhatsApp', ['Telegram', 'Signal', 'Skype']);
  hj('tech', 2, 'Welche Website ist gesucht?', ['Ich ging 2001 online.', 'Jeder kann mich bearbeiten.', 'Ich zeige keine Werbung und lebe von Spenden.', 'Mich gibt es in über 300 Sprachen.', 'Ich bin die größte Online-Enzyklopädie der Welt.'], 'Wikipedia', ['Google', 'Reddit', 'Yahoo']);
  hj('tech', 2, 'Welche Erfindung ist gesucht?', ['Ich stamme aus dem 19. Jahrhundert.', 'Der Deutsche Philipp Reis baute schon früh eine Version von mir.', 'Alexander Graham Bell bekam 1876 ein Patent auf mich.', 'Früher hatte ich eine Wählscheibe.', 'Heute trägt fast jeder eine mobile Version von mir in der Tasche.'], 'Telefon', ['Grammophon', 'Telegraf', 'Radio']);
  hj('allg', 2, 'Was ist gesucht?', ['Mich gibt es seit 1999, zuerst nur auf dem Konto.', 'Als Bargeld gibt es mich seit 2002.', 'Meine Scheine sehen überall gleich aus, meine Münzen nicht.', 'Mein Zeichen ist ein E mit zwei Querstrichen.', 'Ich bin die Währung von Deutschland, Frankreich und Italien.'], 'Euro', ['D-Mark', 'US-Dollar', 'Pfund Sterling']);
  hj('allg', 2, 'Welches Bauwerk ist gesucht?', ['Ich stehe auf einer Insel.', 'Ich war ein Geschenk aus Frankreich.', 'Gustave Eiffel konstruierte mein inneres Gerüst.', 'Ich halte eine Fackel in die Höhe.', 'Ich stehe im Hafen von New York.'], 'Freiheitsstatue', ['Christus-Statue in Rio', 'Eiffelturm', 'Golden Gate Bridge']);
  hj('allg', 1, 'Welcher Tag ist gesucht?', ['Ich bin ein Tag im Dezember.', 'Ich bin nach einem Papst benannt.', 'An mir läuft jedes Jahr „Dinner for One“ im Fernsehen.', 'An mir gießt man traditionell Blei oder Wachs.', 'Um Mitternacht beginnt bei mir ein neues Jahr.'], 'Silvester', ['Heiligabend', 'Nikolaus', 'Zweiter Weihnachtstag']);
  hj('sport', 1, 'Welches Turnier ist gesucht?', ['Ich fand in Südamerika statt.', 'Ich war ein Fußballturnier.', 'In einem Halbfinale fiel ein 7:1.', 'Mario Götze schoss im Finale das entscheidende Tor.', 'Deutschland wurde zum vierten Mal Weltmeister.'], 'WM 2014', ['WM 2010', 'WM 2006', 'EM 2016']);
  hj('sport', 2, 'Wer ist gesucht?', ['Ich wurde 1969 geboren.', 'Ich komme aus dem Rheinland.', 'Ich bin siebenfacher Weltmeister.', 'Die meisten Titel holte ich mit Ferrari.', 'Ich fuhr Formel 1, mein Bruder heißt Ralf.'], 'Michael Schumacher', ['Sebastian Vettel', 'Lewis Hamilton', 'Nico Rosberg']);
  hj('sport', 2, 'Wer ist gesucht?', ['Ich komme aus der Karibik.', 'Ich habe acht olympische Goldmedaillen.', 'Ich halte seit 2009 den Weltrekord über 100 Meter.', 'Meine Siegerpose sieht aus wie ein Blitz.', 'Man nennt mich den schnellsten Menschen der Welt.'], 'Usain Bolt', ['Carl Lewis', 'Asafa Powell', 'Yohan Blake']);
  hj('nostalgie', 1, 'Was ist gesucht?', ['Ich kam 1996 in Japan auf den Markt.', 'Ich bin klein, eiförmig und hänge oft am Schlüsselbund.', 'Ich habe drei Knöpfe.', 'Man muss mich füttern und meinen Dreck wegmachen.', 'Ich bin ein virtuelles Haustier.'], 'Tamagotchi', ['Furby', 'Game Boy', 'Polly Pocket']);
  hj('nostalgie', 2, 'Was ist gesucht?', ['Ich kam im Jahr 2000 auf den Markt.', 'Ich gelte als fast unzerstörbar.', 'Mein Akku hielt tagelang.', 'Auf mir spielte man „Snake II“.', 'Ich bin ein Handy aus Finnland.'], 'Nokia 3310', ['Motorola Razr', 'Siemens C35', 'Sony Ericsson T610']);
  hj('sprache', 2, 'Welches Sprichwort ist gesucht?', ['Es geht um Zeit.', 'Es hat mit dem Morgen zu tun.', 'Ein Edelmetall kommt darin vor.', 'Frühaufsteher zitieren es gern.', 'Es beginnt mit „Morgenstund …“.'], 'Morgenstund hat Gold im Mund', ['Der frühe Vogel fängt den Wurm', 'Zeit ist Geld', 'Reden ist Silber, Schweigen ist Gold']);
  hj('sprache', 2, 'Welches Wort ist gesucht?', ['Ich bin ein deutsches Wort.', 'Auch Englischsprachige benutzen mich.', 'Ich bin aus zwei Nomen zusammengesetzt.', 'Friedrich Fröbel prägte mich 1840.', 'Kleine Kinder gehen tagsüber zu mir.'], 'Kindergarten', ['Rucksack', 'Wanderlust', 'Schadenfreude']);
  hj('promis', 2, 'Wer ist gesucht?', ['Ich komme aus Österreich.', 'Ich war mehrfach Mister Olympia.', 'Ich war Gouverneur von Kalifornien.', 'Ich spielte einen Cyborg aus der Zukunft.', 'Mein berühmtester Satz lautet „I’ll be back“.'], 'Arnold Schwarzenegger', ['Sylvester Stallone', 'Jean-Claude Van Damme', 'Dwayne Johnson']);
  hj('promis', 2, 'Wer ist gesucht?', ['Ich wurde 1984 in Sibirien geboren.', 'Aufgewachsen bin ich in Rheinland-Pfalz.', 'Ich singe vor allem Schlager.', 'Meine Show läuft traditionell an Weihnachten im ZDF.', 'Mein größter Hit heißt „Atemlos durch die Nacht“.'], 'Helene Fischer', ['Andrea Berg', 'Vanessa Mai', 'Beatrice Egli']);
  hj('promis', 2, 'Wer ist gesucht?', ['Ich wurde 1950 geboren.', 'Ich war früher Radiomoderator beim Bayerischen Rundfunk.', 'Ich bin bekannt für schrille Outfits und blonde Locken.', 'Mit Mike Krüger drehte ich die „Supernasen“-Filme.', 'Ich moderierte jahrzehntelang „Wetten, dass..?“.'], 'Thomas Gottschalk', ['Günther Jauch', 'Stefan Raab', 'Hape Kerkeling']);
  hj('reality', 2, 'Welche Show ist gesucht?', ['Ich laufe bei RTL.', 'In Deutschland startete ich 2004.', 'Meine Kandidaten leben zusammen in einem Camp.', 'Bei Prüfungen gibt es Sterne für das Essen.', 'Mein Camp liegt meistens in Australien.'], 'Ich bin ein Star – Holt mich hier raus!', ['Promi Big Brother', 'Kampf der Realitystars', 'Das Sommerhaus der Stars']);
  hj('reality', 2, 'Welche Show ist gesucht?', ['Ich laufe bei RTL.', 'Mich gibt es seit 2005.', 'Inka Bause moderiert mich.', 'Am Anfang steht eine Hofwoche.', 'Landwirte suchen bei mir die große Liebe.'], 'Bauer sucht Frau', ['Der Bachelor', 'Schwiegertochter gesucht', 'Hochzeit auf den ersten Blick']);

  /* ================= HÖHER ODER TIEFER =================
     ho(kategorie, schwierigkeit, 'Frage', ['RICHTIG', 'Wert'], ['falsch', 'Wert']); */
  ho('geo', 1, ['Was ist höher?', 'Was ist niedriger?'], ['Eiffelturm', '330 m'], ['Kölner Dom', '157 m']);
  ho('geo', 2, ['Welcher Berg ist höher?', 'Welcher Berg ist niedriger?'], ['Großglockner', '3.798 m'], ['Zugspitze', '2.962 m']);
  ho('geo', 2, ['Welcher Berg ist höher?', 'Welcher Berg ist niedriger?'], ['Kilimandscharo', '5.895 m'], ['Mont Blanc', 'ca. 4.806 m']);
  ho('allg', 1, ['Was ist höher?', 'Was ist niedriger?'], ['Burj Khalifa', '828 m'], ['Berliner Fernsehturm', '368 m']);
  ho('allg', 3, ['Was ist höher?', 'Was ist niedriger?'], ['Ulmer Münster', '161,5 m'], ['Kölner Dom', '157 m']);
  ho('allg', 2, ['Was ist höher?', 'Was ist niedriger?'], ['Freiheitsstatue (mit Sockel)', '93 m'], ['Christus-Statue in Rio (mit Sockel)', '38 m']);
  ho('geo', 3, ['Welcher Berg ist höher?', 'Welcher Berg ist niedriger?'], ['Feldberg (Schwarzwald)', '1.493 m'], ['Brocken (Harz)', '1.141 m']);
  ho('geo', 1, ['Welcher Fluss ist länger?', 'Welcher Fluss ist kürzer?'], ['Donau', 'ca. 2.850 km'], ['Rhein', 'ca. 1.230 km']);
  ho('geo', 2, ['Welcher Fluss ist länger?', 'Welcher Fluss ist kürzer?'], ['Elbe', 'ca. 1.094 km'], ['Weser', 'ca. 450 km']);
  ho('geo', 3, ['Welcher Fluss ist länger?', 'Welcher Fluss ist kürzer?'], ['Wolga', 'ca. 3.530 km'], ['Donau', 'ca. 2.850 km']);
  ho('geo', 3, ['Welche Stadt hat mehr Einwohner?', 'Welche Stadt hat weniger Einwohner?'], ['Wien', 'ca. 2,0 Mio.'], ['Hamburg', 'ca. 1,9 Mio.']);
  ho('geo', 1, ['Welche Stadt hat mehr Einwohner?', 'Welche Stadt hat weniger Einwohner?'], ['München', 'ca. 1,5 Mio.'], ['Köln', 'ca. 1,1 Mio.']);
  ho('geo', 2, ['Welche Stadt hat mehr Einwohner?', 'Welche Stadt hat weniger Einwohner?'], ['Frankfurt am Main', 'ca. 770.000'], ['Stuttgart', 'ca. 630.000']);
  ho('geo', 3, ['Welches Land hat mehr Einwohner?', 'Welches Land hat weniger Einwohner?'], ['Kanada', 'ca. 41 Mio.'], ['Polen', 'ca. 37 Mio.']);
  ho('geo', 3, ['Welches Land hat mehr Einwohner?', 'Welches Land hat weniger Einwohner?'], ['Nigeria', 'ca. 230 Mio.'], ['Russland', 'ca. 145 Mio.']);
  ho('geo', 2, ['Welches Land ist größer?', 'Welches Land ist kleiner?'], ['Kanada', 'ca. 9,98 Mio. km²'], ['USA', 'ca. 9,83 Mio. km²']);
  ho('geo', 3, ['Welches Land ist größer?', 'Welches Land ist kleiner?'], ['Brasilien', 'ca. 8,5 Mio. km²'], ['Australien', 'ca. 7,7 Mio. km²']);
  ho('geo', 3, ['Was ist größer?', 'Was ist kleiner?'], ['Indien', 'ca. 3,3 Mio. km²'], ['Grönland', 'ca. 2,2 Mio. km²']);
  ho('geo', 1, ['Welches Bundesland ist größer?', 'Welches Bundesland ist kleiner?'], ['Bayern', 'ca. 70.500 km²'], ['Niedersachsen', 'ca. 47.700 km²']);
  ho('geo', 2, ['Welches Bundesland hat mehr Einwohner?', 'Welches Bundesland hat weniger Einwohner?'], ['Baden-Württemberg', 'ca. 11,3 Mio.'], ['Niedersachsen', 'ca. 8,1 Mio.']);
  ho('geo', 1, ['Welcher See ist größer?', 'Welcher See ist kleiner?'], ['Bodensee', 'ca. 536 km²'], ['Chiemsee', 'ca. 80 km²']);
  ho('geo', 2, ['Was ist größer?', 'Was ist kleiner?'], ['Tiefe des Marianengrabens', 'ca. 11.000 m'], ['Höhe des Mount Everest', '8.849 m']);
  ho('geo', 3, ['Welche Stadt liegt weiter nördlich?', 'Welche Stadt liegt weiter südlich?'], ['Berlin', '52,5° N'], ['London', '51,5° N']);
  ho('geo', 3, ['Welche Stadt liegt weiter nördlich?', 'Welche Stadt liegt weiter südlich?'], ['Rom', '41,9° N'], ['New York', '40,7° N']);
  ho('gesch', 2, ['Was war früher?', 'Was war später?'], ['Bau der Berliner Mauer', '1961'], ['Erste Mondlandung', '1969']);
  ho('gesch', 2, ['Was war früher?', 'Was war später?'], ['Gutenbergs Buchdruck', 'um 1450'], ['Kolumbus erreicht Amerika', '1492']);
  ho('gesch', 3, ['Was war früher?', 'Was war später?'], ['Unabhängigkeitserklärung der USA', '1776'], ['Französische Revolution', '1789']);
  ho('gesch', 2, ['Wer lebte früher?', 'Wer lebte später?'], ['Leonardo da Vinci', '1452–1519'], ['Rembrandt', '1606–1669']);
  ho('film', 2, ['Welcher Film kam früher ins Kino?', 'Welcher Film kam später ins Kino?'], ['Jurassic Park', '1993'], ['Titanic', '1997']);
  ho('film', 2, ['Welcher Film kam früher ins Kino?', 'Welcher Film kam später ins Kino?'], ['Der weiße Hai', '1975'], ['Star Wars', '1977']);
  ho('film', 2, ['Welche Serie startete früher?', 'Welche Serie startete später?'], ['Die Simpsons', '1989'], ['Friends', '1994']);
  ho('musik', 2, ['Was erschien früher?', 'Was erschien später?'], ['„Thriller“ von Michael Jackson', '1982'], ['„Like a Virgin“ von Madonna', '1984']);
  ho('musik', 3, ['Wer ist älter?', 'Wer ist jünger?'], ['Paul McCartney', 'geb. 1942'], ['Mick Jagger', 'geb. 1943']);
  ho('musik', 3, ['Was hat mehr Saiten?', 'Was hat weniger Saiten?'], ['Klavier', 'ca. 230'], ['Konzertharfe', '47']);
  ho('musik', 1, ['Was hat mehr Saiten?', 'Was hat weniger Saiten?'], ['Gitarre', '6'], ['Geige', '4']);
  ho('promis', 3, ['Wer ist älter?', 'Wer ist jünger?'], ['Tom Cruise', 'geb. 1962'], ['Brad Pitt', 'geb. 1963']);
  ho('promis', 2, ['Wer ist älter?', 'Wer ist jünger?'], ['Thomas Gottschalk', 'geb. 1950'], ['Günther Jauch', 'geb. 1956']);
  ho('tech', 2, ['Was gab es zuerst?', 'Was gab es später?'], ['Google', '1998'], ['Wikipedia', '2001']);
  ho('tech', 1, ['Was kam zuerst auf den Markt?', 'Was kam später auf den Markt?'], ['iPod', '2001'], ['iPhone', '2007']);
  ho('tech', 2, ['Was hat mehr Tasten?', 'Was hat weniger Tasten?'], ['Deutsche PC-Tastatur', 'ca. 105'], ['Klavier', '88']);
  ho('gaming', 2, ['Welche Konsole kam zuerst?', 'Welche Konsole kam später?'], ['PlayStation', '1994'], ['Nintendo 64', '1996']);
  ho('gaming', 3, ['Welches Spiel kam zuerst?', 'Welches Spiel kam später?'], ['Tetris', '1984'], ['Super Mario Bros.', '1985']);
  ho('nostalgie', 2, ['Was kam zuerst?', 'Was kam später?'], ['MSN Messenger', '1999'], ['Myspace', '2003']);
  ho('nostalgie', 3, ['Was war früher?', 'Was war später?'], ['Erster Harry-Potter-Film im Kino', '2001'], ['Euro-Bargeld eingeführt', '2002']);
  ho('tiere', 1, ['Wer wird älter?', 'Wer hat die kürzere Lebenserwartung?'], ['Riesenschildkröte', 'über 150 Jahre'], ['Elefant', 'ca. 70 Jahre']);
  ho('tiere', 1, ['Welches Tier ist schwerer?', 'Welches Tier ist leichter?'], ['Eisbär', 'bis ca. 700 kg'], ['Gorilla', 'bis ca. 200 kg']);
  ho('tiere', 3, ['Welches Tier ist schneller?', 'Welches Tier ist langsamer?'], ['Strauß', 'ca. 70 km/h'], ['Grizzlybär', 'ca. 55 km/h']);
  ho('tiere', 2, ['Was ist schneller?', 'Was ist langsamer?'], ['Wanderfalke im Sturzflug', 'über 300 km/h'], ['Gepard', 'ca. 100 km/h']);
  ho('tiere', 2, ['Wer schläft mehr am Tag?', 'Wer schläft weniger am Tag?'], ['Koala', 'bis zu 22 Stunden'], ['Hauskatze', 'ca. 15 Stunden']);
  ho('tiere', 2, ['Wer hat mehr Beine?', 'Wer hat weniger Beine?'], ['Hummer', '10'], ['Spinne', '8']);
  ho('tiere', 2, ['Wer ist länger trächtig?', 'Wer ist kürzer trächtig?'], ['Elefant', 'ca. 22 Monate'], ['Giraffe', 'ca. 15 Monate']);
  ho('tiere', 2, ['Welcher Hai wird größer?', 'Welcher Hai bleibt kleiner?'], ['Walhai', 'über 12 m'], ['Weißer Hai', 'ca. 6 m']);
  ho('tiere', 3, ['Welcher Baum wird höher?', 'Welcher Baum bleibt niedriger?'], ['Küstenmammutbaum', 'bis 116 m'], ['Eukalyptus (Rieseneukalyptus)', 'bis ca. 100 m']);
  ho('essen', 2, ['Was hat mehr Kalorien (pro 100 g)?', 'Was hat weniger Kalorien (pro 100 g)?'], ['Avocado', 'ca. 160 kcal'], ['Banane', 'ca. 90 kcal']);
  ho('essen', 2, ['Was hat mehr Koffein (pro Tasse)?', 'Was hat weniger Koffein (pro Tasse)?'], ['Filterkaffee', 'ca. 90 mg'], ['Schwarzer Tee', 'ca. 45 mg']);
  ho('essen', 2, ['Was ist schärfer?', 'Was ist milder?'], ['Habanero', 'bis 350.000 Scoville'], ['Jalapeño', 'bis 8.000 Scoville']);
  ho('essen', 3, ['Was hat mehr Vitamin C (pro 100 g)?', 'Was hat weniger Vitamin C (pro 100 g)?'], ['Rote Paprika', 'ca. 130 mg'], ['Zitrone', 'ca. 50 mg']);
  ho('essen', 3, ['Was hat mehr Zucker (pro 100 ml)?', 'Was hat weniger Zucker (pro 100 ml)?'], ['Cola', 'ca. 10,6 g'], ['Orangensaft', 'ca. 8,5 g']);
  ho('wiss', 2, ['Welcher Planet ist größer?', 'Welcher Planet ist kleiner?'], ['Jupiter', 'ca. 140.000 km Ø'], ['Saturn', 'ca. 116.000 km Ø']);
  ho('wiss', 1, ['Welcher Planet ist näher an der Sonne?', 'Welcher Planet ist weiter von der Sonne entfernt?'], ['Venus', 'ca. 108 Mio. km'], ['Erde', 'ca. 150 Mio. km']);
  ho('wiss', 3, ['Wo ist es heißer?', 'Wo ist es kühler?'], ['Auf der Venus', 'ca. 465 °C'], ['Auf dem Merkur (Tagseite)', 'ca. 430 °C']);
  ho('wiss', 1, ['Was ist schneller?', 'Was ist langsamer?'], ['Licht', 'ca. 300.000 km/s'], ['Schall', 'ca. 343 m/s']);
  ho('wiss', 2, ['Was siedet bei höherer Temperatur?', 'Was siedet bei niedrigerer Temperatur?'], ['Wasser', '100 °C'], ['Alkohol (Ethanol)', 'ca. 78 °C']);
  ho('wiss', 3, ['Was wiegt mehr – jeweils ein Liter?', 'Was wiegt weniger – jeweils ein Liter?'], ['Gold', 'ca. 19,3 kg'], ['Blei', 'ca. 11,3 kg']);
  ho('sport', 3, ['Welcher Ball ist schwerer?', 'Welcher Ball ist leichter?'], ['Basketball', 'ca. 620 g'], ['Fußball', 'ca. 430 g']);
  ho('sport', 3, ['Was dauert länger (reine Spielzeit)?', 'Was ist kürzer (reine Spielzeit)?'], ['Eishockeyspiel', '60 Minuten'], ['NBA-Basketballspiel', '48 Minuten']);
  ho('sport', 2, ['Was ist höher?', 'Was ist niedriger?'], ['Basketballkorb', '3,05 m'], ['Fußballtor', '2,44 m']);
  ho('sport', 3, ['Welches Spielfeld ist länger?', 'Welches Spielfeld ist kürzer?'], ['American-Football-Feld (mit Endzonen)', 'ca. 110 m'], ['Bundesliga-Fußballfeld', '105 m']);
  ho('spiele', 3, ['Was hat mehr Karten?', 'Was hat weniger Karten?'], ['Doppelkopf-Blatt', '48'], ['Skat-Blatt', '32']);
  ho('spiele', 1, ['Wer hat mehr Figuren pro Spieler?', 'Wer hat weniger Figuren pro Spieler?'], ['Schach', '16'], ['Mensch ärgere dich nicht', '4']);
  ho('spiele', 2, ['Was hat mehr Felder?', 'Was hat weniger Felder?'], ['Schachbrett', '64'], ['Monopoly-Spielbrett', '40']);
  ho('reality', 2, ['Was startete früher in Deutschland?', 'Was startete später in Deutschland?'], ['Big Brother', '2000'], ['Deutschland sucht den Superstar', '2002']);
  ho('reality', 3, ['Welche Show startete früher?', 'Welche Show startete später?'], ['Der Bachelor', '2003'], ['Germany’s Next Topmodel', '2006']);
  ho('sprache', 3, ['Welche Sprache hat mehr Muttersprachler?', 'Welche Sprache hat weniger Muttersprachler?'], ['Spanisch', 'ca. 480 Mio.'], ['Englisch', 'ca. 380 Mio.']);
  ho('sprache', 2, ['Welches Alphabet hat mehr Buchstaben?', 'Welches Alphabet hat weniger Buchstaben?'], ['Russisch', '33'], ['Deutsch (ohne Ä, Ö, Ü, ß)', '26']);

  /* ================= v8: LIEFERUNG CHATGPT/GEMINI (geprüft und korrigiert) ================= */
  /* --- Hinweis-Jagd --- */
  hj('reality', 2, 'Welche Show ist gesucht?', ['Mich gibt es in vielen Ländern, in Deutschland seit 2020.', 'Bei mir treffen Singles aufeinander, die angeblich perfekt zueinander passen.', 'Die Kandidaten müssen ihren „Perfect Match“ finden.', 'Es gibt Matching Nights und eine Match Box.', 'Mein Titel ist eine Frage: Bist du der oder die Eine?'], 'Are You The One?', ['Love Island', 'Temptation Island', 'Der Bachelor']);
  hj('reality', 2, 'Welche Show ist gesucht?', ['Ich bin ein deutsches Dating-Format.', 'Bekannt wurde ich zuerst als Streamingformat.', 'Bei mir sucht ein Mann unter Männern seinen Partner.', 'Mein Titel kommt aus dem Märchen.', 'Statt Rosen werden bei mir Krawatten vergeben.'], 'Prince Charming', ['Der Bachelor', 'Die Bachelorette', 'Take Me Out']);
  hj('reality', 2, 'Welche Show ist gesucht?', ['Ich bin ein Dating-Format.', 'Bei mir steht eine Frau im Mittelpunkt.', 'Sie lernt mehrere Männer kennen.', 'Am Ende einer Folge werden Rosen vergeben.', 'Mein Titel ist die weibliche Form eines anderen Showtitels.'], 'Die Bachelorette', ['Der Bachelor', 'Princess Charming', 'Bachelor in Paradise']);
  hj('reality', 3, 'Welche Show ist gesucht?', ['Ich bin ein Reality-Format.', 'In Deutschland lief ich 2014 zum ersten Mal.', 'Experten verkuppeln bei mir die Paare.', 'Die Paare sehen sich zum ersten Mal auf dem Standesamt.', 'Bei mir sagt man „Ja“, bevor man sich kennt.'], 'Hochzeit auf den ersten Blick', ['Das Sommerhaus der Stars', 'Temptation Island', 'First Dates']);
  hj('reality', 2, 'Welche Show ist gesucht?', ['Ich bin ein Dating-Format.', 'In Deutschland startete ich 2017.', 'Mehrere Singles leben gemeinsam in einer Villa.', 'Die Kandidaten bilden immer wieder neue Paare.', 'Mein englischer Name bedeutet „Liebesinsel“.'], 'Love Island', ['Temptation Island', 'Paradise Hotel', 'Bachelor in Paradise']);
  hj('reality', 3, 'Welche Show ist gesucht?', ['Ich bin ein Reality-Format.', 'In Deutschland startete ich 2019 als Streamingformat.', 'Bei mir werden Beziehungen auf die Probe gestellt.', 'Die Paare sind getrennt und treffen auf Verführer.', 'Mein Titel enthält das englische Wort für Versuchung.'], 'Temptation Island', ['Love Island', 'Ex on the Beach', 'Das Sommerhaus der Stars']);
  hj('reality', 2, 'Wer ist gesucht?', ['Ich bin eine deutsche Moderatorin.', 'Ich wurde 1968 geboren.', 'Ich bin auch Sängerin.', 'Ich moderiere seit 2005 eine bekannte Kuppelshow.', 'Bei mir suchen Landwirte die große Liebe.'], 'Inka Bause', ['Vera Int-Veen', 'Sonja Zietlow', 'Barbara Schöneberger']);
  hj('promis', 2, 'Wer ist gesucht?', ['Ich bin eine US-amerikanische Sängerin.', 'Ich wurde 1986 in New York geboren.', 'Mein bürgerlicher Name ist Stefani Germanotta.', 'Ich spielte in „A Star Is Born“ mit.', 'Mein Künstlername stammt vom Queen-Song „Radio Ga Ga“.'], 'Lady Gaga', ['Katy Perry', 'Madonna', 'Adele']);
  hj('promis', 2, 'Wer ist gesucht?', ['Ich bin eine britische Sängerin.', 'Ich wurde 1988 in London geboren.', 'Mein zweites Album heißt „21“.', 'Ich sang den Titelsong zum Bond-Film „Skyfall“.', 'Mein Hit „Hello“ beginnt mit einem Anruf bei meinem Ex.'], 'Adele', ['Amy Winehouse', 'Duffy', 'Leona Lewis']);
  hj('promis', 2, 'Wer ist gesucht?', ['Ich bin eine Sängerin aus der Karibik.', 'Ich wurde 1988 geboren.', 'Mein Durchbruch war „Pon de Replay“.', 'Meine Alben heißen u. a. „Good Girl Gone Bad“ und „Anti“.', 'Ich gründete die Kosmetikmarke Fenty Beauty.'], 'Rihanna', ['Beyoncé', 'Shakira', 'Alicia Keys']);
  hj('promis', 2, 'Wer ist gesucht?', ['Ich bin eine US-amerikanische Schauspielerin.', 'Ich wurde 1996 in Kalifornien geboren.', 'Ich spiele eine Hauptrolle in der Serie „Euphoria“.', 'In „Dune“ spiele ich Chani.', 'In den neuen „Spider-Man“-Filmen spiele ich MJ.'], 'Zendaya', ['Emma Watson', 'Jennifer Lawrence', 'Hailee Steinfeld']);
  hj('promis', 2, 'Wer ist gesucht?', ['Ich bin ein kanadischer Schauspieler.', 'Ich wurde 1964 in Beirut geboren.', 'Ich spielte Neo in „Matrix“.', 'Ich spielte auch John Wick.', 'Im Internet gelte ich als einer der nettesten Stars Hollywoods.'], 'Keanu Reeves', ['Ryan Gosling', 'Hugh Jackman', 'Brad Pitt']);
  hj('promis', 3, 'Wer ist gesucht?', ['Ich bin ein US-amerikanischer Schauspieler.', 'Ich wurde 1974 in Los Angeles geboren.', 'Schon als Jugendlicher spielte ich in „Gilbert Grape“.', 'Für „The Revenant“ bekam ich den Oscar.', 'In „Titanic“ rief ich am Bug: „Ich bin der König der Welt!“'], 'Leonardo DiCaprio', ['Matt Damon', 'Brad Pitt', 'Christian Bale']);
  hj('promis', 2, 'Wer ist gesucht?', ['Ich bin eine britische Schauspielerin.', 'Ich wurde 1990 in Paris geboren.', 'Ich studierte an der Brown University in den USA.', 'Ich war UN-Sonderbotschafterin für Frauenrechte.', 'Ich spielte Hermine Granger.'], 'Emma Watson', ['Keira Knightley', 'Emma Stone', 'Natalie Portman']);
  hj('promis', 2, 'Wer ist gesucht?', ['Ich bin ein US-amerikanischer Schauspieler.', 'Ich wurde 1972 in Kalifornien geboren.', 'Ich spielte in „Jumanji: Willkommen im Dschungel“.', 'Im Original spreche ich den Halbgott Maui in „Vaiana“.', 'Im Wrestling nannte man mich „The Rock“.'], 'Dwayne Johnson', ['John Cena', 'Dave Bautista', 'Vin Diesel']);
  hj('tiere', 2, 'Welches Tier ist gesucht?', ['Ich bin ein Säugetier.', 'Ich lebe in Australien.', 'Ich grabe lange Gänge unter der Erde.', 'Mein Kot ist würfelförmig.', 'Ich bin ein stämmiges Beuteltier mit kurzen Beinen.'], 'Wombat', ['Koala', 'Känguru', 'Tasmanischer Teufel']);
  hj('tiere', 2, 'Welches Tier ist gesucht?', ['Ich bin ein Säugetier.', 'Ich lebe in Südamerika.', 'Ich schwimme gut und bin gern im Wasser.', 'Ich bin das größte heute lebende Nagetier.', 'Man nennt mich auch Wasserschwein.'], 'Capybara', ['Nutria', 'Biber', 'Aguti']);
  hj('tiere', 2, 'Welches Tier ist gesucht?', ['Ich bin ein Vogel.', 'Ich lebe in Mittel- und Südamerika.', 'Ich wohne in den Baumkronen des Regenwaldes.', 'Mein Schnabel ist riesig, aber sehr leicht.', 'Mein bunter Schnabel ist mein Markenzeichen.'], 'Tukan', ['Papagei', 'Nashornvogel', 'Pelikan']);
  hj('tiere', 2, 'Welches Tier ist gesucht?', ['Ich bin ein Säugetier.', 'Ich lebe in Mittel- und Südamerika.', 'Ich verbringe fast mein ganzes Leben in Bäumen.', 'Ich fresse vor allem Blätter.', 'Ich bin so langsam, dass Algen in meinem Fell wachsen.'], 'Faultier', ['Orang-Utan', 'Lemur', 'Koala']);
  hj('tiere', 2, 'Welches Tier ist gesucht?', ['Ich bin ein Säugetier.', 'Ich lebe vor allem in Afrika.', 'Ich jage tagsüber und nicht nachts wie viele andere Großkatzen.', 'Unter meinen Augen verlaufen schwarze „Tränenstreifen“.', 'Ich bin das schnellste Landtier der Welt.'], 'Gepard', ['Leopard', 'Löwe', 'Afrikanischer Wildhund']);
  hj('tiere', 2, 'Welches Tier ist gesucht?', ['Ich bin ein Meeressäuger.', 'Ich gehöre zu den Zahnwalen.', 'Ich tauche über 1.000 Meter tief, um Riesenkalmare zu jagen.', 'Ich habe das größte Gehirn aller Tiere.', 'Moby Dick war einer von uns.'], 'Pottwal', ['Orca', 'Beluga', 'Narwal']);
  hj('tiere', 2, 'Welches Tier ist gesucht?', ['Ich bin ein Reptil.', 'Viele meiner Arten leben auf Madagaskar.', 'Meine Augen bewegen sich unabhängig voneinander.', 'Meine Zunge schnellt blitzschnell hervor.', 'Ich wechsle meine Hautfarbe.'], 'Chamäleon', ['Gecko', 'Leguan', 'Anolis']);
  hj('tiere', 2, 'Welches Tier ist gesucht?', ['Ich bin ein Insekt.', 'Ich lebe in Staaten mit Arbeitsteilung.', 'Ich verständige mich mit Duftstoffen.', 'Ich kann ein Vielfaches meines Körpergewichts tragen.', 'Im Wald baue ich oft große Hügel aus Nadeln.'], 'Ameise', ['Biene', 'Marienkäfer', 'Wespe']);
  hj('tiere', 3, 'Welcher Vogel ist gesucht?', ['Ich bin ein Vogel.', 'Ich lebe in Südamerika.', 'Ich ernähre mich vor allem von Aas.', 'Meine Flügelspannweite beträgt über drei Meter.', 'Ich bin Wappentier mehrerer Staaten in den Anden.'], 'Andenkondor', ['Kalifornischer Kondor', 'Bartgeier', 'Mönchsgeier']);
  hj('spiele', 2, 'Welches Spiel ist gesucht?', ['Ich bin ein Gesellschaftsspiel.', 'Ich erschien 1995 in Deutschland.', 'Man sammelt Rohstoffe und baut Straßen und Siedlungen.', 'Mein Spielplan besteht aus sechseckigen Feldern.', 'Früher hieß ich „Die Siedler von …“.'], 'Catan', ['Carcassonne', 'Zug um Zug', 'El Grande']);
  hj('spiele', 2, 'Welches Spiel ist gesucht?', ['Ich bin ein Detektivspiel.', 'Ich erschien 1949 in Großbritannien.', 'Ein Mordfall muss aufgeklärt werden.', 'Man sucht Täter, Tatwaffe und Tatort.', 'Verdächtig sind u. a. Oberst von Gatow und Fräulein Gloria.'], 'Cluedo', ['Scotland Yard', 'Mysterium', 'Wer ist es?']);
  hj('spiele', 2, 'Welches Spiel ist gesucht?', ['Ich bin ein Legespiel.', 'Klaus-Jürgen Wrede hat mich erfunden.', 'Man legt Landschaftsplättchen aneinander.', 'Städte, Straßen und Klöster bringen Punkte.', 'Ich bin nach einer französischen Stadt benannt.'], 'Carcassonne', ['Catan', 'Azul', 'Alhambra']);
  hj('spiele', 2, 'Welches Spiel ist gesucht?', ['Ich bin ein Wortspiel.', 'Erfunden wurde ich 1938, damals unter anderem Namen.', 'Man legt Buchstaben auf ein Raster.', 'Bestimmte Felder verdoppeln oder verdreifachen die Punkte.', 'Jeder Buchstabenstein hat einen eigenen Punktwert.'], 'Scrabble', ['Boggle', 'Bananagrams', 'Activity']);
  hj('spiele', 2, 'Welches Spiel ist gesucht?', ['Ich bin ein Würfelspiel.', 'Man spielt mich mit fünf Würfeln.', 'Man füllt nach und nach einen Block mit Feldern.', 'Full House und große Straße bringen Punkte.', 'In den USA heiße ich Yahtzee.'], 'Kniffel', ['Mäxchen', 'Qwixx', 'Ganz schön clever']);
  hj('spiele', 3, 'Welches Spiel ist gesucht?', ['Ich bin ein Strategiespiel für zwei.', 'Mein Brett hat 19 mal 19 Schnittpunkte.', 'Meine Steine werden gesetzt, nicht gezogen.', 'Man versucht, Gebiete zu umzingeln.', 'Ich stamme aus China und werde mit schwarzen und weißen Steinen gespielt.'], 'Go', ['Schach', 'Mühle', 'Shōgi']);
  hj('spiele', 2, 'Welches Spiel ist gesucht?', ['Ich bin ein Kartenspiel.', 'Man spielt mich meist zu viert.', 'Man muss Stiche mit möglichst vielen Augen holen.', 'Jede Karte gibt es bei mir zweimal.', 'Die Kreuz-Damen heißen bei mir „die Alten“.'], 'Doppelkopf', ['Skat', 'Schafkopf', 'Bridge']);
  hj('allg', 1, 'Was ist gesucht?', ['Mich gibt es in fast jedem Haushalt.', 'Ich kann analog oder digital sein.', 'Ich zeige meist zwölf Stunden auf einmal.', 'Meine Zeiger drehen sich im Kreis.', 'Ich sage dir, wie spät es ist.'], 'Uhr', ['Thermometer', 'Barometer', 'Kompass']);
  hj('film', 2, 'Welcher Film ist gesucht?', ['Ich bin ein Science-Fiction-Film.', 'Ich kam 1999 in die Kinos.', 'Meine Hauptfigur arbeitet als Programmierer.', 'Er muss zwischen einer roten und einer blauen Pille wählen.', 'Meine Welt ist in Wahrheit eine Computersimulation.'], 'Matrix', ['eXistenZ', 'Blade Runner', 'Dark City']);
  hj('musik', 2, 'Welche Band ist gesucht?', ['Wir sind eine britische Rockband.', 'Unser Album von 1973 zeigt ein Prisma auf dem Cover.', 'Unser Bassist Roger Waters verließ die Band später.', 'Ein berühmtes Album von uns heißt „The Wall“.', 'In „Another Brick in the Wall“ singt ein Kinderchor.'], 'Pink Floyd', ['The Who', 'Genesis', 'Deep Purple']);
  hj('gesch', 2, 'Wer ist gesucht?', ['Ich war eine britische Monarchin.', 'Ich regierte über 60 Jahre.', 'Ich wurde 1876 zur Kaiserin von Indien ernannt.', 'Mein Sohn Edward VII. folgte mir auf den Thron.', 'Nach mir ist ein ganzes Zeitalter benannt.'], 'Königin Victoria', ['Elisabeth I.', 'Maria Stuart', 'Anne']);
  hj('nostalgie', 2, 'Was ist gesucht?', ['Ich war ein tragbares Musikgerät.', 'Ich kam von Sony.', 'Ich spielte Kassetten ab.', 'Man hörte mich unterwegs mit Kopfhörern.', 'Mein Name wurde zum Begriff für alle tragbaren Kassettenspieler.'], 'Walkman', ['Discman', 'iPod', 'MiniDisc-Player']);
  hj('sprache', 2, 'Welche Redewendung ist gesucht?', ['Ich bin eine deutsche Redewendung.', 'In mir kommt etwas aus dem Werkzeugkasten vor.', 'Man sagt mich, wenn jemand genau das Richtige sagt.', 'Ein Handwerker trifft dabei genau sein Ziel.', 'In mir kommen ein Nagel und ein Kopf vor.'], 'Den Nagel auf den Kopf treffen', ['Um den heißen Brei reden', 'Ins Fettnäpfchen treten', 'Auf dem Holzweg sein']);

  /* --- Höher oder tiefer --- */
  ho('reality', 2, ['Welche Show startete in Deutschland früher?', 'Welche Show startete in Deutschland später?'], ['Love Island', '2017'], ['Temptation Island', '2019']);
  ho('reality', 3, ['Welche Show startete in Deutschland früher?', 'Welche Show startete in Deutschland später?'], ['Hochzeit auf den ersten Blick', '2014'], ['Love Island', '2017']);
  ho('reality', 2, ['Welche Show startete in Deutschland früher?', 'Welche Show startete in Deutschland später?'], ['Bachelor in Paradise', '2018'], ['Temptation Island', '2019']);
  ho('reality', 3, ['Welche Show startete in Deutschland früher?', 'Welche Show startete in Deutschland später?'], ['Prince Charming', '2019'], ['Are You The One?', '2020']);
  ho('reality', 2, ['Welche Show startete in Deutschland früher?', 'Welche Show startete in Deutschland später?'], ['Die Bachelorette', '2004'], ['Bauer sucht Frau', '2005']);
  ho('reality', 2, ['Welche Show startete in Deutschland früher?', 'Welche Show startete in Deutschland später?'], ['Promi Big Brother', '2013'], ['Love Island', '2017']);
  ho('promis', 2, ['Wer ist älter?', 'Wer ist jünger?'], ['Lady Gaga', 'geb. 1986'], ['Adele', 'geb. 1988']);
  ho('promis', 2, ['Wer ist älter?', 'Wer ist jünger?'], ['Rihanna', 'geb. 1988'], ['Taylor Swift', 'geb. 1989']);
  ho('promis', 3, ['Wer ist älter?', 'Wer ist jünger?'], ['Brad Pitt', 'geb. 1963'], ['Keanu Reeves', 'geb. 1964']);
  ho('promis', 2, ['Wer ist älter?', 'Wer ist jünger?'], ['Emma Watson', 'geb. 1990'], ['Zendaya', 'geb. 1996']);
  ho('promis', 2, ['Wer ist älter?', 'Wer ist jünger?'], ['Vin Diesel', 'geb. 1967'], ['Dwayne Johnson', 'geb. 1972']);
  ho('promis', 2, ['Wer ist älter?', 'Wer ist jünger?'], ['Meryl Streep', 'geb. 1949'], ['Julia Roberts', 'geb. 1967']);
  ho('tiere', 2, ['Welches Tier hat mehr Beine?', 'Welches Tier hat weniger Beine?'], ['Tausendfüßer', 'je nach Art bis über 1.000'], ['Assel', '14']);
  ho('tiere', 3, ['Welches Tier ist länger trächtig?', 'Welches Tier ist kürzer trächtig?'], ['Nashorn', 'ca. 15–16 Monate'], ['Pferd', 'ca. 11 Monate']);
  ho('tiere', 2, ['Welcher Vogel hat die größere Flügelspannweite?', 'Welcher Vogel hat die kleinere Flügelspannweite?'], ['Wanderalbatros', 'bis ca. 3,5 m'], ['Steinadler', 'bis ca. 2,3 m']);
  ho('tiere', 3, ['Welches Tier hat mehr Halswirbel?', 'Welches Tier hat weniger Halswirbel?'], ['Dreifinger-Faultier', 'meist 9'], ['Giraffe', '7']);
  ho('tiere', 3, ['Welches Tier hat mehr Zähne?', 'Welches Tier hat weniger Zähne?'], ['Riesengürteltier', 'bis zu 100'], ['Hund', '42']);
  ho('spiele', 2, ['Welches Spiel hat mehr Spielsteine?', 'Welches Spiel hat weniger Spielsteine?'], ['Rummikub', '106'], ['Domino (Doppel-Sechs)', '28']);
  ho('spiele', 2, ['Welches Spiel hat mehr Spielfiguren?', 'Welches Spiel hat weniger Spielfiguren?'], ['Dame', '24'], ['Mensch ärgere dich nicht (4 Spieler)', '16']);
  ho('spiele', 2, ['Was hat mehr Karten?', 'Was hat weniger Karten?'], ['Bridge-Blatt', '52'], ['Skat-Blatt', '32']);
  ho('geo', 2, ['Welcher See ist tiefer?', 'Welcher See ist flacher?'], ['Baikalsee', '1.642 m'], ['Bodensee', '251 m']);
  ho('geo', 2, ['Welcher Wasserfall ist höher?', 'Welcher Wasserfall ist niedriger?'], ['Salto Ángel', '979 m'], ['Niagarafälle', 'ca. 51 m']);
  ho('geo', 3, ['Welche Insel ist größer?', 'Welche Insel ist kleiner?'], ['Madagaskar', 'ca. 587.000 km²'], ['Honshu (Japans Hauptinsel)', 'ca. 228.000 km²']);
  ho('geo', 3, ['Welches Land ist größer?', 'Welches Land ist kleiner?'], ['Algerien', 'ca. 2,38 Mio. km²'], ['Saudi-Arabien', 'ca. 2,15 Mio. km²']);
  ho('geo', 2, ['Welcher Fluss ist länger?', 'Welcher Fluss ist kürzer?'], ['Jangtsekiang', 'ca. 6.300 km'], ['Mississippi', 'ca. 3.770 km']);
  ho('gesch', 2, ['Was geschah früher?', 'Was geschah später?'], ['Erfindung des Buchdrucks durch Gutenberg', 'um 1450'], ['Beginn der Reformation', '1517']);
  ho('gesch', 3, ['Was wurde früher eröffnet?', 'Was wurde später eröffnet?'], ['Eiffelturm', '1889'], ['Tower Bridge', '1894']);
  ho('gesch', 1, ['Wer wurde früher geboren?', 'Wer wurde später geboren?'], ['William Shakespeare', '1564'], ['Johann Wolfgang von Goethe', '1749']);
  ho('film', 2, ['Welcher Film kam früher ins Kino?', 'Welcher Film kam später ins Kino?'], ['E.T. – Der Außerirdische', '1982'], ['Ghostbusters', '1984']);
  ho('film', 3, ['Welche Filmreihe startete früher?', 'Welche Filmreihe startete später?'], ['James Bond', '1962'], ['Planet der Affen', '1968']);
  ho('film', 2, ['Welche Serie startete früher?', 'Welche Serie startete später?'], ['The Office (USA)', '2005'], ['The Big Bang Theory', '2007']);
  ho('film', 2, ['Welcher Film kam früher ins Kino?', 'Welcher Film kam später ins Kino?'], ['Terminator', '1984'], ['Stirb langsam', '1988']);
  ho('musik', 2, ['Welches Album erschien früher?', 'Welches Album erschien später?'], ['„Nevermind“ von Nirvana', '1991'], ['„Dookie“ von Green Day', '1994']);
  ho('musik', 3, ['Wer wurde früher geboren?', 'Wer wurde später geboren?'], ['Freddie Mercury', '1946'], ['David Bowie', '1947']);
  ho('musik', 2, ['Welches Album erschien früher?', 'Welches Album erschien später?'], ['„The Joshua Tree“ von U2', '1987'], ['„Nevermind“ von Nirvana', '1991']);
  ho('wiss', 3, ['Was hat die höhere Dichte?', 'Was hat die geringere Dichte?'], ['Osmium', 'ca. 22,6 g/cm³'], ['Gold', 'ca. 19,3 g/cm³']);
  ho('wiss', 1, ['Was hat den größeren Durchmesser?', 'Was hat den kleineren Durchmesser?'], ['Sonne', 'ca. 1,39 Mio. km'], ['Jupiter', 'ca. 140.000 km']);
  ho('essen', 2, ['Was hat mehr Eiweiß (pro 100 g)?', 'Was hat weniger Eiweiß (pro 100 g)?'], ['Parmesan', 'ca. 35 g'], ['Hühnerei', 'ca. 13 g']);
  ho('essen', 3, ['Was hat mehr Vitamin C (pro 100 g)?', 'Was hat weniger Vitamin C (pro 100 g)?'], ['Sanddornbeeren', 'ca. 450 mg'], ['Kiwi', 'ca. 90 mg']);
  ho('tech', 2, ['Was gab es zuerst?', 'Was gab es später?'], ['World Wide Web', '1991'], ['Google-Suche', '1998']);
  ho('tech', 2, ['Was kam früher auf den Markt?', 'Was kam später auf den Markt?'], ['Game Boy', '1989'], ['PlayStation', '1994']);
  ho('tech', 2, ['Was erschien früher?', 'Was erschien später?'], ['Firefox 1.0', '2004'], ['Google Chrome', '2008']);
  ho('nostalgie', 3, ['Was erschien früher?', 'Was erschien später?'], ['Windows 95', '1995'], ['Tamagotchi', '1996']);
  ho('sport', 1, ['Welche Strecke ist länger?', 'Welche Strecke ist kürzer?'], ['Halbmarathon', '21,1 km'], ['10.000-Meter-Lauf', '10 km']);
  ho('gaming', 2, ['Welches Spiel erschien früher?', 'Welches Spiel erschien später?'], ['The Legend of Zelda', '1986'], ['Sonic the Hedgehog', '1991']);
  ho('gaming', 3, ['Welche Konsole erschien früher?', 'Welche Konsole erschien später?'], ['Atari 2600', '1977'], ['NES (in Europa)', '1986']);
  ho('gaming', 2, ['Welches Spiel erschien früher?', 'Welches Spiel erschien später?'], ['Tomb Raider', '1996'], ['Half-Life', '1998']);
  ho('allg', 1, ['Was ist höher?', 'Was ist niedriger?'], ['Berliner Fernsehturm', '368 m'], ['Kölner Dom', '157 m']);

  /* --- 3 Wahrheiten, 1 Lüge (die Lüge steht zuerst) --- */
  lg('reality', 2, 'Dschungelcamp', ['Die erste Staffel moderierte Günther Jauch.', 'Die erste deutsche Staffel lief 2004.', 'Sonja Zietlow moderierte schon die erste Staffel.', 'Dirk Bach moderierte mehrere Staffeln.']);
  lg('reality', 1, 'Big Brother', ['Die erste deutsche Staffel startete 1998.', 'Die Kandidaten werden rund um die Uhr gefilmt.', 'Das Format stammt aus den Niederlanden.', 'Der Titel spielt auf George Orwells Roman „1984“ an.']);
  lg('reality', 2, 'Germany’s Next Topmodel', ['Die Show wurde ursprünglich von RTL entwickelt.', 'Heidi Klum moderiert die Show.', 'Die erste Staffel lief 2006.', 'Die Kandidatinnen laufen regelmäßig über den Laufsteg.']);
  lg('reality', 2, 'Bauer sucht Frau', ['Die Sendung läuft bei Sat.1.', 'Inka Bause moderiert das Format.', 'Die Sendung startete 2005.', 'Es gibt auch Ausgaben in anderen Ländern.']);
  lg('reality', 2, 'Deutschland sucht den Superstar', ['Die Show lief ursprünglich bei ProSieben.', 'Alexander Klaws gewann die erste Staffel.', 'Dieter Bohlen saß schon in der ersten Jury.', 'Die erste Staffel lief 2002.']);
  lg('reality', 3, 'The Voice of Germany', ['Die Kandidaten müssen in jeder Runde ein Instrument spielen.', 'Bei den Blind Auditions sitzen die Coaches mit dem Rücken zur Bühne.', 'Das Format stammt aus den Niederlanden.', 'Die deutsche Ausgabe startete 2011.']);
  lg('reality', 2, 'Das Sommerhaus der Stars', ['Die Show wird von Heidi Klum moderiert.', 'Das Format startete 2016.', 'Prominente Paare leben zusammen unter einem Dach.', 'Die Paare treten in Spielen gegeneinander an.']);
  lg('reality', 3, 'Temptation Island', ['Die Paare dürfen sich jeden Abend sehen.', 'Die Paare werden getrennt untergebracht.', 'Die Kandidaten treffen auf Singles.', 'In Deutschland lief die Show erstmals 2019.']);
  lg('reality', 2, 'Love Island', ['Die Show wird nur mit verheirateten Paaren besetzt.', 'Das Format stammt aus Großbritannien.', 'Die deutsche Ausgabe startete 2017.', 'Die Kandidaten leben zusammen in einer Villa.']);
  lg('promis', 2, 'Leonardo DiCaprio', ['Er wurde in New York geboren.', 'Er spielte in „Titanic“ mit.', 'Seinen ersten Oscar als Hauptdarsteller bekam er für „The Revenant“.', 'Er spielte in „Inception“ mit.']);
  lg('promis', 2, 'Brad Pitt', ['Er spielte den Joker in „The Dark Knight“.', 'Er wurde 1963 geboren.', 'Er spielte in „Fight Club“ mit.', 'Er gewann einen Oscar für „Once Upon a Time in Hollywood“.']);
  lg('promis', 2, 'Johnny Depp', ['Er wurde in Großbritannien geboren.', 'Er spielte Captain Jack Sparrow.', 'Er spielte in „Edward mit den Scherenhänden“.', 'Er spielte Willy Wonka in „Charlie und die Schokoladenfabrik“.']);
  lg('promis', 2, 'Tom Hanks', ['Er spielte Indiana Jones.', 'Er spielte in „Forrest Gump“ mit.', 'Er gewann zwei Oscars als bester Hauptdarsteller.', 'Er spielte die Hauptrolle in „Cast Away“.']);
  lg('promis', 1, 'Arnold Schwarzenegger', ['Er spielte Rocky Balboa.', 'Er wurde in Österreich geboren.', 'Er war Gouverneur von Kalifornien.', 'Er gewann den Titel Mister Olympia.']);
  lg('promis', 2, 'Beyoncé', ['Sie spielte die Hauptrolle in „Pretty Woman“.', 'Sie war Mitglied von Destiny’s Child.', 'Sie wurde in Houston geboren.', 'Sie veröffentlichte das Album „Lemonade“.']);
  lg('promis', 3, 'Madonna', ['Sie stammt aus Kanada.', 'Sie wurde 1958 geboren.', 'Ihr Album „Like a Virgin“ erschien 1984.', 'Sie spielte im Film „Evita“ die Hauptrolle.']);
  lg('promis', 2, 'Rihanna', ['Sie war Sängerin der No Angels.', 'Sie wurde auf Barbados geboren.', 'Ihr bürgerlicher Name ist Robyn Rihanna Fenty.', 'Sie veröffentlichte das Album „Anti“.']);
  lg('promis', 2, 'Keanu Reeves', ['Er spielte den Terminator.', 'Er wurde in Beirut geboren.', 'Er spielte Neo in „Matrix“.', 'Er spielte John Wick.']);
  lg('promis', 3, 'Meryl Streep', ['Sie spielte die Hauptrolle in „Titanic“.', 'Sie gewann drei Oscars.', 'Sie spielte in „Der Teufel trägt Prada“ mit.', 'Sie wurde in New Jersey geboren.']);
  lg('tiere', 2, 'Elefanten', ['Elefanten haben vier Kniegelenke an jedem Bein.', 'Elefanten können mit dem Rüssel riechen.', 'Afrikanische Elefanten haben größere Ohren als Asiatische.', 'Elefanten sind die größten Landtiere.']);
  lg('tiere', 3, 'Katzen', ['Katzen können Süßes schmecken.', 'Katzen haben Tasthaare.', 'Katzen haben an den Vorderpfoten fünf Zehen.', 'Katzen können ihre Krallen einziehen.']);
  lg('tiere', 2, 'Haie', ['Haie haben ein Skelett aus Knochen.', 'Haie verlieren im Leben Tausende Zähne.', 'Manche Haiarten müssen ständig schwimmen.', 'Haie haben mehrere Zahnreihen.']);
  lg('tiere', 2, 'Pinguine', ['Alle Pinguinarten leben nur in der Antarktis.', 'Pinguine sind Vögel.', 'Kaiserpinguine brüten in der Antarktis.', 'Die Flügel der Pinguine sind zu Flossen umgebildet.']);
  lg('tiere', 3, 'Kraken', ['Kraken haben ein knöchernes Innenskelett.', 'Kraken haben drei Herzen.', 'Ihr Blut enthält den kupferhaltigen Farbstoff Hämocyanin.', 'Kraken haben acht Arme.']);
  lg('tiere', 2, 'Bienen', ['Alle Bienenarten bilden große Honigvölker.', 'Honigbienen verständigen sich durch Tänze.', 'Eine Bienenkönigin kann mehrere Jahre alt werden.', 'Bienen bestäuben zahlreiche Pflanzen.']);
  lg('tiere', 1, 'Delfine', ['Delfine legen Eier im Wasser ab.', 'Delfine sind Säugetiere.', 'Delfine atmen durch ein Blasloch.', 'Delfine gehören zu den Zahnwalen.']);
  lg('tiere', 3, 'Giraffen', ['Giraffen haben über zwanzig Halswirbel.', 'Giraffen haben knöcherne, mit Fell bedeckte Hörnchen.', 'Giraffen haben eine bläulich-dunkle Zunge.', 'Giraffen schlafen oft nur kurz am Stück.']);
  lg('tiere', 2, 'Schmetterlinge', ['Jeder Schmetterling lebt mehrere Jahre als erwachsenes Tier.', 'Schmetterlinge schmecken mit den Füßen.', 'Schmetterlinge entwickeln sich aus Raupen.', 'Schmetterlingsflügel sind mit Schuppen bedeckt.']);
  lg('tiere', 3, 'Krokodile', ['Krokodile sind enger mit Eidechsen verwandt als mit Vögeln.', 'Krokodile können ihre Zunge nicht herausstrecken.', 'Krokodile haben ein Herz mit vier Kammern.', 'Krokodile schützen ihre Augen unter Wasser mit einer Nickhaut.']);
  lg('spiele', 1, 'Schach', ['Der König darf beliebig weit ziehen.', 'Ein Schachbrett hat 64 Felder.', 'Die Dame zieht diagonal, waagerecht und senkrecht.', 'Der Springer zieht in L-Form.']);
  lg('spiele', 2, 'Skat', ['Im Skat liegen drei Karten.', 'Skat spielt man meist zu dritt.', 'Ein Skatblatt hat 32 Karten.', 'Jeder Spieler bekommt zehn Karten.']);
  lg('spiele', 2, 'Poker', ['Ein Paar schlägt einen Drilling.', 'Ein Royal Flush geht von der Zehn bis zum Ass in einer Farbe.', 'Bei Texas Hold’em gibt es Gemeinschaftskarten.', 'Ein Full House besteht aus einem Drilling und einem Paar.']);
  lg('spiele', 2, 'Monopoly', ['Auf Straßen darf man keine Häuser bauen.', 'Die Schlossallee ist die teuerste Straße.', 'Das klassische Spielbrett hat 40 Felder.', 'Nach einem Pasch darf man nochmal würfeln.']);
  lg('spiele', 1, 'UNO', ['Im klassischen UNO gibt es keine Zahlenkarten.', 'Es gibt vier Farben.', 'Die „Zieh vier“-Karte zwingt den Nächsten, vier Karten zu ziehen.', 'UNO wurde in den USA erfunden.']);
  lg('spiele', 3, 'Backgammon', ['Der Verdopplungswürfel zeigt die Zahlen 1 bis 6.', 'Man spielt mit zwei Würfeln.', 'Jeder Spieler hat 15 Steine.', 'Das Brett hat 24 Zungen.']);
  lg('spiele', 2, 'Catan', ['Das Grundspiel wird auf einem Raster aus Quadraten gespielt.', 'Catan erschien 1995.', 'Erfunden hat es Klaus Teuber.', 'Rohstoffe sind unter anderem Holz und Lehm.']);
  lg('spiele', 2, 'Scrabble', ['Das Spielbrett hat 10 mal 10 Felder.', 'Scrabble wurde in den USA erfunden.', 'Die Buchstabensteine haben unterschiedliche Punktwerte.', 'Manche Felder verdoppeln den Wortwert.']);
  lg('gaming', 1, 'Minecraft', ['Minecraft wurde von Nintendo entwickelt.', 'Creeper explodieren, wenn sie Spielern nahe kommen.', 'Das Studio heißt Mojang.', 'Die Vollversion erschien 2011.']);
  lg('gaming', 2, 'Pokémon', ['Bisasam ist ein reines Wasser-Pokémon.', 'Pikachu ist ein Elektro-Pokémon.', 'Glurak hat die Typen Feuer und Flug.', 'Mewtu hat im Pokédex die Nummer 150.']);
  lg('gaming', 2, 'The Legend of Zelda', ['Der Held heißt in allen Spielen Ganondorf.', 'Link ist meistens der spielbare Held.', 'Die Prinzessin heißt Zelda.', 'Viele Teile spielen im Land Hyrule.']);
  lg('gaming', 1, 'Super Mario', ['Mario wurde von Sega erfunden.', 'Mario ist Klempner.', 'Luigi trägt meistens Grün.', 'Bowser ist Marios häufigster Gegenspieler.']);
  lg('gaming', 2, 'PlayStation', ['Die erste PlayStation erschien vor dem Super Nintendo.', 'Die erste PlayStation erschien 1994 in Japan.', 'Die PlayStation kommt von Sony.', 'Auf der PlayStation 2 laufen viele PS1-Spiele.']);
  lg('allg', 2, 'Unser Sonnensystem', ['Die Erde ist der Sonne am nächsten.', 'Jupiter ist der größte Planet.', 'Der Mars wird auch Roter Planet genannt.', 'Die Venus ist heißer als der Merkur.']);
  lg('geo', 1, 'Europa', ['Island liegt im Mittelmeer.', 'Portugal grenzt an Spanien.', 'Die Donau fließt durch Wien.', 'Die Alpen erstrecken sich über mehrere Länder.']);
  lg('gesch', 2, 'Antike', ['Die alten Griechen kannten bereits Schießpulver.', 'Rom war zeitweise eine Republik.', 'Die Pyramiden von Gizeh stammen aus dem alten Ägypten.', 'Julius Cäsar war ein römischer Feldherr.']);
  lg('essen', 2, 'Italienische Küche', ['Carbonara wird traditionell mit Sahne zubereitet.', 'Pesto Genovese enthält Basilikum.', 'Für Risotto nimmt man Rundkornreis.', 'Gorgonzola ist ein italienischer Blauschimmelkäse.']);
  lg('nostalgie', 2, 'Technik der 2000er', ['Das erste iPhone erschien 2003.', 'Der iPod kam von Apple.', 'Das Nokia 3310 erschien im Jahr 2000.', 'Der Nintendo DS hat zwei Bildschirme.']);
  lg('sport', 2, 'Olympische Spiele', ['Die ersten Spiele in Deutschland fanden 1900 statt.', 'Die fünf Ringe stehen für die Kontinente.', 'Die ersten Spiele der Neuzeit fanden 1896 statt.', 'Die Sommerspiele 1972 fanden in München statt.']);
  lg('sprache', 2, 'Deutsche Rechtschreibung', ['„Rhythmus“ schreibt man ohne y.', '„Schifffahrt“ schreibt man mit drei f.', '„Portemonnaie“ ist eine korrekte Schreibweise.', 'Es heißt „das Fräulein“, nicht „die Fräulein“.']);

  /* --- Treffer-Brett: br('kat', schw, 'Frage', [richtige], [falsche]) – zusammen 10 --- */
  br('reality', 1, 'Welche dieser Shows sind Dating-Shows?', ['Der Bachelor', 'Die Bachelorette', 'Love Island', 'Temptation Island', 'Prince Charming', 'First Dates'], ['Das Sommerhaus der Stars', 'Let’s Dance', 'Big Brother', 'Wer wird Millionär?']);
  br('reality', 2, 'Wer saß schon in der DSDS-Jury?', ['Dieter Bohlen', 'Heino', 'Shirin David', 'Bruce Darnell', 'Pietro Lombardi', 'Mousse T.'], ['Thomas Gottschalk', 'Stefan Raab', 'Mark Forster', 'Joko Winterscheidt']);
  br('reality', 2, 'Welche dieser Shows sind international bekannte Reality-Formate?', ['Big Brother', 'Survivor', 'The Bachelor', 'The Voice', 'Love Island', 'MasterChef'], ['Tatort', 'Tagesschau', 'Wetten, dass..?', 'Wer wird Millionär?']);
  br('reality', 2, 'Welche Shows liefen bei RTL bzw. RTL+?', ['Bauer sucht Frau', 'Der Bachelor', 'Dschungelcamp', 'DSDS', 'Das Sommerhaus der Stars', 'Temptation Island'], ['Germany’s Next Topmodel', 'Promi Big Brother', 'The Voice of Germany', 'Schlag den Star']);
  br('promis', 2, 'Wer hat schon einen Oscar als Schauspieler gewonnen?', ['Leonardo DiCaprio', 'Meryl Streep', 'Tom Hanks', 'Anthony Hopkins', 'Jodie Foster', 'Denzel Washington'], ['Johnny Depp', 'Keanu Reeves', 'Harrison Ford', 'Sylvester Stallone']);
  br('promis', 1, 'Wer davon ist vor allem Sängerin?', ['Adele', 'Rihanna', 'Beyoncé', 'Madonna', 'Shakira', 'Lady Gaga'], ['Emma Watson', 'Angelina Jolie', 'Jennifer Aniston', 'Charlize Theron']);
  br('promis', 2, 'Wer wurde in Österreich geboren?', ['Arnold Schwarzenegger', 'Christoph Waltz', 'Falco', 'Conchita Wurst', 'Niki Lauda', 'Udo Jürgens'], ['Heidi Klum', 'Thomas Gottschalk', 'Til Schweiger', 'Dieter Bohlen']);
  br('promis', 3, 'Wer spielte schon James Bond?', ['Sean Connery', 'Roger Moore', 'Timothy Dalton', 'Pierce Brosnan', 'Daniel Craig'], ['Tom Cruise', 'Harrison Ford', 'Mel Gibson', 'Hugh Jackman', 'Clive Owen']);
  br('promis', 2, 'Wer war oder ist Mitglied einer Band?', ['Freddie Mercury', 'Sting', 'Bono', 'Dave Grohl', 'Mick Jagger', 'Campino'], ['Elton John', 'Ed Sheeran', 'Adele', 'Helene Fischer']);
  br('promis', 2, 'Wer ist vor allem als TV-Moderator bekannt?', ['Günther Jauch', 'Thomas Gottschalk', 'Barbara Schöneberger', 'Stefan Raab', 'Joko Winterscheidt', 'Klaas Heufer-Umlauf'], ['Dieter Bohlen', 'Boris Becker', 'Til Schweiger', 'Herbert Grönemeyer']);
  br('tiere', 1, 'Welche dieser Tiere sind Säugetiere?', ['Fledermaus', 'Delfin', 'Schnabeltier', 'Koala', 'Igel', 'Wal'], ['Pinguin', 'Krokodil', 'Hai', 'Axolotl']);
  br('tiere', 2, 'Welche dieser Tiere sind Beuteltiere?', ['Känguru', 'Koala', 'Wombat', 'Opossum', 'Tasmanischer Teufel', 'Wallaby'], ['Faultier', 'Erdmännchen', 'Biber', 'Lemur']);
  br('tiere', 2, 'Welche dieser Tiere sind Reptilien?', ['Krokodil', 'Schildkröte', 'Leguan', 'Chamäleon', 'Gecko', 'Waran'], ['Salamander', 'Axolotl', 'Molch', 'Frosch']);
  br('tiere', 1, 'Welche dieser Tiere sind Vögel?', ['Strauß', 'Pinguin', 'Kolibri', 'Albatros', 'Flamingo', 'Kakadu', 'Adler'], ['Fledermaus', 'Flughörnchen', 'Flughund']);
  br('tiere', 3, 'Welche dieser Tiere sind giftig?', ['Pfeilgiftfrosch', 'Kegelschnecke', 'Schwarze Mamba', 'Blauring-Krake', 'Skorpion', 'Steinfisch'], ['Gepard', 'Koala', 'Panda', 'Wombat']);
  br('tiere', 2, 'Welche Tiere leben von Natur aus in Australien?', ['Känguru', 'Koala', 'Wombat', 'Schnabeltier', 'Dingo', 'Emu'], ['Lama', 'Panda', 'Tiger', 'Eisbär']);
  br('spiele', 1, 'Welche dieser Spiele sind Brettspiele?', ['Catan', 'Carcassonne', 'Cluedo', 'Risiko', 'Schach', 'Backgammon'], ['Skat', 'Poker', 'UNO', 'Kniffel']);
  br('spiele', 2, 'In welchen Spielen wird gewürfelt?', ['Kniffel', 'Mensch ärgere dich nicht', 'Backgammon', 'Catan', 'Monopoly', 'Risiko'], ['Scrabble', 'UNO', 'Rommé', 'Schach']);
  br('spiele', 1, 'Welche dieser Spiele sind Kartenspiele?', ['Skat', 'Doppelkopf', 'Rommé', 'Canasta', 'Poker', 'UNO'], ['Catan', 'Schach', 'Carcassonne', 'Mühle']);
  br('spiele', 3, 'Welche Spiele wurden „Spiel des Jahres“?', ['Cascadia', 'Azul', 'Dixit', 'Carcassonne', 'Qwirkle', 'Codenames'], ['Monopoly', 'Risiko', 'Schach', 'Poker']);
  br('spiele', 2, 'Welche Begriffe gehören zum Schach?', ['Rochade', 'En passant', 'Schachmatt', 'Zugzwang', 'Gambit', 'Remis'], ['Full House', 'Royal Flush', 'Trumpf', 'Bube']);
  br('spiele', 2, 'Welche Spiele sind für genau zwei Spieler gemacht?', ['Schach', 'Dame', 'Backgammon', 'Mühle', 'Patchwork', '7 Wonders Duel'], ['Skat', 'Doppelkopf', 'Werwölfe', 'Activity']);
  br('gaming', 2, 'Welche Spiele stammen von Nintendo?', ['Super Mario Bros.', 'The Legend of Zelda', 'Metroid', 'Animal Crossing', 'Splatoon', 'Donkey Kong'], ['Sonic', 'Halo', 'Minecraft', 'The Witcher']);
  br('gaming', 1, 'Wer gehört zu den Pokémon?', ['Pikachu', 'Glurak', 'Mewtu', 'Bisasam', 'Evoli', 'Relaxo'], ['Sonic', 'Kirby', 'Yoshi', 'Crash Bandicoot']);
  br('gaming', 2, 'Welche Spiele sind Rollenspiele?', ['The Witcher 3', 'Skyrim', 'Final Fantasy VII', 'Baldur’s Gate 3', 'Dragon Age', 'Mass Effect'], ['FIFA', 'Tetris', 'Pac-Man', 'Mario Kart']);
  br('gaming', 3, 'Welche Spiele stammen von Rockstar Games?', ['GTA V', 'Red Dead Redemption 2', 'Bully', 'Max Payne 3', 'L.A. Noire', 'GTA: San Andreas'], ['The Witcher 3', 'Skyrim', 'Halo 3', 'Minecraft']);
  br('geo', 2, 'Welche Länder grenzen an Italien?', ['Frankreich', 'Schweiz', 'Österreich', 'Slowenien', 'San Marino', 'Vatikanstadt'], ['Spanien', 'Kroatien', 'Griechenland', 'Ungarn']);
  br('geo', 1, 'Welche Länder grenzen an Deutschland?', ['Frankreich', 'Polen', 'Österreich', 'Schweiz', 'Dänemark', 'Belgien', 'Tschechien'], ['Italien', 'Ungarn', 'Schweden']);
  br('essen', 2, 'Welche Lebensmittel werden fermentiert?', ['Sauerkraut', 'Kimchi', 'Joghurt', 'Kefir', 'Miso', 'Tempeh'], ['Olivenöl', 'Zucker', 'Reis', 'Weißmehl']);

  /* --- Zuordnen: zu('kat', schw, 'Ordne zu: links → rechts', [[links, rechts] × 4]) --- */
  zu('reality', 2, 'Show → Sender', [['Dschungelcamp', 'RTL'], ['Germany’s Next Topmodel', 'ProSieben'], ['Promi Big Brother', 'Sat.1'], ['Love Island', 'RTL Zwei']]);
  zu('reality', 2, 'Show → Moderatorin', [['Bauer sucht Frau', 'Inka Bause'], ['Dschungelcamp', 'Sonja Zietlow'], ['Germany’s Next Topmodel', 'Heidi Klum'], ['Let’s Dance', 'Victoria Swarovski']]);
  zu('reality', 2, 'Show → Gewinner der 1. Staffel', [['DSDS', 'Alexander Klaws'], ['Big Brother', 'John Milz'], ['Germany’s Next Topmodel', 'Lena Gercke'], ['The Voice of Germany', 'Ivy Quainoo']]);
  zu('reality', 3, 'Format → Herkunftsland', [['Big Brother', 'Niederlande'], ['Der Bachelor', 'USA'], ['Survivor', 'Schweden'], ['Love Island', 'Großbritannien']]);
  zu('reality', 2, 'Show → Konzept', [['Temptation Island', 'Treuetest'], ['Der Bachelor', 'Rosenvergabe'], ['Let’s Dance', 'Tanzwettbewerb'], ['The Voice', 'Blind Auditions']]);
  zu('promis', 2, 'Sänger → Band', [['Bono', 'U2'], ['Sting', 'The Police'], ['Campino', 'Die Toten Hosen'], ['Kurt Cobain', 'Nirvana']]);
  zu('promis', 2, 'Schauspieler → Rolle', [['Keanu Reeves', 'Neo'], ['Johnny Depp', 'Jack Sparrow'], ['Tom Hanks', 'Forrest Gump'], ['Hugh Jackman', 'Wolverine']]);
  zu('promis', 2, 'Star → Geburtsland', [['Shakira', 'Kolumbien'], ['Rihanna', 'Barbados'], ['Céline Dion', 'Kanada'], ['Enrique Iglesias', 'Spanien']]);
  zu('promis', 3, 'Bürgerlicher Name → Künstlername', [['Stefani Germanotta', 'Lady Gaga'], ['Robyn Fenty', 'Rihanna'], ['Alecia Moore', 'Pink'], ['Katheryn Hudson', 'Katy Perry']]);
  zu('promis', 3, 'Schauspieler → Oscar-Film', [['Leonardo DiCaprio', 'The Revenant'], ['Tom Hanks', 'Philadelphia'], ['Anthony Hopkins', 'Das Schweigen der Lämmer'], ['Joaquin Phoenix', 'Joker']]);
  zu('tiere', 1, 'Tier → Tiergruppe', [['Frosch', 'Amphibien'], ['Schlange', 'Reptilien'], ['Adler', 'Vögel'], ['Delfin', 'Säugetiere']]);
  zu('tiere', 1, 'Tier → Lebensraum', [['Eisbär', 'Arktis'], ['Koala', 'Australien'], ['Panda', 'China'], ['Lama', 'Anden']]);
  zu('tiere', 1, 'Tier → Nachwuchs', [['Pferd', 'Fohlen'], ['Schaf', 'Lamm'], ['Schwein', 'Ferkel'], ['Reh', 'Kitz']]);
  zu('tiere', 2, 'Tier → Besonderheit', [['Oktopus', 'Drei Herzen'], ['Giraffe', 'Längster Hals'], ['Fledermaus', 'Fliegendes Säugetier'], ['Chamäleon', 'Augen bewegen sich unabhängig']]);
  zu('tiere', 2, 'Tier → Lieblingsfutter', [['Koala', 'Eukalyptus'], ['Panda', 'Bambus'], ['Ameisenbär', 'Ameisen'], ['Pottwal', 'Tintenfische']]);
  zu('tiere', 2, 'Tiere → Gruppenname', [['Wölfe', 'Rudel'], ['Fische', 'Schwarm'], ['Bienen', 'Volk'], ['Kühe', 'Herde']]);
  zu('tiere', 3, 'Tier → Tierklasse', [['Spinne', 'Spinnentiere'], ['Hummer', 'Krebstiere'], ['Schmetterling', 'Insekten'], ['Tintenfisch', 'Weichtiere']]);
  zu('spiele', 1, 'Spiel → Spielmaterial', [['Schach', 'Figuren'], ['Scrabble', 'Buchstabensteine'], ['Kniffel', 'Würfel'], ['Rommé', 'Spielkarten']]);
  zu('spiele', 2, 'Spiel → Ziel', [['Monopoly', 'Vermögen aufbauen'], ['Cluedo', 'Mord aufklären'], ['Catan', 'Siedlungen bauen'], ['Risiko', 'Gebiete erobern']]);
  zu('spiele', 2, 'Kartenspiel → Kartenzahl', [['Skat', '32'], ['Doppelkopf', '48'], ['Poker', '52'], ['Canasta', '108']]);
  zu('spiele', 2, 'Schachfigur → Zug', [['Turm', 'Gerade Linien'], ['Läufer', 'Diagonal'], ['Springer', 'L-Form'], ['König', 'Ein Feld']]);
  zu('spiele', 3, 'Spiel → Erfinder', [['Catan', 'Klaus Teuber'], ['Carcassonne', 'Klaus-Jürgen Wrede'], ['Dixit', 'Jean-Louis Roubira'], ['Scrabble', 'Alfred Mosher Butts']]);
  zu('spiele', 1, 'Spiel → Was man tut', [['Memory', 'Paare finden'], ['Tabu', 'Begriffe umschreiben'], ['Activity', 'Begriffe darstellen'], ['Vier gewinnt', 'Vier in eine Reihe']]);
  zu('spiele', 2, 'Spiel → Spielerzahl', [['Schach', '2'], ['Skat', '3'], ['Doppelkopf', '4'], ['Mensch ärgere dich nicht', '2–4']]);
  zu('gaming', 2, 'Spiel → Entwickler', [['Minecraft', 'Mojang'], ['The Witcher 3', 'CD Projekt Red'], ['Fortnite', 'Epic Games'], ['The Last of Us', 'Naughty Dog']]);
  zu('gaming', 2, 'Figur → Spielreihe', [['Link', 'The Legend of Zelda'], ['Kratos', 'God of War'], ['Sonic', 'Sonic the Hedgehog'], ['Master Chief', 'Halo']]);
  zu('gaming', 2, 'Pokémon → Typ', [['Glumanda', 'Feuer'], ['Schiggy', 'Wasser'], ['Bisasam', 'Pflanze/Gift'], ['Pikachu', 'Elektro']]);
  zu('gaming', 1, 'Konsole → Hersteller', [['PlayStation', 'Sony'], ['Xbox', 'Microsoft'], ['Switch', 'Nintendo'], ['Mega Drive', 'Sega']]);
  zu('gaming', 3, 'Spiel → Erscheinungsjahr', [['Pac-Man', '1980'], ['Tetris', '1984'], ['Super Mario Bros.', '1985'], ['Minecraft', '2011']]);
  zu('geo', 2, 'Land → Hauptstadt', [['Australien', 'Canberra'], ['Kanada', 'Ottawa'], ['Brasilien', 'Brasília'], ['Türkei', 'Ankara']]);
  zu('geo', 2, 'Land → Währung', [['Japan', 'Yen'], ['Schweiz', 'Franken'], ['Großbritannien', 'Pfund'], ['Polen', 'Złoty']]);
  zu('geo', 2, 'Land → höchster Berg', [['Deutschland', 'Zugspitze'], ['Österreich', 'Großglockner'], ['Frankreich', 'Mont Blanc'], ['Nepal', 'Mount Everest']]);
  zu('geo', 1, 'Fluss → Stadt', [['Themse', 'London'], ['Seine', 'Paris'], ['Tiber', 'Rom'], ['Spree', 'Berlin']]);
  zu('geo', 1, 'Land → Kontinent', [['Ägypten', 'Afrika'], ['Thailand', 'Asien'], ['Peru', 'Südamerika'], ['Neuseeland', 'Ozeanien']]);
  zu('film', 2, 'Film → Regisseur', [['Pulp Fiction', 'Quentin Tarantino'], ['Titanic', 'James Cameron'], ['Jurassic Park', 'Steven Spielberg'], ['Inception', 'Christopher Nolan']]);
  zu('film', 2, 'Film → Hauptdarsteller', [['Forrest Gump', 'Tom Hanks'], ['Matrix', 'Keanu Reeves'], ['Gladiator', 'Russell Crowe'], ['Der Pate', 'Marlon Brando']]);
  zu('film', 2, 'Film → Erscheinungsjahr', [['Der Pate', '1972'], ['E.T.', '1982'], ['Titanic', '1997'], ['Avatar', '2009']]);
  zu('film', 2, 'Filmreihe → Schauplatz', [['Star Wars', 'Tatooine'], ['Harry Potter', 'Hogwarts'], ['Der Herr der Ringe', 'Mittelerde'], ['Jurassic Park', 'Isla Nublar']]);
  zu('musik', 2, 'Band → Sänger', [['Queen', 'Freddie Mercury'], ['Nirvana', 'Kurt Cobain'], ['Die Ärzte', 'Farin Urlaub'], ['Rammstein', 'Till Lindemann']]);
  zu('musik', 3, 'Musiker → Instrument', [['Eric Clapton', 'Gitarre'], ['Louis Armstrong', 'Trompete'], ['Yo-Yo Ma', 'Cello'], ['Herbie Hancock', 'Klavier']]);
  zu('musik', 2, 'Album → Interpret', [['Thriller', 'Michael Jackson'], ['Back to Black', 'Amy Winehouse'], ['Nevermind', 'Nirvana'], ['Purple Rain', 'Prince']]);
  zu('essen', 1, 'Gericht → Herkunftsland', [['Paella', 'Spanien'], ['Pho', 'Vietnam'], ['Sushi', 'Japan'], ['Moussaka', 'Griechenland']]);
  zu('essen', 3, 'Käse → Milch', [['Mozzarella di Bufala', 'Büffelmilch'], ['Feta', 'Schafmilch'], ['Gouda', 'Kuhmilch'], ['Sainte-Maure', 'Ziegenmilch']]);
  zu('essen', 2, 'Nudelsorte → Form', [['Penne', 'Röhrchen'], ['Farfalle', 'Schmetterlinge'], ['Fusilli', 'Spiralen'], ['Conchiglie', 'Muscheln']]);
  zu('gesch', 2, 'Person → Ereignis', [['Martin Luther', 'Reformation'], ['Neil Armstrong', 'Mondlandung'], ['Julius Cäsar', 'Iden des März'], ['Nelson Mandela', 'Ende der Apartheid']]);
  zu('gesch', 1, 'Jahr → Ereignis', [['1492', 'Kolumbus erreicht Amerika'], ['1789', 'Französische Revolution'], ['1969', 'Mondlandung'], ['1989', 'Mauerfall']]);
  zu('tech', 1, 'Firma → Produkt', [['Apple', 'iPhone'], ['Sony', 'Walkman'], ['Nintendo', 'Game Boy'], ['Microsoft', 'Windows']]);
  zu('nostalgie', 3, 'Kultobjekt → Hersteller', [['Tamagotchi', 'Bandai'], ['Razr', 'Motorola'], ['Furby', 'Tiger Electronics'], ['Discman', 'Sony']]);
  zu('sport', 2, 'Sportart → Ausrüstung', [['Tennis', 'Schläger'], ['Fechten', 'Florett'], ['Golf', 'Tee'], ['Boxen', 'Handschuhe']]);
  zu('sprache', 2, 'Redewendung → Bedeutung', [['Nägel mit Köpfen machen', 'Entschlossen handeln'], ['Ins Fettnäpfchen treten', 'Etwas Peinliches tun'], ['Den Faden verlieren', 'Nicht mehr weiterwissen'], ['Jemandem einen Bären aufbinden', 'Jemanden anschwindeln']]);

  /* ================= v9: LIEFERUNG GEMINI TEIL 1 (geprüft, ca. die Hälfte übernommen) ================= */
  mc('sport', 2, 'Wie heißt das berühmteste Radrennen Italiens?', ['Giro d’Italia', 'Vuelta a España', 'Tour de Suisse', 'Mailand–Sanremo']);
  mc('sport', 1, 'Welche Flagge signalisiert im Motorsport das Rennende?', ['Schwarz-weiß kariert', 'Gelb-rot gestreift', 'Grün', 'Blau']);
  mc('sport', 3, 'Wie viele Runden hat ein olympischer Boxkampf der Männer?', ['3', '4', '6', '12']);
  mc('sport', 3, 'Was ruft man beim Fechten traditionell bei einem Treffer?', ['Touché', 'En garde', 'Allez', 'Prêts']);
  mc('sport', 1, 'Wie viele Spieler einer Eishockeymannschaft stehen normalerweise gleichzeitig auf dem Eis (mit Torwart)?', ['6', '5', '7', '4']);
  mc('sport', 2, 'In welcher Sportart gewann Katarina Witt zweimal olympisches Gold?', ['Eiskunstlauf', 'Eisschnelllauf', 'Ski alpin', 'Turnen']);
  mc('sport', 3, 'Wie lange dauert eine Halbzeit im Rugby Union?', ['40 Minuten', '35 Minuten', '45 Minuten', '30 Minuten']);
  mc('wiss', 2, 'Welches chemische Element hat das Zeichen „Na“?', ['Natrium', 'Neon', 'Nickel', 'Stickstoff']);
  mc('wiss', 2, 'Welche Blutgruppe gilt im Notfall als Universalspender für rote Blutkörperchen?', ['0 negativ', 'AB positiv', 'A positiv', 'B negativ']);
  mc('wiss', 3, 'Wer formulierte die drei Gesetze der Planetenbewegung?', ['Johannes Kepler', 'Galileo Galilei', 'Tycho Brahe', 'Nikolaus Kopernikus']);
  mc('wiss', 2, 'Wie heißt die Einheit des elektrischen Widerstands?', ['Ohm', 'Siemens', 'Henry', 'Farad']);
  mc('wiss', 1, 'Welches Organ filtert das Blut und bildet Urin?', ['Niere', 'Milz', 'Gallenblase', 'Schilddrüse']);
  mc('wiss', 1, 'Wo liegt bei Pflanzen- und Tierzellen der Großteil der DNA?', ['Im Zellkern', 'Im Ribosom', 'Im Lysosom', 'In der Vakuole']);
  mc('gesch', 3, 'In welchem Jahr wurde die Verfassung der USA unterzeichnet?', ['1787', '1776', '1783', '1791']);
  mc('gesch', 2, 'Welcher Seefahrer erreichte 1498 als Erster auf dem Seeweg Indien?', ['Vasco da Gama', 'Bartolomeu Dias', 'Ferdinand Magellan', 'Amerigo Vespucci']);
  mc('gesch', 1, 'Wie hieß das Schreibmaterial der alten Ägypter aus einer Sumpfpflanze?', ['Papyrus', 'Pergament', 'Tontafel', 'Bambusstreifen']);
  mc('gesch', 3, 'In welchem Jahr fand die Schlacht bei Hastings statt?', ['1066', '1215', '1314', '800']);
  mc('gesch', 3, 'Welche Stadt war in der Spätzeit Hauptstadt des Weströmischen Reiches?', ['Ravenna', 'Mailand', 'Neapel', 'Florenz']);
  mc('gesch', 1, 'Wie heißt die Bilderschrift der alten Ägypter?', ['Hieroglyphen', 'Keilschrift', 'Runen', 'Linear B']);
  mc('gesch', 2, 'Welcher Friedensschluss beendete 1648 den Dreißigjährigen Krieg?', ['Westfälischer Frieden', 'Augsburger Religionsfrieden', 'Friede von Utrecht', 'Prager Frieden']);
  mc('film', 2, 'Wie heißt das Königreich von Mufasa und Simba im deutschen „König der Löwen“?', ['Geweihtes Land', 'Narnia', 'Agrabah', 'Arendelle']);
  mc('film', 2, 'Wer führte Regie bei „Schindlers Liste“?', ['Steven Spielberg', 'Stanley Kubrick', 'Roman Polanski', 'Barry Levinson']);
  mc('film', 3, 'Wer führte Regie bei „2001: Odyssee im Weltraum“?', ['Stanley Kubrick', 'Ridley Scott', 'George Lucas', 'Arthur C. Clarke']);
  mc('musik', 1, 'Welches Instrument machte Jimi Hendrix berühmt?', ['E-Gitarre', 'Schlagzeug', 'Saxofon', 'Keyboard']);
  mc('musik', 2, 'Welche berühmte Oper schrieb Georges Bizet?', ['Carmen', 'La Traviata', 'Die Zauberflöte', 'Aida']);
  mc('musik', 2, 'Wer komponierte die „Mondscheinsonate“?', ['Ludwig van Beethoven', 'Franz Schubert', 'Frédéric Chopin', 'Robert Schumann']);
  mc('essen', 1, 'Aus welchem Land stammt das Gulasch ursprünglich?', ['Ungarn', 'Polen', 'Tschechien', 'Rumänien']);
  mc('essen', 2, 'Woraus wird das indische Gericht „Dal“ meist gekocht?', ['Linsen', 'Sojabohnen', 'Kichererbsen', 'Lupinen']);
  mc('essen', 2, 'Welcher Schweizer Käse ist für seine großen Löcher bekannt?', ['Emmentaler', 'Gruyère', 'Appenzeller', 'Raclette']);
  mc('essen', 2, 'Was ist „Ghee“ in der indischen Küche?', ['Geklärte Butter', 'Eine scharfe Chilipaste', 'Ein Fladenbrot', 'Ein Joghurtgetränk']);
  mc('essen', 2, 'Welches Getreide steckt typischerweise in deutschem Sauerteigbrot?', ['Roggen', 'Mais', 'Hirse', 'Hafer']);
  mc('spiele', 3, 'Welche Farbe haben beim deutschen Blatt die Schellen?', ['Gelb', 'Rot', 'Grün', 'Schwarz']);
  mc('gaming', 2, 'Wie heißt die Welt von „World of Warcraft“?', ['Azeroth', 'Tamriel', 'Hyrule', 'Sanctuary']);
  mc('tech', 2, 'Wofür steht die Abkürzung „URL“?', ['Uniform Resource Locator', 'Universal Routing Link', 'Unified Remote Language', 'User Resource Line']);
  mc('sprache', 1, 'Was bedeutet „auf dem Holzweg sein“?', ['Sich irren', 'Im Wald wandern', 'Holz hacken', 'Sehr müde sein']);
  mc('promis', 1, 'Wer spielt die Hauptrolle in den „Mission: Impossible“-Filmen?', ['Tom Cruise', 'Matt Damon', 'Daniel Craig', 'Harrison Ford']);
  mc('hdr', 2, 'Welcher Truchsess regiert während des Ringkriegs in Minas Tirith?', ['Denethor', 'Faramir', 'Boromir', 'Ecthelion']);
  mc('hdr', 2, 'Wo begegnen die Hobbits im Buch Tom Bombadil?', ['Im Alten Wald', 'In Moria', 'In Lothlórien', 'In Bree']);
  mc('hdr', 2, 'Über welches Elbenreich herrscht Thranduil?', ['Düsterwald', 'Bruchtal', 'Lothlórien', 'Gondolin']);
  mc('hp', 2, 'Welcher Zauberspruch lässt Gegenstände schweben?', ['Wingardium Leviosa', 'Expecto Patronum', 'Expelliarmus', 'Lumos']);
  mc('hp', 3, 'Wer ist der Hausgeist von Ravenclaw?', ['Die Graue Dame', 'Der Fast Kopflose Nick', 'Der Blutige Baron', 'Der Fette Mönch']);
  mc('hp', 3, 'Was hilft Harry im Buch, bei der zweiten Aufgabe des Trimagischen Turniers unter Wasser zu atmen?', ['Dianthuskraut', 'Alraune', 'Teufelsschlinge', 'Bubotubler']);
  mc('hp', 2, 'Wie heißt der Scherzartikelladen von Fred und George Weasley?', ['Weasleys Zauberhafte Zauberscherze', 'Honigtopf', 'Borgin & Burkes', 'Zonkos Scherzartikelladen']);
  tf('sport', 2, 'Beim Tischtennis wird ein Satz bis 21 Punkte gespielt.', false);
  tf('sport', 1, 'Usain Bolt hält den Weltrekord über 100 Meter der Männer.', true);
  tf('wiss', 2, 'Pluto gilt seit 2006 offiziell als Zwergplanet.', true);
  tf('wiss', 3, 'Wasser hat bei 4 °C seine höchste Dichte.', true);
  tf('wiss', 1, 'Schall kann sich im Vakuum ausbreiten.', false);
  tf('film', 2, '„Die Rückkehr des Königs“ gewann elf Oscars.', true);
  tf('film', 1, 'Steven Spielberg führte Regie beim ersten „Star Wars“-Film.', false);
  tf('musik', 3, 'Eine Oktave umfasst zwölf Halbtonschritte.', true);
  tf('essen', 2, 'Weißer und schwarzer Pfeffer stammen von derselben Pflanze.', true);
  tf('essen', 3, 'Olivenöl besteht größtenteils aus gesättigten Fettsäuren.', false);
  tf('spiele', 1, 'Beim Schach darf der Springer über andere Figuren springen.', true);
  tf('gaming', 2, '„Super Mario Bros.“ erschien ursprünglich für das NES.', true);
  tf('tech', 2, '„HTTP“ steht für „Hypertext Transfer Protocol“.', true);
  tf('nostalgie', 2, 'Der erste iPod kam 2001 auf den Markt.', true);
  tf('sprache', 1, 'Ein Palindrom liest sich vorwärts und rückwärts gleich.', true);
  tf('hdr', 1, 'Gandalf heißt zu Beginn der Geschichte „Gandalf der Graue“.', true);
  tf('hdr', 2, 'Samweis Gamdschie trägt den Einen Ring nie selbst.', false);
  tf('hp', 2, 'Im „Halbblutprinz“ stirbt Dumbledore durch Severus Snape.', true);
  es('gesch', 3, 'In welchem Jahr begann der Dreißigjährige Krieg?', 1618, '');
  es('film', 3, 'Wie lang ist „Die Rückkehr des Königs“ in der Kinofassung?', 201, 'Minuten');
  so('wiss', 2, 'Sortiere nach Ordnungszahl: die kleinste zuerst', [['Wasserstoff', 1], ['Kohlenstoff', 6], ['Sauerstoff', 8], ['Eisen', 26]]);
  so('gesch', 2, 'Sortiere die Ereignisse: das früheste zuerst', [['Gutenbergs Buchdruck', 'um 1450'], ['Kolumbus erreicht Amerika', 1492], ['Beginn der Reformation', 1517], ['Französische Revolution', 1789]]);
  br('sport', 1, 'Welche dieser Sportarten spielt man mit einem Ball?', ['Fußball', 'Basketball', 'Tennis', 'Golf', 'Handball', 'Volleyball'], ['Speerwurf', 'Fechten', 'Rudern', 'Bogenschießen']);
  br('sport', 2, 'Welche Begriffe gehören zum Fußball?', ['Abseits', 'Elfmeter', 'Eckball', 'Freistoß', 'Gelbe Karte', 'Anstoß'], ['Touchdown', 'Strike', 'Tie-Break', 'Birdie']);
  br('sport', 3, 'Welche Disziplinen gehören zur Leichtathletik?', ['Hochsprung', 'Kugelstoßen', 'Zehnkampf', 'Staffellauf', 'Hammerwurf', 'Gehen'], ['Dressurreiten', 'Tontaubenschießen', 'Synchronschwimmen', 'Rudern']);
  br('wiss', 1, 'Welche davon sind Planeten unseres Sonnensystems?', ['Merkur', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus'], ['Pluto', 'Mond', 'Sonne', 'Halley']);
  br('wiss', 2, 'Welche Stoffe sind chemische Elemente?', ['Gold', 'Silber', 'Sauerstoff', 'Kohlenstoff', 'Eisen', 'Helium'], ['Wasser', 'Kochsalz', 'Bronze', 'Luft']);
  br('wiss', 3, 'Welche Einheiten sind SI-Basiseinheiten?', ['Meter', 'Kilogramm', 'Sekunde', 'Ampere', 'Kelvin', 'Candela'], ['Fuß', 'Meile', 'Pfund', 'Kalorie']);
  br('gesch', 2, 'Welche Bauwerke stammen aus der Antike?', ['Pyramiden von Gizeh', 'Kolosseum', 'Parthenon', 'Pantheon in Rom', 'Hadrianswall'], ['Schloss Neuschwanstein', 'Eiffelturm', 'Kölner Dom', 'Big Ben', 'Taj Mahal']);
  br('gesch', 2, 'Wer war US-Präsident?', ['George Washington', 'Abraham Lincoln', 'Theodore Roosevelt', 'John F. Kennedy', 'Barack Obama', 'Dwight D. Eisenhower'], ['Benjamin Franklin', 'Martin Luther King', 'Alexander Hamilton', 'Henry Ford']);
  br('film', 1, 'Welche Filme gehören zur „Star Wars“-Reihe?', ['Eine neue Hoffnung', 'Das Imperium schlägt zurück', 'Die Rückkehr der Jedi-Ritter', 'Die Rache der Sith', 'Das Erwachen der Macht'], ['Dune', 'Star Trek', 'Avatar', 'Matrix', 'Interstellar']);

  /* ================= v9: LIEFERUNG GEMINI TEIL 2–6 (geprüft und korrigiert) ================= */
  br('sport', 2, 'Welche Begriffe stammen aus dem Tennis?', ['Aufschlag', 'Tie-Break', 'Volley', 'Ass', 'Doppelfehler', 'Matchball'], ['Abseits', 'Strafstoß', 'Birdie', 'Touchdown']);
  br('sport', 3, 'Wer ist schon mindestens einmal Fußball-Weltmeister der Männer geworden?', ['Brasilien', 'Deutschland', 'Italien', 'Argentinien', 'Frankreich', 'Uruguay', 'Spanien'], ['Niederlande', 'Portugal', 'Belgien']);
  br('sport', 2, 'Welche davon sind Radrennen?', ['Tour de France', 'Giro d’Italia', 'Vuelta a España', 'Paris–Roubaix', 'Mailand–Sanremo'], ['Silverstone GP', 'Daytona 500', 'Le Mans 24h', 'Monaco GP', 'Rallye Monte Carlo']);
  br('wiss', 2, 'Welche Stoffe sind bei Raumtemperatur gasförmig?', ['Sauerstoff', 'Stickstoff', 'Helium', 'Argon', 'Neon', 'Kohlendioxid'], ['Quecksilber', 'Brom', 'Gallium', 'Phosphor']);
  br('wiss', 2, 'Welche Begriffe gehören zur Zellbiologie?', ['Mitochondrium', 'Ribosom', 'Zellkern', 'Zellmembran', 'Golgi-Apparat'], ['Aorta', 'Luftröhre', 'Oberschenkelknochen', 'Großhirnrinde', 'Netzhaut']);
  br('wiss', 3, 'Welche Monde kreisen um den Saturn?', ['Titan', 'Enceladus', 'Rhea', 'Iapetus', 'Mimas'], ['Europa', 'Ganymed', 'Io', 'Kallisto', 'Triton']);
  br('gesch', 2, 'Welche Reiche gab es schon in der Antike?', ['Römisches Reich', 'Perserreich', 'Makedonisches Reich', 'Karthago', 'Babylonisches Reich'], ['Heiliges Römisches Reich', 'Osmanisches Reich', 'Britisches Weltreich', 'Preußen', 'Habsburgerreich']);
  br('gesch', 3, 'Was geschah im 18. Jahrhundert?', ['Amerikanische Unabhängigkeitserklärung', 'Französische Revolution', 'Boston Tea Party', 'Friedrich der Große wird König'], ['Westfälischer Frieden', 'Beginn des Ersten Weltkriegs', 'Luthers 95 Thesen', 'Schlacht bei Waterloo', 'Wiener Kongress', 'Mauerfall']);
  br('gesch', 2, 'Wer war deutscher Bundeskanzler?', ['Konrad Adenauer', 'Willy Brandt', 'Helmut Schmidt', 'Helmut Kohl', 'Angela Merkel'], ['Theodor Heuss', 'Richard von Weizsäcker', 'Walter Scheel', 'Frank-Walter Steinmeier', 'Gustav Heinemann']);
  br('gesch', 3, 'Welche Kulturen gab es in Amerika vor Kolumbus?', ['Inka', 'Maya', 'Azteken', 'Olmeken', 'Tolteken'], ['Minoer', 'Hethiter', 'Sumerer', 'Etrusker', 'Kuschiten']);
  br('film', 2, 'Welche Filme gewannen den Oscar als bester Film?', ['Der Pate', 'Schindlers Liste', 'Titanic', 'Parasite', 'Forrest Gump', 'Gladiator'], ['Pulp Fiction', 'Der Soldat James Ryan', 'The Social Network', 'Inception']);
  br('film', 3, 'Welche Filme sind von Quentin Tarantino?', ['Pulp Fiction', 'Reservoir Dogs', 'Kill Bill', 'Inglourious Basterds', 'Django Unchained', 'Once Upon a Time in Hollywood'], ['Goodfellas', 'Fight Club', 'Sieben', 'No Country for Old Men']);
  br('film', 3, 'Welche Filme stammen vom Studio Ghibli?', ['Chihiros Reise ins Zauberland', 'Mein Nachbar Totoro', 'Prinzessin Mononoke', 'Das wandelnde Schloss', 'Kikis kleiner Lieferservice'], ['Akira', 'Ghost in the Shell', 'Your Name', 'Spy x Family', 'Demon Slayer']);
  br('musik', 2, 'Wer stammt aus Großbritannien?', ['David Bowie', 'Amy Winehouse', 'Elton John', 'Adele', 'Sting', 'Ed Sheeran'], ['Prince', 'Madonna', 'Beyoncé', 'Bruce Springsteen']);
  br('musik', 3, 'Welche Werke stammen von Beethoven?', ['Neunte Sinfonie', 'Schicksalssinfonie', 'Fidelio', 'Für Elise', 'Pathétique'], ['Die Zauberflöte', 'Die Jahreszeiten', 'Messias', 'Der Feuervogel', 'Boléro']);
  br('musik', 2, 'Welche Instrumente sind Holzblasinstrumente?', ['Querflöte', 'Klarinette', 'Oboe', 'Fagott', 'Saxofon'], ['Trompete', 'Waldhorn', 'Posaune', 'Tuba', 'Triangel']);
  br('musik', 3, 'Welche Bands stammen aus Deutschland?', ['Kraftwerk', 'Rammstein', 'Can', 'Neu!', 'Die Ärzte', 'Tokio Hotel'], ['ABBA', 'a-ha', 'Sigur Rós', 'The Cranberries']);
  br('essen', 2, 'Welche Käsesorten stammen aus Italien?', ['Parmigiano Reggiano', 'Gorgonzola', 'Provolone', 'Pecorino Romano', 'Mozzarella di Bufala'], ['Camembert', 'Roquefort', 'Manchego', 'Emmentaler', 'Feta']);
  br('essen', 1, 'Welche Getränke werden aus Trauben gemacht?', ['Rotwein', 'Weißwein', 'Champagner', 'Portwein', 'Sherry', 'Prosecco'], ['Cidre', 'Sake', 'Whisky', 'Tequila']);
  br('essen', 3, 'Was gehört zu den klassischen Kräutern der Provence?', ['Rosmarin', 'Thymian', 'Oregano', 'Bohnenkraut', 'Majoran'], ['Koriander', 'Kardamom', 'Ingwer', 'Zitronengras', 'Wasabi']);
  br('allg', 2, 'Welche Farben sind die Grundfarben des Lichts (RGB)?', ['Rot', 'Grün', 'Blau'], ['Gelb', 'Cyan', 'Magenta', 'Orange', 'Violett', 'Weiß', 'Schwarz']);
  br('allg', 3, 'Was gehört zu den Sieben Weltwundern der Antike?', ['Cheops-Pyramide', 'Hängende Gärten', 'Artemistempel von Ephesos', 'Koloss von Rhodos', 'Leuchtturm von Alexandria'], ['Kolosseum', 'Chinesische Mauer', 'Machu Picchu', 'Stonehenge', 'Parthenon']);
  br('spiele', 1, 'Welche Karten gibt es im französischen Blatt?', ['Ass', 'König', 'Dame', 'Bube', 'Zehn'], ['Prinz', 'Herzog', 'Ritter', 'Narr', 'Kaiser']);
  br('spiele', 3, 'Welche Spiele sind Stichspiele?', ['Skat', 'Doppelkopf', 'Schafkopf', 'Bridge', 'Whist'], ['Poker', 'Black Jack', 'Roulette', 'Backgammon', 'Monopoly']);
  br('gaming', 2, 'Welche Spiele stammen von FromSoftware?', ['Dark Souls', 'Bloodborne', 'Sekiro', 'Elden Ring', 'Demon’s Souls'], ['The Witcher 3', 'God of War', 'Hollow Knight', 'Celeste', 'Starfield']);
  br('gaming', 3, 'Wen kann man in „GTA V“ als Hauptfigur spielen?', ['Michael De Santa', 'Franklin Clinton', 'Trevor Philips'], ['Carl „CJ“ Johnson', 'Tommy Vercetti', 'Niko Bellic', 'Claude Speed', 'Arthur Morgan', 'Lamar Davis', 'Lester Crest']);
  br('tiere', 2, 'Welche Tiere sind Meeressäuger?', ['Blauwal', 'Orca', 'Buckelwal', 'Großer Tümmler', 'Seekuh', 'Walross'], ['Weißer Hai', 'Hammerhai', 'Kaiserpinguin', 'Seestern']);
  br('tiere', 3, 'Welche Säugetiere legen Eier?', ['Schnabeltier', 'Kurzschnabeligel'], ['Känguru', 'Koala', 'Opossum', 'Wombat', 'Gürteltier', 'Faultier', 'Schuppentier', 'Biber']);
  br('geo', 2, 'Welche Länder liegen auf der Iberischen Halbinsel?', ['Spanien', 'Portugal', 'Andorra'], ['Italien', 'Frankreich', 'Marokko', 'Griechenland', 'Malta', 'Zypern', 'Monaco']);
  br('geo', 3, 'Welche Hauptstädte liegen in Südamerika?', ['Lima', 'Bogotá', 'Santiago de Chile', 'Buenos Aires', 'Montevideo', 'Quito'], ['San José', 'Panama-Stadt', 'Havanna', 'Kingston']);
  br('tech', 2, 'Welche davon sind Bildformate?', ['JPEG', 'PNG', 'GIF', 'SVG', 'WEBP'], ['MP3', 'WAV', 'FLAC', 'MP4', 'MKV']);
  br('tech', 3, 'Welche davon sind Netzwerkprotokolle?', ['HTTP', 'HTTPS', 'FTP', 'SSH', 'TCP', 'DNS'], ['HTML', 'CSS', 'JSON', 'XML']);
  br('nostalgie', 2, 'Welche Serien starteten in den 2000ern?', ['Lost', 'Dr. House', 'Stromberg', 'Scrubs', 'How I Met Your Mother', '24'], ['Friends', 'Seinfeld', 'Akte X', 'Buffy']);
  br('sprache', 2, 'Welche Wörter sind Palindrome?', ['Lagerregal', 'Reliefpfeiler', 'Rentner', 'Regallager', 'Ebbe'], ['Otter', 'Ananas', 'Tischler', 'Fenster', 'Koffer']);
  br('promis', 3, 'Wer hat einen Oscar für die beste Regie gewonnen?', ['Steven Spielberg', 'Martin Scorsese', 'Christopher Nolan', 'James Cameron', 'Peter Jackson'], ['Quentin Tarantino', 'Stanley Kubrick', 'Alfred Hitchcock', 'David Fincher', 'Wes Anderson']);

  zu('sport', 1, 'Disziplin → Merkmal', [['100-Meter-Lauf', 'Sprint'], ['Hochsprung', 'Latte überqueren'], ['Speerwurf', 'Wurfgerät'], ['Zehnkampf', 'Mehrkampf']]);
  zu('sport', 2, 'Turnier → Sportart', [['Wimbledon', 'Tennis'], ['Ryder Cup', 'Golf'], ['Six Nations', 'Rugby'], ['Tour de France', 'Radsport']]);
  zu('wiss', 1, 'Planet → Besonderheit', [['Jupiter', 'Größter Planet'], ['Saturn', 'Auffällige Ringe'], ['Mars', 'Roter Planet'], ['Merkur', 'Am nächsten an der Sonne']]);
  zu('wiss', 2, 'Formel → Stoff', [['H₂O', 'Wasser'], ['CO₂', 'Kohlendioxid'], ['NaCl', 'Kochsalz'], ['CH₄', 'Methan']]);
  zu('gesch', 1, 'Kultur → Bauwerk', [['Ägypter', 'Pyramiden von Gizeh'], ['Römer', 'Kolosseum'], ['Griechen', 'Parthenon'], ['Inka', 'Machu Picchu']]);
  zu('gesch', 2, 'Ereignis → Jahr', [['Mauerfall', '1989'], ['Mondlandung', '1969'], ['Untergang Pompejis', '79'], ['Beginn des 2. Weltkriegs', '1939']]);
  zu('film', 2, 'Film → Hauptdarsteller', [['Inception', 'Leonardo DiCaprio'], ['The Dark Knight', 'Christian Bale'], ['Schindlers Liste', 'Liam Neeson'], ['Casablanca', 'Humphrey Bogart']]);
  zu('essen', 2, 'Gewürz → Herkunft', [['Safran', 'Krokusnarben'], ['Zimt', 'Baumrinde'], ['Kurkuma', 'Gelbe Wurzel'], ['Vanille', 'Orchideenschote']]);
  zu('essen', 2, 'Gericht → Hauptzutat', [['Guacamole', 'Avocado'], ['Hummus', 'Kichererbsen'], ['Tofu', 'Sojabohnen'], ['Risotto', 'Rundkornreis']]);
  zu('allg', 2, 'Einheit → Messgröße', [['Hertz', 'Frequenz'], ['Dezibel', 'Lautstärke'], ['Lux', 'Beleuchtungsstärke'], ['Pascal', 'Druck']]);
  zu('spiele', 1, 'Spiel → Typisches Element', [['Schach', 'Springer und Läufer'], ['Monopoly', 'Grundstücke und Häuser'], ['Scrabble', 'Buchstabensteine'], ['Cluedo', 'Verdächtige und Tatwaffen']]);
  zu('gaming', 2, 'Spielreihe → Welt', [['The Elder Scrolls', 'Tamriel'], ['BioShock', 'Rapture'], ['World of Warcraft', 'Azeroth'], ['The Legend of Zelda', 'Hyrule']]);
  zu('tiere', 2, 'Begriff → Bedeutung', [['Metamorphose', 'Gestaltwandel'], ['Winterruhe', 'Schlaf mit Wachphasen'], ['Vogelzug', 'Wanderung in den Süden'], ['Echoortung', 'Orientierung durch Schall']]);
  zu('geo', 1, 'Land → Hauptstadt', [['Portugal', 'Lissabon'], ['Schweden', 'Stockholm'], ['Polen', 'Warschau'], ['Norwegen', 'Oslo']]);
  zu('geo', 3, 'Meerenge → Was sie trennt oder verbindet', [['Straße von Gibraltar', 'Spanien und Marokko'], ['Bosporus', 'Europa und Asien'], ['Ärmelkanal', 'England und Frankreich'], ['Suezkanal', 'Mittelmeer und Rotes Meer']]);
  zu('tech', 2, 'Abkürzung → Bedeutung', [['WLAN', 'Wireless Local Area Network'], ['PDF', 'Portable Document Format'], ['USB', 'Universal Serial Bus'], ['NFC', 'Near Field Communication']]);
  zu('tech', 3, 'Person → Meilenstein', [['Tim Berners-Lee', 'World Wide Web'], ['Ada Lovelace', 'Erstes Computerprogramm'], ['Konrad Zuse', 'Z3'], ['Linus Torvalds', 'Linux']]);
  zu('nostalgie', 2, 'Kult der 2000er → Was es war', [['ICQ', 'Messenger'], ['SchülerVZ', 'Soziales Netzwerk'], ['Beyblade', 'Kampfkreisel'], ['Crazy Frog', 'Klingelton-Hit']]);
  zu('sprache', 2, 'Fachbegriff → Beispiel', [['Anagramm', 'Ampel – Lampe'], ['Palindrom', 'Rentner'], ['Synonym', 'beginnen – anfangen'], ['Antonym', 'heiß – kalt']]);
  zu('reality', 2, 'Show → Besonderheit', [['The Masked Singer', 'Maskierte Promis'], ['Let’s Dance', 'Promi-Tanzpaare'], ['Bauer sucht Frau', 'Hofwoche'], ['The Voice of Germany', 'Drehende Stühle']]);
  zu('promis', 2, 'Sängerin → Song', [['Adele', 'Hello'], ['Amy Winehouse', 'Rehab'], ['Rihanna', 'Umbrella'], ['Beyoncé', 'Crazy in Love']]);
  zu('wiss', 2, 'Begriff → Funktion', [['Iris', 'Regelt den Lichteinfall'], ['Hämoglobin', 'Transportiert Sauerstoff'], ['Steigbügel', 'Kleinster Knochen'], ['Netzhaut', 'Lichtempfindliche Schicht']]);
  zu('gesch', 2, 'Person → Bekannt für', [['Kleopatra', 'Letzte Pharaonin'], ['Karl der Große', 'Kaiserkrönung 800'], ['Johannes Gutenberg', 'Buchdruck'], ['John F. Kennedy', 'Kubakrise']]);
  zu('essen', 1, 'Käse → Herkunftsland', [['Gouda', 'Niederlande'], ['Camembert', 'Frankreich'], ['Feta', 'Griechenland'], ['Manchego', 'Spanien']]);

  lg('sport', 2, 'Leichtathletik', ['Beim 100-Meter-Lauf laufen die Athleten durch eine Kurve.', 'Der Zehnkampf findet an zwei Tagen statt.', 'Beim Hochsprung wird die Latte schrittweise höher gelegt.', 'Ein Marathon ist 42,195 Kilometer lang.']);
  lg('sport', 2, 'Radsport', ['Bei der Tour de France trägt der Gesamtführende das grüne Trikot.', 'Die Tour de France findet meist im Juli statt.', 'Es gibt Flach-, Berg- und Zeitfahretappen.', 'Der Giro d’Italia ist die große Rundfahrt Italiens.']);
  lg('wiss', 3, 'Astronomie', ['Der Mond hat ein starkes Magnetfeld wie die Erde.', 'Die Erde braucht für eine Runde um die Sonne rund ein Jahr.', 'Jupiter ist ein Gasriese ohne feste Oberfläche.', 'Sonnenlicht braucht rund acht Minuten bis zur Erde.']);
  lg('wiss', 1, 'Chemie', ['Das chemische Zeichen für Eisen ist „Ir“.', 'Wasser besteht aus zwei Wasserstoffatomen und einem Sauerstoffatom.', 'Gold hat die Ordnungszahl 79.', 'Sauerstoff ist bei Raumtemperatur ein Gas.']);
  lg('gesch', 1, 'Frühe Neuzeit', ['Der Buchdruck mit beweglichen Lettern kam erst im 19. Jahrhundert auf.', 'Martin Luther veröffentlichte 1517 seine 95 Thesen.', 'Kolumbus erreichte 1492 die Karibik.', 'Die Französische Revolution begann 1789.']);
  lg('gesch', 1, 'Nachkriegszeit', ['Die Bundesrepublik wurde erst nach dem Mauerfall gegründet.', 'Das Grundgesetz wurde 1949 verkündet.', 'Bonn war jahrzehntelang Regierungssitz.', 'Der Zweite Weltkrieg endete in Europa 1945.']);
  lg('film', 2, 'Filmklassiker', ['„Casablanca“ kam erst in den 1980er-Jahren ins Kino.', '„Der Pate“ basiert auf einem Roman von Mario Puzo.', '„2001: Odyssee im Weltraum“ kam 1968 ins Kino.', '„Psycho“ wurde von Alfred Hitchcock gedreht.']);
  lg('musik', 2, 'Die Beatles', ['Die Beatles wurden in Hamburg gegründet.', 'Die Beatles stammen aus Liverpool.', 'Lennon und McCartney schrieben die meisten Songs.', '„Abbey Road“ ist ein Album der Beatles.']);
  lg('essen', 1, 'Gewürze', ['Safran wird aus Sonnenblumen gewonnen.', 'Zimt wird aus Baumrinde gewonnen.', 'Basilikum ist typisch für die Mittelmeerküche.', 'Kurkuma färbt Speisen gelb.']);
  lg('gaming', 2, 'Videospielgeschichte', ['Der erste Game Boy erschien 1970.', '„Super Mario Bros.“ erschien 1985 für das NES.', 'Die erste PlayStation kam 1994 in Japan heraus.', '„Minecraft“ wurde von Markus „Notch“ Persson begonnen.']);
  lg('sprache', 1, 'Grammatik', ['Adjektive kann man im Deutschen nicht steigern.', 'Nomen werden im Deutschen großgeschrieben.', 'Verben beschreiben Handlungen, Vorgänge oder Zustände.', 'Ein Anagramm entsteht durch Umstellen von Buchstaben.']);
  lg('reality', 1, 'The Masked Singer', ['Die Gesichter der Promis sind beim Auftritt zu sehen.', 'Die Promis treten in aufwendigen Kostümen auf.', 'Ein Rateteam versucht, die Promis zu erkennen.', 'Wer ausscheidet, muss die Maske abnehmen.']);
  lg('essen', 2, 'Käse', ['Mozzarella wird traditionell aus Ziegenmilch gemacht.', 'Hartkäse reift meist länger als Frischkäse.', 'Parmesan kommt aus Italien.', 'Roquefort ist ein Blauschimmelkäse.']);
  lg('geo', 2, 'Landschaften', ['Alle Wüsten der Erde sind heiß.', 'Gebirge entstehen oft durch zusammenstoßende Erdplatten.', 'Inseln sind ganz von Wasser umgeben.', 'Halbinseln sind auf drei Seiten von Wasser umgeben.']);

  hj('sport', 1, 'Welches Turnier ist gesucht?', ['Ich bin ein großes Fußballturnier.', 'Nationalmannschaften aus aller Welt nehmen teil.', 'Ich finde alle vier Jahre statt.', 'Vorher gibt es eine lange Qualifikation auf allen Kontinenten.', 'Am Ende wird der Weltmeister gekürt.'], 'Fußball-Weltmeisterschaft', ['Fußball-Europameisterschaft', 'Champions League', 'Copa América']);
  hj('sport', 2, 'Welches Turnier ist gesucht?', ['Ich bin eines der vier Grand-Slam-Turniere.', 'Ich finde jedes Jahr im Sommer statt.', 'Zu meinen Bräuchen gehören Erdbeeren mit Sahne.', 'Bei mir gilt eine strenge weiße Kleiderordnung.', 'Ich werde auf Rasen in London gespielt.'], 'Wimbledon', ['French Open', 'US Open', 'Australian Open']);
  hj('wiss', 2, 'Was ist gesucht?', ['Ich gehöre zur Physik.', 'Nichts mit Masse kann mich erreichen.', 'Ich bin rund 300.000 Kilometer pro Sekunde schnell.', 'Von der Sonne zur Erde brauche ich etwa acht Minuten.', 'In E = mc² stehe ich für das „c“.'], 'Lichtgeschwindigkeit', ['Schallgeschwindigkeit', 'Fluchtgeschwindigkeit', 'Erdanziehung']);
  hj('gesch', 1, 'Welche Epoche ist gesucht?', ['Ich folgte auf die Antike.', 'Ich dauerte ungefähr von 500 bis 1500.', 'Ritter, Burgen und Klöster prägten mich.', 'In mir fanden die Kreuzzüge statt.', 'Auf mich folgte die Neuzeit.'], 'Mittelalter', ['Antike', 'Steinzeit', 'Barock']);
  hj('gesch', 2, 'Welches Ereignis ist gesucht?', ['Ich veränderte die politische Ordnung Europas.', 'Bürger stellten sich gegen die absolute Monarchie.', 'Mein Motto: Freiheit, Gleichheit, Brüderlichkeit.', 'Ich begann im Jahr 1789.', 'Der Sturm auf die Bastille ist mein Symbol.'], 'Französische Revolution', ['Amerikanische Revolution', 'Industrielle Revolution', 'Märzrevolution']);
  hj('film', 2, 'Welcher Film ist gesucht?', ['Ich kam 1972 ins Kino.', 'Francis Ford Coppola führte Regie.', 'Ich erzähle von einer mächtigen Mafia-Familie.', 'Marlon Brando und Al Pacino spielen die Hauptrollen.', 'Bei mir macht man ein Angebot, das man nicht ablehnen kann.'], 'Der Pate', ['Goodfellas', 'Scarface', 'Es war einmal in Amerika']);
  hj('film', 3, 'Welcher Film ist gesucht?', ['Ich kam 1968 ins Kino.', 'Stanley Kubrick führte Regie.', 'Ein geheimnisvoller schwarzer Monolith spielt eine große Rolle.', 'Ein Bordcomputer namens HAL 9000 wird gefährlich.', 'Ich bin ein Science-Fiction-Klassiker über eine Reise zum Jupiter.'], '2001: Odyssee im Weltraum', ['Blade Runner', 'Alien', 'Solaris']);
  hj('musik', 2, 'Welches Werk ist gesucht?', ['Ich stamme aus dem Barock.', 'Ich bestehe aus vier Violinkonzerten.', 'Mein Komponist war ein Priester aus Venedig.', 'Jedes meiner Konzerte steht für einen Teil des Jahres.', 'Antonio Vivaldi hat mich komponiert.'], 'Die vier Jahreszeiten', ['Die Zauberflöte', 'Der Messias', 'Die Feuerwerksmusik']);
  hj('essen', 2, 'Welches Gericht ist gesucht?', ['Ich stamme aus Spanien.', 'Reis ist meine Grundlage.', 'Safran färbt mich gelb.', 'Ich werde in einer großen, flachen Pfanne gekocht.', 'Ursprünglich komme ich aus der Gegend um Valencia.'], 'Paella', ['Risotto', 'Jambalaya', 'Biryani']);
  hj('allg', 2, 'Was ist gesucht?', ['Ich gebe an, wie oft etwas pro Sekunde passiert.', 'Meine Einheit ist das Hertz.', 'Radiosender werden nach mir sortiert.', 'Auch die Taktung eines Prozessors wird in mir angegeben.', 'Je höher ich bin, desto höher klingt ein Ton.'], 'Frequenz', ['Amplitude', 'Wellenlänge', 'Spannung']);
  hj('spiele', 2, 'Welches Spiel ist gesucht?', ['Ich bin ein Kartenspiel.', 'Man spielt mich meist zu dritt.', 'Bei mir wird gereizt.', 'Man spielt mich mit 32 Karten.', 'Bei mir gibt es „Grand“ und „Null“.'], 'Skat', ['Mau-Mau', 'Rommé', 'Poker']);
  hj('gaming', 2, 'Welches Spiel ist gesucht?', ['Ich erschien erstmals 1984.', 'Ein Programmierer aus Moskau hat mich erfunden.', 'Herabfallende Steine müssen volle Reihen bilden.', 'Auf dem Game Boy wurde ich zum Welthit.', 'Meine Musik ist das russische Volkslied „Korobeiniki“.'], 'Tetris', ['Pac-Man', 'Pong', 'Minesweeper']);
  hj('geo', 2, 'Welches Land ist gesucht?', ['Ich liege im Südwesten Europas.', 'Ich grenze nur an ein einziges Land.', 'Vasco da Gama war einer meiner Seefahrer.', 'Meine Sprache spricht man auch in Brasilien.', 'Meine Hauptstadt ist Lissabon.'], 'Portugal', ['Spanien', 'Marokko', 'Andorra']);
  hj('nostalgie', 2, 'Was ist gesucht?', ['Ich kam 2001 auf den Markt.', 'Ich bin ein tragbarer Musikspieler.', 'Man warb mit „1.000 Songs in deiner Tasche“.', 'Viele meiner Modelle hatten ein Klickrad.', 'Ich kam von Apple.'], 'iPod', ['Discman', 'Walkman', 'MiniDisc-Player']);
  hj('sprache', 2, 'Was ist gesucht?', ['Ich spiele mit Buchstaben.', 'Aus einem Wort mache ich ein anderes.', 'Dabei werden die Buchstaben nur umgestellt.', 'Aus „Regen“ wird bei mir „Gerne“.', 'Aus „Ampel“ wird bei mir „Lampe“.'], 'Anagramm', ['Palindrom', 'Homonym', 'Synonym']);
  hj('promis', 2, 'Wer ist gesucht?', ['Ich bin ein US-Schauspieler.', 'Ich wurde 1956 geboren.', 'Im Original spreche ich Woody in „Toy Story“.', 'Ich gewann zwei Oscars in Folge.', 'Ich spielte Forrest Gump.'], 'Tom Hanks', ['Tom Cruise', 'Brad Pitt', 'George Clooney']);
  hj('sport', 2, 'Was ist gesucht?', ['Ich bin eine Regel im Fußball.', 'Viele finden mich kompliziert.', 'Ich gelte nur in der gegnerischen Hälfte.', 'Bei mir hebt der Linienrichter die Fahne.', 'Danach gibt es einen indirekten Freistoß.'], 'Abseits', ['Elfmeter', 'Eckstoß', 'Einwurf']);
  hj('wiss', 2, 'Welches Organ ist gesucht?', ['Ich bin ein inneres Organ.', 'Ich bin wichtig für Stoffwechsel und Entgiftung.', 'Ich bilde Galle.', 'Ich kann mich zu großen Teilen selbst erneuern.', 'Zu viel Alkohol schadet mir besonders.'], 'Leber', ['Milz', 'Bauchspeicheldrüse', 'Niere']);
  hj('gesch', 2, 'Welches Bauwerk ist gesucht?', ['Ich stehe in Rom.', 'Ich wurde in der Antike erbaut.', 'In mir fanden Gladiatorenkämpfe statt.', 'Ich bin das größte Amphitheater der Antike.', 'Mein Name klingt nach „kolossal“.'], 'Kolosseum', ['Pantheon', 'Circus Maximus', 'Forum Romanum']);
  hj('essen', 3, 'Welche Küchentechnik ist gesucht?', ['Ich bin eine Garmethode.', 'Lebensmittel kommen dabei kurz in kochendes Wasser.', 'Danach werden sie in Eiswasser abgeschreckt.', 'Farbe und Biss bleiben so gut erhalten.', 'Mein Name kommt vom französischen Wort für „weiß“.'], 'Blanchieren', ['Schmoren', 'Dünsten', 'Gratinieren']);
  hj('tech', 2, 'Was ist gesucht?', ['Ich gehöre zur IT-Sicherheit.', 'Ich prüfe den Netzwerkverkehr nach Regeln.', 'Ich halte unerwünschte Zugriffe ab.', 'Mich gibt es als Software oder als Gerät.', 'Mein englischer Name bedeutet „Brandmauer“.'], 'Firewall', ['Browser', 'Cache', 'Router']);

  ho('sport', 1, ['Was dauert länger (reguläre Spielzeit)?', 'Was ist kürzer (reguläre Spielzeit)?'], ['Fußballspiel', '90 Minuten'], ['Handballspiel', '60 Minuten']);
  ho('sport', 2, ['Wo stehen mehr Spieler pro Team auf dem Feld?', 'Wo stehen weniger Spieler pro Team auf dem Feld?'], ['Rugby Union', '15'], ['Fußball', '11']);
  ho('wiss', 1, ['Welcher Planet ist größer?', 'Welcher Planet ist kleiner?'], ['Saturn', 'ca. 116.000 km Ø'], ['Mars', 'ca. 6.800 km Ø']);
  ho('gesch', 2, ['Was geschah früher?', 'Was geschah später?'], ['Untergang von Pompeji', '79 n. Chr.'], ['Kaiserkrönung Karls des Großen', '800 n. Chr.']);
  ho('gesch', 1, ['Was geschah früher?', 'Was geschah später?'], ['Beginn des Dreißigjährigen Krieges', '1618'], ['Französische Revolution', '1789']);
  ho('film', 1, ['Welcher Film kam früher ins Kino?', 'Welcher Film kam später ins Kino?'], ['Star Wars', '1977'], ['Jurassic Park', '1993']);
  ho('film', 2, ['Welcher Film kam früher ins Kino?', 'Welcher Film kam später ins Kino?'], ['Der Pate', '1972'], ['Schindlers Liste', '1993']);
  ho('musik', 2, ['Wer wurde früher geboren?', 'Wer wurde später geboren?'], ['Ludwig van Beethoven', '1770'], ['Frédéric Chopin', '1810']);
  ho('musik', 2, ['Wer wurde früher geboren?', 'Wer wurde später geboren?'], ['Wolfgang Amadeus Mozart', '1756'], ['Ludwig van Beethoven', '1770']);
  ho('essen', 1, ['Was hat mehr Fett?', 'Was hat weniger Fett?'], ['Butter', 'ca. 82 %'], ['Schlagsahne', 'ca. 30 %']);
  ho('allg', 2, ['Was ist mehr?', 'Was ist weniger?'], ['Sekunden in einer Stunde', '3.600'], ['Minuten an einem Tag', '1.440']);
  ho('gaming', 1, ['Welches Spiel erschien früher?', 'Welches Spiel erschien später?'], ['Tetris', '1984'], ['Minecraft', '2011']);
  ho('geo', 1, ['Welcher Fluss ist länger?', 'Welcher Fluss ist kürzer?'], ['Nil', 'ca. 6.650 km'], ['Rhein', 'ca. 1.230 km']);
  ho('nostalgie', 2, ['Was erschien früher?', 'Was erschien später?'], ['iPod', '2001'], ['Nintendo DS', '2004']);
  ho('reality', 1, ['Was startete in Deutschland früher?', 'Was startete in Deutschland später?'], ['Bauer sucht Frau', '2005'], ['The Masked Singer', '2019']);
  ho('promis', 1, ['Wer wurde früher geboren?', 'Wer wurde später geboren?'], ['Madonna', '1958'], ['Adele', '1988']);
  ho('gesch', 1, ['Was war früher?', 'Was war später?'], ['Deutsche Wiedervereinigung', '1990'], ['Euro-Bargeld eingeführt', '2002']);
  ho('film', 1, ['Welcher Film kam früher ins Kino?', 'Welcher Film kam später ins Kino?'], ['Der weiße Hai', '1975'], ['Titanic', '1997']);

  mc('hdr', 2, 'An welchem Berg scheitert die Gemeinschaft im Schneesturm?', ['Caradhras', 'Amon Hen', 'Wetterspitze', 'Erebor']);
  mc('hdr', 2, 'Was schenkt Galadriel Samweis zum Abschied aus Lothlórien?', ['Ein Kästchen mit Erde und einer Mallorn-Nuss', 'Eine Phiole mit Sternenlicht', 'Einen Bogen', 'Drei ihrer Haare']);
  mc('hdr', 2, 'In welchem Teil des Buchs wird das Auenland befreit?', ['Die Rückkehr des Königs', 'Die zwei Türme', 'Die Gefährten', 'Der Hobbit']);
  mc('hdr', 3, 'Wie heißt Aragorns Vater?', ['Arathorn', 'Isildur', 'Elendil', 'Eldarion']);
  tf('hdr', 2, 'Im Buch treffen Aragorn, Legolas und Gimli in Rohan auf Éomer und seine Reiter.', true);
  tf('hdr', 3, 'In Peter Jacksons Filmen kämpft Elrond in der Schlacht am Schwarzen Tor mit.', false);
  tf('hdr', 2, 'Frodo will den Ring am Ende an der Schicksalskluft behalten.', true);
  es('hdr', 3, 'Wie viele Jahre vergehen im Buch zwischen Bilbos Abschiedsfest und Frodos Aufbruch?', 17, 'Jahre');
  mc('hp', 1, 'Wer unterrichtet in Band 3 Verteidigung gegen die dunklen Künste?', ['Remus Lupin', 'Gilderoy Lockhart', 'Alastor Moody', 'Dolores Umbridge']);
  mc('hp', 2, 'Womit besucht Hermine in Band 3 mehrere Fächer gleichzeitig?', ['Mit einem Zeitumkehrer', 'Mit dem Denkarium', 'Mit einem Spickoskop', 'Mit einem Erinnermich']);
  mc('hp', 3, 'Wer ist der Hausgeist von Hufflepuff?', ['Der Fette Mönch', 'Der Fast Kopflose Nick', 'Die Graue Dame', 'Der Blutige Baron']);
  mc('hp', 2, 'Zu welcher Art gehört die Riesenspinne Aragog?', ['Acromantula', 'Basilisk', 'Hippogreif', 'Thestral']);
  mc('hp', 3, 'Wie heißt Voldemorts Mutter?', ['Merope Gaunt', 'Bellatrix Lestrange', 'Narzissa Malfoy', 'Lily Evans']);
  tf('hp', 2, 'Im ersten Band müssen Harry, Ron und Hermine eine Partie Zauberschach gewinnen.', true);
  tf('hp', 3, 'Peeves ist einer der Hausgeister von Hogwarts.', false);
  tf('hp', 2, 'Im siebten Band zerstört Harry das Tagebuch von Tom Riddle.', false);
  es('hp', 3, 'Wie viele Horkruxe gab es insgesamt – Harry und Nagini mitgezählt?', 7, 'Horkruxe');

  /* ================= MEHR ODER WENIGER: neue Duelle (v10) =================
     ho(kat, schw, ['Frage', 'umgedrehte Frage'], ['Antwort auf Frage 1', 'Wert'], ['Antwort auf Frage 2', 'Wert']); */
  ho('tiere', 2, ['Welches Tier ist schwerer?', 'Welches Tier ist leichter?'], ['Giraffe (Bulle)', 'ca. 1.200 kg'], ['Eisbär (Männchen)', 'ca. 450 kg']);
  ho('tiere', 3, ['Was ist schwerer?', 'Was ist leichter?'], ['Ein Straußenei', 'ca. 1,4 kg'], ['Ein Liter Milch', 'ca. 1,03 kg']);
  ho('tiere', 2, ['Was ist schwerer?', 'Was ist leichter?'], ['Das Herz eines Blauwals', 'ca. 180 kg'], ['Ein erwachsener Mann', 'ca. 85 kg']);
  ho('allg', 2, ['Was ist schwerer?', 'Was ist leichter?'], ['Ein Liter Wasser', '1 kg'], ['Ein Liter Olivenöl', 'ca. 0,92 kg']);
  ho('tech', 2, ['Was ist schwerer?', 'Was ist leichter?'], ['Ein Liter Wasser', '1 kg'], ['Ein Liter Benzin', 'ca. 0,75 kg']);
  ho('sport', 2, ['Was ist schwerer?', 'Was ist leichter?'], ['Diskus (Männer)', '2 kg'], ['Speer (Männer)', '800 g']);
  ho('sport', 2, ['Welcher Ball ist schwerer?', 'Welcher Ball ist leichter?'], ['Handball (Männer)', 'ca. 450 g'], ['Volleyball', 'ca. 270 g']);
  ho('wiss', 3, ['Welches Organ ist schwerer?', 'Welches Organ ist leichter?'], ['Leber', 'ca. 1,5 kg'], ['Gehirn', 'ca. 1,35 kg']);
  ho('tiere', 1, ['Was ist länger?', 'Was ist kürzer?'], ['Elefantenrüssel', 'bis ca. 2 m'], ['Giraffenzunge', 'ca. 50 cm']);
  ho('tiere', 3, ['Welche Schlange wird länger?', 'Welche Schlange bleibt kürzer?'], ['Netzpython', 'bis ca. 7 m'], ['Große Anakonda', 'bis ca. 6 m']);
  ho('allg', 1, ['Was ist länger?', 'Was ist kürzer?'], ['Chinesische Mauer (Ming-Mauer)', 'ca. 8.850 km'], ['Rhein', 'ca. 1.230 km']);
  ho('tech', 3, ['Welches Flugzeug hat die größere Spannweite?', 'Welches Flugzeug hat die kleinere Spannweite?'], ['Airbus A380', 'ca. 80 m'], ['Boeing 747-8', 'ca. 68 m']);
  ho('gesch', 1, ['Was ist länger?', 'Was ist kürzer?'], ['Die Titanic', 'ca. 269 m'], ['Ein Fußballfeld', '105 m']);
  ho('sport', 3, ['Welches Spielfeld ist länger?', 'Welches Spielfeld ist kürzer?'], ['Basketballfeld', '28 m'], ['Tennisplatz', '23,77 m']);
  ho('wiss', 2, ['Was ist länger?', 'Was ist kürzer?'], ['Dünndarm', 'ca. 5–7 m'], ['Dickdarm', 'ca. 1,5 m']);
  ho('wiss', 3, ['Was dauert auf der Venus länger?', 'Was dauert auf der Venus kürzer?'], ['Ein Tag', 'ca. 243 Erdtage'], ['Ein Jahr', 'ca. 225 Erdtage']);
  ho('film', 2, ['Welcher Film ist länger?', 'Welcher Film ist kürzer?'], ['Titanic', 'ca. 195 Min.'], ['Avatar', 'ca. 162 Min.']);
  ho('film', 3, ['Welcher Film ist länger?', 'Welcher Film ist kürzer?'], ['Der Pate – Teil II', 'ca. 202 Min.'], ['Der Pate', 'ca. 175 Min.']);
  ho('musik', 2, ['Welcher Song ist länger?', 'Welcher Song ist kürzer?'], ['Stairway to Heaven', 'ca. 8:00 Min.'], ['Bohemian Rhapsody', 'ca. 5:55 Min.']);
  ho('tech', 2, ['Was ist schneller?', 'Was ist langsamer?'], ['Formel-1-Auto (Spitze)', 'ca. 350 km/h'], ['ICE (im Betrieb)', '300 km/h']);
  ho('tiere', 3, ['Wer ist schneller?', 'Wer ist langsamer?'], ['Hauskatze (Sprint)', 'ca. 48 km/h'], ['Usain Bolt (Spitze)', 'ca. 44 km/h']);
  ho('tiere', 2, ['Wer schwimmt schneller?', 'Wer schwimmt langsamer?'], ['Eselspinguin', 'ca. 36 km/h'], ['Michael Phelps', 'ca. 9 km/h']);
  ho('wiss', 3, ['Was ist schneller?', 'Was ist langsamer?'], ['Die Erde auf ihrer Bahn um die Sonne', 'ca. 107.000 km/h'], ['Die ISS auf ihrer Bahn um die Erde', 'ca. 28.000 km/h']);
  ho('sport', 3, ['Was fliegt schneller?', 'Was fliegt langsamer?'], ['Federball (Rekordschlag)', 'über 500 km/h'], ['Tennisball (Rekordaufschlag)', 'ca. 263 km/h']);
  ho('allg', 2, ['Was ist höher?', 'Was ist niedriger?'], ['Big Ben (Elizabeth Tower)', 'ca. 96 m'], ['Schiefer Turm von Pisa', 'ca. 56 m']);
  ho('allg', 2, ['Was ist höher?', 'Was ist niedriger?'], ['Arc de Triomphe', 'ca. 50 m'], ['Brandenburger Tor', 'ca. 26 m']);
  ho('allg', 3, ['Was ist höher?', 'Was ist niedriger?'], ['Kölner Dom', '157 m'], ['Cheops-Pyramide (heute)', 'ca. 139 m']);
  ho('allg', 2, ['Was ist höher?', 'Was ist niedriger?'], ['Empire State Building (mit Antenne)', 'ca. 443 m'], ['Eiffelturm', '330 m']);
  ho('tiere', 1, ['Wer wird größer?', 'Wer bleibt kleiner?'], ['Giraffe', 'bis ca. 5,5 m'], ['Afrikanischer Elefant', 'bis ca. 4 m']);
  ho('sport', 3, ['Was ist höher?', 'Was ist niedriger?'], ['Fußballtor', '2,44 m'], ['Volleyballnetz (Männer)', '2,43 m']);
  ho('wiss', 3, ['Was ist größer?', 'Was ist kleiner?'], ['Unser Mond', 'ca. 3.475 km Ø'], ['Pluto', 'ca. 2.377 km Ø']);
  ho('wiss', 3, ['Was ist größer?', 'Was ist kleiner?'], ['Ganymed (Jupitermond)', 'ca. 5.270 km Ø'], ['Merkur (Planet)', 'ca. 4.880 km Ø']);
  ho('wiss', 2, ['Wer hat mehr Knochen?', 'Wer hat weniger Knochen?'], ['Ein Neugeborenes', 'ca. 300'], ['Ein Erwachsener', '206']);
  ho('tiere', 3, ['Wer hat mehr Zähne?', 'Wer hat weniger Zähne?'], ['Weinbergschnecke', 'Tausende winzige'], ['Weißer Hai (gleichzeitig im Maul)', 'ca. 300']);
  ho('spiele', 2, ['Was hat mehr Spielsteine?', 'Was hat weniger Spielsteine?'], ['Backgammon', '30'], ['Mühle', '18']);
  ho('sprache', 2, ['Welches Wort hat mehr Buchstaben?', 'Welches Wort hat weniger Buchstaben?'], ['Donaudampfschifffahrt', '21'], ['Weihnachtsgeschenk', '18']);
  ho('essen', 3, ['Was hat mehr Zucker (pro 100 g)?', 'Was hat weniger Zucker (pro 100 g)?'], ['Banane', 'ca. 12 g'], ['Apfel', 'ca. 10 g']);
  ho('essen', 2, ['Was ist heißer?', 'Was ist kühler?'], ['Steinofen für Pizza', 'ca. 450 °C'], ['Frittierfett', 'ca. 175 °C']);
  ho('wiss', 3, ['Wo ist es kälter?', 'Wo ist es wärmer?'], ['Antarktis (Kälterekord)', '−89 °C'], ['Mars (Durchschnitt)', 'ca. −63 °C']);
  ho('tech', 2, ['Was gab es zuerst?', 'Was gab es später?'], ['Die erste E-Mail', '1971'], ['Die erste SMS', '1992']);
  ho('essen', 3, ['Welche Marke ist älter?', 'Welche Marke ist jünger?'], ['Coca-Cola', '1886'], ['Pepsi', '1893']);
  ho('nostalgie', 2, ['Was kam zuerst?', 'Was kam später?'], ['Tamagotchi', '1996'], ['Game Boy Color', '1998']);

  /* ================= v11: LIEFERUNG CHATGPT TEIL 1 (geprüft und korrigiert) ================= */
  ho('tiere', 3, ['Welches Tier hat das größere Gehirn?', 'Welches Tier hat das kleinere Gehirn?'], ['Pottwal', 'ca. 7,8 kg'], ['Afrikanischer Elefant', 'ca. 5 kg']);
  ho('tiere', 2, ['Welches Tier hat die längere Zunge?', 'Welches Tier hat die kürzere Zunge?'], ['Großer Ameisenbär', 'ca. 60 cm'], ['Grünspecht', 'ca. 10 cm']);
  ho('wiss', 2, ['Welcher Knochen ist länger?', 'Welcher Knochen ist kürzer?'], ['Oberschenkelknochen', 'ca. 45 cm'], ['Oberarmknochen', 'ca. 35 cm']);
  ho('wiss', 2, ['Welcher Planet braucht länger für eine Runde um die Sonne?', 'Welcher Planet braucht kürzer für eine Runde um die Sonne?'], ['Saturn', 'ca. 29,5 Jahre'], ['Jupiter', 'ca. 11,9 Jahre']);
  ho('wiss', 3, ['Welcher Mond ist größer?', 'Welcher Mond ist kleiner?'], ['Ganymed (Jupiter)', 'ca. 5.270 km Ø'], ['Titan (Saturn)', 'ca. 5.150 km Ø']);
  ho('allg', 2, ['Was ist höher?', 'Was ist niedriger?'], ['Taipei 101', '508 m'], ['One World Trade Center (ohne Antenne)', '417 m']);
  ho('allg', 3, ['Welche Brücke hat die längere Hauptspannweite?', 'Welche Brücke hat die kürzere Hauptspannweite?'], ['Akashi-Kaikyō-Brücke (Japan)', 'ca. 1.990 m'], ['Golden Gate Bridge', 'ca. 1.280 m']);
  ho('sport', 2, ['Was dauert länger (reguläre Spielzeit)?', 'Was ist kürzer (reguläre Spielzeit)?'], ['Fußballspiel', '90 Minuten'], ['Rugbyspiel', '80 Minuten']);
  ho('tech', 1, ['Was fasst mehr Daten?', 'Was fasst weniger Daten?'], ['DVD', '4,7 GB'], ['CD', '700 MB']);
  ho('tech', 3, ['Welcher Stecker hat mehr Kontakte?', 'Welcher Stecker hat weniger Kontakte?'], ['USB-C', '24'], ['Micro-USB', '5']);
  ho('essen', 3, ['Was enthält mehr Wasser?', 'Was enthält weniger Wasser?'], ['Salatgurke', 'ca. 97 %'], ['Tomate', 'ca. 94 %']);
  ho('tiere', 2, ['Welcher Wal wird länger?', 'Welcher Wal bleibt kürzer?'], ['Blauwal', 'bis ca. 30 m'], ['Finnwal', 'bis ca. 27 m']);
  ho('tiere', 2, ['Welches Tier hat die längere Zunge?', 'Welches Tier hat die kürzere Zunge?'], ['Giraffe', 'ca. 50 cm'], ['Kuh', 'ca. 35 cm']);
  ho('tiere', 2, ['Wo dauert das Brüten länger?', 'Wo dauert das Brüten kürzer?'], ['Stockente', 'ca. 28 Tage'], ['Haushuhn', 'ca. 21 Tage']);
  ho('tiere', 3, ['Welcher Vogel ist schneller?', 'Welcher Vogel ist langsamer?'], ['Strauß', 'bis ca. 70 km/h'], ['Emu', 'bis ca. 50 km/h']);
  ho('allg', 3, ['Welcher Turm ist höher?', 'Welcher Turm ist niedriger?'], ['CN Tower (Toronto)', 'ca. 553 m'], ['Ostankino-Turm (Moskau)', 'ca. 540 m']);
  ho('sport', 3, ['Welches Spielfeld ist länger?', 'Welches Spielfeld ist kürzer?'], ['NBA-Basketballfeld', '28,65 m'], ['Internationales Basketballfeld (FIBA)', '28 m']);
  ho('sport', 2, ['Welches Netz ist höher?', 'Welches Netz ist niedriger?'], ['Volleyball Männer', '2,43 m'], ['Volleyball Frauen', '2,24 m']);
  ho('sport', 2, ['Welches Netz ist in der Mitte höher?', 'Welches Netz ist in der Mitte niedriger?'], ['Badminton', 'ca. 1,52 m'], ['Tennis', 'ca. 0,91 m']);
  ho('wiss', 2, ['Welcher Planet ist größer?', 'Welcher Planet ist kleiner?'], ['Erde', 'ca. 12.756 km Ø'], ['Venus', 'ca. 12.104 km Ø']);
  ho('wiss', 3, ['Welcher Mond ist größer?', 'Welcher Mond ist kleiner?'], ['Unser Mond', 'ca. 3.475 km Ø'], ['Europa (Jupiter)', 'ca. 3.122 km Ø']);
  ho('essen', 2, ['Was hat mehr Eiweiß (pro 100 g)?', 'Was hat weniger Eiweiß (pro 100 g)?'], ['Kürbiskerne', 'ca. 30 g'], ['Haferflocken', 'ca. 13 g']);
  ho('tiere', 2, ['Wer hat mehr Zähne?', 'Wer hat weniger Zähne?'], ['Erwachsener Mensch', '32'], ['Afrikanischer Elefant', '26']);

  lg('tech', 2, 'Internet und Computer', ['Der QR-Code wurde ursprünglich für Fluggepäck entwickelt.', 'Der erste Webbrowser hieß „WorldWideWeb“.', 'Die Programmiersprache Python ist nach Monty Python benannt.', 'Das Gehäuse der ersten Computermaus war aus Holz.']);
  lg('tech', 3, 'Computertechnik', ['Ein USB-Stick speichert Daten magnetisch.', 'Die erste Festplatte von IBM wog rund eine Tonne.', 'Der erste kommerzielle Mikroprozessor erschien 1971.', 'Ein Byte besteht normalerweise aus acht Bit.']);
  lg('nostalgie', 2, 'Nokia 3310', ['Das Nokia 3310 hatte eine eingebaute Kamera.', 'Das Nokia 3310 kam im Jahr 2000 heraus.', 'Der „Nokia Tune“ stammt aus einem Gitarrenstück.', 'Auf dem Nokia 3310 war Snake vorinstalliert.']);
  lg('nostalgie', 3, 'Alte Computer', ['Windows 95 konnte ohne Zusatzsoftware DVDs abspielen.', 'Der Commodore 64 kam 1982 auf den Markt.', 'Der Amiga 500 erschien 1987.', 'MS-DOS bediente man über eine Kommandozeile.']);
  lg('musik', 2, 'Instrumente', ['Eine klassische Klarinette besteht überwiegend aus Metall.', 'Ein Kontrabass hat meist vier Saiten.', 'Die Oboe gehört zu den Holzblasinstrumenten.', 'Beim Cembalo werden die Saiten gezupft.']);
  lg('film', 2, 'Filmwissen', ['„Pulp Fiction“ wird streng chronologisch erzählt.', '„Der weiße Hai“ kam 1975 ins Kino.', '„Blade Runner“ basiert auf einem Roman von Philip K. Dick.', '„Matrix“ erschien 1999.']);
  lg('sport', 2, 'Sportregeln', ['Beim Volleyball darf eine Mannschaft den Ball viermal berühren.', 'Beim Tennis heißt 40:40 „Einstand“.', 'Beim Handball darf man den Ball höchstens drei Sekunden halten.', 'Beim Basketball darf man nach dem Dribbeln nicht erneut dribbeln.']);
  lg('film', 2, 'Toy Story', ['„Toy Story“ war der erste abendfüllende Zeichentrickfilm überhaupt.', '„Toy Story“ erschien 1995.', 'Der Film stammt von Pixar.', 'Woody und Buzz Lightyear sind die Hauptfiguren.']);
  lg('sprache', 3, 'Das Wort „Roboter“', ['„Roboter“ stammt aus dem Französischen.', 'Bekannt wurde das Wort durch ein tschechisches Theaterstück.', 'Es geht auf das tschechische „robota“ (Fronarbeit) zurück.', 'Das Stück „R.U.R.“ stammt von Karel Čapek.']);
  lg('sport', 2, 'Basketball', ['Basketball wurde in Deutschland erfunden.', 'James Naismith erfand Basketball 1891.', 'Das erste Spiel wurde mit einem Fußball gespielt.', 'Als Körbe dienten anfangs Pfirsichkörbe.']);
  lg('gesch', 2, 'Römische Baukunst', ['Das Kolosseum wurde erst im Mittelalter erbaut.', 'Die Römer verwendeten bereits Beton.', 'Die Kuppel des Pantheons besteht aus unbewehrtem Beton.', 'Römischer Beton enthielt Vulkanasche.']);
  lg('allg', 2, 'Schach', ['Schach entstand ursprünglich in Skandinavien.', 'Ein Vorläufer des Schachs entstand in Indien.', 'Über Persien verbreitete sich das Spiel weiter.', 'Die Dame wurde im europäischen Schach stark aufgewertet.']);

  zu('tech', 3, 'Programmiersprache → Erfinder', [['C', 'Dennis Ritchie'], ['JavaScript', 'Brendan Eich'], ['Java', 'James Gosling'], ['Python', 'Guido van Rossum']]);
  zu('musik', 2, 'Instrument → Familie', [['Oboe', 'Holzblasinstrument'], ['Trompete', 'Blechblasinstrument'], ['Harfe', 'Zupfinstrument'], ['Pauke', 'Schlaginstrument']]);
  zu('sport', 2, 'Sportart → Ausrüstung', [['Rudern', 'Riemen'], ['Curling', 'Granitstein'], ['Bogenschießen', 'Recurvebogen'], ['Hockey', 'Schläger']]);
  zu('sprache', 3, 'Fremdwort → Bedeutung', [['ambivalent', 'zwiespältig'], ['obsolet', 'veraltet'], ['prägnant', 'treffend'], ['subtil', 'fein']]);
  zu('wiss', 2, 'Forscher → Fachgebiet', [['Charles Darwin', 'Evolution'], ['Gregor Mendel', 'Vererbung'], ['Marie Curie', 'Radioaktivität'], ['Louis Pasteur', 'Mikrobiologie']]);
  zu('allg', 2, 'Material → Eigenschaft', [['Kupfer', 'Leitet Strom gut'], ['Kork', 'Schwimmt'], ['Wolfram', 'Extrem hoher Schmelzpunkt'], ['Schwefel', 'Gelber Feststoff']]);
  zu('tech', 2, 'Abkürzung → Bedeutung', [['CPU', 'Central Processing Unit'], ['RAM', 'Random Access Memory'], ['GPU', 'Graphics Processing Unit'], ['SSD', 'Solid State Drive']]);
  zu('musik', 3, 'Komponist → Geburtsort', [['Johann Sebastian Bach', 'Eisenach'], ['Ludwig van Beethoven', 'Bonn'], ['Richard Wagner', 'Leipzig'], ['Johannes Brahms', 'Hamburg']]);
  zu('sport', 1, 'Grand-Slam-Turnier → Stadt', [['Wimbledon', 'London'], ['French Open', 'Paris'], ['US Open', 'New York'], ['Australian Open', 'Melbourne']]);
  zu('sprache', 2, 'Wort → Mehrzahl', [['Atlas', 'Atlanten'], ['Kaktus', 'Kakteen'], ['Museum', 'Museen'], ['Rhythmus', 'Rhythmen']]);
  zu('wiss', 1, 'Einheit → Zeichen', [['Newton', 'N'], ['Joule', 'J'], ['Watt', 'W'], ['Ohm', 'Ω']]);
  zu('gaming', 3, 'Spiel → Studio', [['Half-Life', 'Valve'], ['The Witcher 3', 'CD Projekt Red'], ['Hollow Knight', 'Team Cherry'], ['Celeste', 'Maddy Makes Games']]);
  zu('gesch', 2, 'Erfindung → Erfinder', [['Dynamit', 'Alfred Nobel'], ['Telefon (Patent 1876)', 'Alexander Graham Bell'], ['Dieselmotor', 'Rudolf Diesel'], ['Viertaktmotor', 'Nikolaus Otto']]);

  hj('sprache', 3, 'Welches Stilmittel ist gesucht?', ['Mein Name stammt aus dem Griechischen.', 'Ich beschreibe eine sprachliche Übertreibung.', 'In der Literatur werde ich oft verwendet.', 'Ein Beispiel: „Ich hab dir das schon tausendmal gesagt!“', 'Mein Name bedeutet auf Griechisch „Übermaß“.'], 'Hyperbel', ['Metapher', 'Ironie', 'Alliteration']);
  hj('musik', 1, 'Welches Instrument ist gesucht?', ['Ich bin ein Tasteninstrument.', 'Man findet mich oft in Kirchen.', 'Mein Ton entsteht durch Luft in Pfeifen.', 'Ich habe oft mehrere Manuale.', 'Man spielt mich mit Händen und Füßen.'], 'Orgel', ['Cembalo', 'Klavier', 'Akkordeon']);
  hj('allg', 1, 'Welches Bauwerk ist gesucht?', ['Ich wurde im 19. Jahrhundert fertiggestellt.', 'Eigentlich sollte ich nur vorübergehend stehen.', 'Ich bestehe aus Eisen.', 'Ich wurde zur Weltausstellung 1889 gebaut.', 'Ich bin das Wahrzeichen von Paris.'], 'Eiffelturm', ['Arc de Triomphe', 'Louvre', 'Notre-Dame']);
  hj('essen', 2, 'Was ist gesucht?', ['Ich stamme ursprünglich aus Südamerika.', 'Ich gehöre zu den Nachtschattengewächsen.', 'Ich enthalte viel Lycopin.', 'Aus mir macht man oft Soßen.', 'Botanisch bin ich eine Frucht, aber man nennt mich Gemüse.'], 'Tomate', ['Paprika', 'Rote Bete', 'Karotte']);
  hj('wiss', 3, 'Welches Phänomen ist gesucht?', ['Ich trete auf, wenn Licht an einem Hindernis vorbeigeht.', 'Man erklärt mich mit dem Wellencharakter des Lichts.', 'Man beobachtet mich an schmalen Spalten.', 'Licht gelangt dabei in den Schattenbereich hinter einer Kante.', 'Mein Fachbegriff lautet auch Diffraktion.'], 'Beugung', ['Reflexion', 'Brechung', 'Polarisation']);
  hj('gaming', 2, 'Welches Spiel ist gesucht?', ['Ich erschien 2004.', 'Mich hat Blizzard entwickelt.', 'Ich spiele in einer Fantasywelt.', 'Man kämpft für die Horde oder die Allianz.', 'Ich bin eines der bekanntesten Online-Rollenspiele.'], 'World of Warcraft', ['Guild Wars', 'The Elder Scrolls Online', 'Final Fantasy XIV']);
  hj('tech', 2, 'Was ist gesucht?', ['Ich bin eine Funktechnik für kurze Strecken.', 'Mein Name geht auf einen dänischen König zurück.', 'Ich verbinde Geräte ohne Kabel.', 'Man nutzt mich für Kopfhörer, Boxen und Tastaturen.', 'Mein Logo verbindet zwei Runen.'], 'Bluetooth', ['WLAN', 'NFC', 'Infrarot']);
  hj('nostalgie', 2, 'Was ist gesucht?', ['Ich kam 1976 auf den Markt.', 'Ich gewann einen „Formatkrieg“ gegen Betamax.', 'Mit mir nahm man Fernsehsendungen auf.', 'In der Videothek lieh man mich aus.', '„Bitte zurückspulen!“ stand oft auf mir.'], 'VHS-Kassette', ['Laserdisc', 'Audiokassette', 'MiniDisc']);
  hj('sprache', 3, 'Welches Stilmittel ist gesucht?', ['Ich bin eine Stilfigur.', 'Bei mir werden zwei widersprüchliche Begriffe verbunden.', 'Man findet mich in Literatur und Werbung.', '„Bittersüß“ ist ein Beispiel.', 'Auch „beredtes Schweigen“ gehört dazu.'], 'Oxymoron', ['Metapher', 'Alliteration', 'Hyperbel']);
  hj('musik', 3, 'Welches Instrument ist gesucht?', ['Ich wurde Anfang des 20. Jahrhunderts erfunden.', 'Ich bin ein elektronisches Instrument.', 'Man spielt mich, ohne mich zu berühren.', 'Die Handposition bestimmt Tonhöhe und Lautstärke.', 'Ich klinge schwebend und unheimlich, oft in alten Sci-Fi-Filmen.'], 'Theremin', ['Synthesizer', 'Mellotron', 'Ondes Martenot']);
  hj('allg', 2, 'Was ist gesucht?', ['Ich wurde im 19. Jahrhundert entwickelt.', 'Ich bestehe aus kurzen und langen Signalen.', 'Auf Schiffen wurde ich lange benutzt.', 'Mit mir kann man Buchstaben und Zahlen übertragen.', 'SOS heißt bei mir: dreimal kurz, dreimal lang, dreimal kurz.'], 'Morsecode', ['Brailleschrift', 'Flaggenalphabet', 'Winkeralphabet']);
  hj('essen', 2, 'Welches Dessert ist gesucht?', ['Ich stamme aus Italien.', 'Kaffee spielt bei mir eine wichtige Rolle.', 'Löffelbiskuits werden getränkt.', 'Dazu gehört eine Creme aus Mascarpone.', 'Mein Name bedeutet „Zieh mich hoch“.'], 'Tiramisu', ['Panna cotta', 'Cannoli', 'Zabaione']);
  hj('wiss', 3, 'Welches Lebewesen ist gesucht?', ['Ich bin ein winziger Vielzeller.', 'Ich überstehe extreme Bedingungen.', 'Man findet mich in Moos und Flechten.', 'Bei Trockenheit fahre ich meinen Stoffwechsel fast auf null.', 'Ich überlebe sogar das Vakuum im Weltall.'], 'Bärtierchen', ['Rädertierchen', 'Wasserfloh', 'Pantoffeltierchen']);

  br('allg', 2, 'Welche Metalle sind Edelmetalle?', ['Gold', 'Silber', 'Platin', 'Palladium', 'Rhodium', 'Iridium'], ['Aluminium', 'Eisen', 'Zink', 'Kupfer']);
  br('nostalgie', 2, 'Welche Geräte waren tragbare Musikplayer?', ['Walkman', 'Discman', 'iPod', 'MiniDisc-Player', 'MP3-Player', 'Ghettoblaster'], ['Game Boy', 'Polaroidkamera', 'Taschenrechner', 'Pager']);
  br('sprache', 2, 'Welche Wörter stammen aus dem Griechischen?', ['Demokratie', 'Biologie', 'Philosophie', 'Theater', 'Telefon', 'Chronologie'], ['Garage', 'Büro', 'Restaurant', 'Cousin']);
  br('essen', 2, 'Welche Lebensmittel sind Hülsenfrüchte?', ['Linsen', 'Kichererbsen', 'Erbsen', 'Kidneybohnen', 'Sojabohnen', 'Erdnüsse'], ['Mandeln', 'Cashewkerne', 'Mais', 'Buchweizen']);
  br('film', 2, 'Welche Filme sind Science-Fiction?', ['Blade Runner', 'Arrival', 'Interstellar', 'Gattaca', 'Ex Machina', 'Minority Report'], ['Goodfellas', 'The Green Mile', 'Gladiator', 'The Revenant']);
  br('tech', 2, 'Welche davon sind Programmiersprachen?', ['Python', 'Java', 'C++', 'Ruby', 'Go', 'Rust'], ['HTML', 'CSS', 'XML', 'JSON']);
  br('film', 2, 'Bei welchen Filmen führte Steven Spielberg Regie?', ['Der weiße Hai', 'E.T.', 'Jurassic Park', 'Schindlers Liste', 'Der Soldat James Ryan', 'Catch Me If You Can'], ['Titanic', 'Gladiator', 'Pulp Fiction', 'Goodfellas']);
  br('musik', 2, 'Welche Bands stammen aus Schweden?', ['ABBA', 'Roxette', 'Europe', 'The Cardigans', 'The Hives', 'Ace of Base'], ['a-ha', 'The Cranberries', 'Rammstein', 'Oasis']);
  br('sprache', 2, 'Welche Wörter ahmen ein Geräusch nach?', ['Kuckuck', 'plumps', 'zischen', 'klirren', 'summen', 'knistern'], ['Freiheit', 'gestern', 'dennoch', 'vielleicht']);
  br('nostalgie', 3, 'Welche Konsolen erschienen in den 1990ern?', ['PlayStation', 'Nintendo 64', 'Dreamcast', 'Sega Saturn', 'Game Boy Color', 'Neo Geo Pocket'], ['Wii', 'Xbox One', 'PlayStation 5', 'GameCube']);
  br('essen', 2, 'Welche Käsesorten stammen aus Frankreich?', ['Brie', 'Camembert', 'Roquefort', 'Comté', 'Reblochon', 'Munster'], ['Gouda', 'Feta', 'Parmesan', 'Manchego']);
  br('musik', 3, 'Bei welchen Instrumenten schwingt ein Rohrblatt oder eine Zunge?', ['Klarinette', 'Oboe', 'Fagott', 'Saxofon', 'Akkordeon', 'Mundharmonika'], ['Querflöte', 'Trompete', 'Posaune', 'Geige']);

  so('musik', 2, 'Sortiere nach Anzahl der Saiten: die wenigsten zuerst', [['Ukulele', 4], ['Gitarre', 6], ['Mandoline', 8], ['Konzertzither', 'bis 42']]);
  so('tech', 2, 'Sortiere nach Speicherplatz: der kleinste zuerst', [['Diskette', '1,44 MB'], ['CD', '700 MB'], ['DVD', '4,7 GB'], ['Blu-ray', '25 GB']]);
  so('gesch', 3, 'Sortiere die Erfindungen: die früheste zuerst', [['Newcomens Dampfmaschine', 1712], ['Spinning Jenny', 1764], ['Dampflok von Trevithick', 1804], ['Bells Telefon', 1876]]);
  so('film', 3, 'Sortiere nach Kinostart: der älteste zuerst', [['Metropolis', 1927], ['Casablanca', 1942], ['Der dritte Mann', 1949], ['Lawrence von Arabien', 1962]]);
  so('gesch', 3, 'Sortiere die Ereignisse: das früheste zuerst', [['Erster Motorflug der Wright-Brüder', 1903], ['Einsteins Relativitätstheorie', 1905], ['Untergang der Titanic', 1912], ['Entdeckung des Penicillins', 1928]]);
  so('film', 2, 'Sortiere nach Kinostart: der älteste zuerst', [['Psycho', 1960], ['Der Exorzist', 1973], ['Blade Runner', 1982], ['Pulp Fiction', 1994]]);
  so('gaming', 2, 'Sortiere nach Start in Japan: die älteste Konsole zuerst', [['PlayStation', 1994], ['Dreamcast', 1998], ['PlayStation 2', 2000], ['Xbox', 2002]]);
  so('musik', 3, 'Sortiere die Alben nach Erscheinen: das älteste zuerst', [['Abbey Road', 1969], ['Led Zeppelin IV', 1971], ['Rumours', 1977], ['Thriller', 1982]]);

  es('allg', 2, 'Wie viele Liter Wasser passen ungefähr in eine normale Badewanne?', 150, 'Liter');
  es('wiss', 3, 'Wie viele Kilometer legt die Erde auf ihrer Bahn um die Sonne pro Sekunde zurück?', 30, 'km');
  es('sport', 3, 'Wie viele Meter legt ein Formel-1-Auto bei 300 km/h in einer Sekunde zurück?', 83, 'Meter');
  es('tech', 3, 'Wie viele Kilometer Unterseekabel für Internet liegen ungefähr auf dem Meeresgrund?', 1400000, 'km');
  es('allg', 3, 'Wie groß ist die Hautoberfläche eines Erwachsenen ungefähr?', 1.8, 'm²');
  es('tiere', 3, 'Wie weit fliegt ein Monarchfalter auf seiner Wanderung ungefähr?', 4000, 'km');
  es('wiss', 3, 'Aus wie vielen Billionen Zellen besteht ein erwachsener Mensch ungefähr?', 30, 'Billionen');

  /* ================= v11: LIEFERUNG CHATGPT TEIL 2 (geprüft und korrigiert) ================= */
  ho('tiere', 2, ['Bei welchem Tier dauert die Tragzeit länger?', 'Bei welchem Tier dauert die Tragzeit kürzer?'], ['Schaf', 'ca. 150 Tage'], ['Schwein', 'ca. 114 Tage']);
  ho('tiere', 3, ['Bei welchem Tier dauert die Tragzeit länger?', 'Bei welchem Tier dauert die Tragzeit kürzer?'], ['Kamel', 'ca. 13 Monate'], ['Pferd', 'ca. 11 Monate']);
  ho('wiss', 3, ['Welcher Planet dreht sich schneller um sich selbst?', 'Welcher Planet dreht sich langsamer um sich selbst?'], ['Jupiter', 'ca. 9,9 Stunden'], ['Saturn', 'ca. 10,7 Stunden']);
  ho('wiss', 3, ['Welcher Mond ist größer?', 'Welcher Mond ist kleiner?'], ['Titan (Saturn)', 'ca. 5.150 km Ø'], ['Kallisto (Jupiter)', 'ca. 4.820 km Ø']);
  ho('tech', 3, ['Welcher Prozessor hat mehr Transistoren?', 'Welcher Prozessor hat weniger Transistoren?'], ['Intel 8008', 'ca. 3.500'], ['Intel 4004', 'ca. 2.300']);
  ho('essen', 3, ['Was hat mehr Fett (pro 100 g)?', 'Was hat weniger Fett (pro 100 g)?'], ['Macadamianüsse', 'ca. 76 g'], ['Pekannüsse', 'ca. 72 g']);
  ho('allg', 3, ['Was ist härter?', 'Was ist weicher?'], ['Quarz', 'Mohs 7'], ['Feldspat', 'Mohs 6']);
  ho('allg', 3, ['Was hat den höheren Schmelzpunkt?', 'Was hat den niedrigeren Schmelzpunkt?'], ['Wolfram', 'ca. 3.420 °C'], ['Rhenium', 'ca. 3.190 °C']);

  lg('tech', 2, 'Dateiformate', ['PNG-Dateien können keine Transparenz speichern.', 'JPEG komprimiert verlustbehaftet.', 'SVG ist ein Vektorgrafikformat.', 'Ein GIF-Bild hat höchstens 256 Farben.']);
  lg('tech', 3, 'Netzwerktechnik', ['DNS verschlüsselt automatisch alle Internetverbindungen.', 'DNS übersetzt Domainnamen in IP-Adressen.', 'DHCP vergibt automatisch IP-Adressen.', 'HTTPS nutzt TLS zur Absicherung.']);
  lg('film', 2, 'Alfred Hitchcock', ['Hitchcock führte bei „Der weiße Hai“ Regie.', 'Hitchcock drehte „Psycho“.', '„Vertigo“ erschien 1958.', '„Die Vögel“ kam 1963 ins Kino.']);
  lg('sprache', 1, 'Fachbegriffe', ['Ein Synonym ist ein Wort mit gegenteiliger Bedeutung.', 'Ein Antonym bezeichnet einen Gegensatz.', 'Ein Homonym hat mehrere Bedeutungen.', 'Ein Anagramm entsteht durch Umstellen von Buchstaben.']);
  lg('allg', 2, 'Licht und Farben', ['Schwarze Flächen reflektieren mehr Licht als weiße.', 'Ein Prisma zerlegt weißes Licht in Spektralfarben.', 'Schwarz ist keine Spektralfarbe.', 'Ein Regenbogen entsteht durch Brechung und Spiegelung von Licht.']);

  zu('allg', 2, 'Vorsilbe → Faktor', [['Kilo', '1.000'], ['Milli', '0,001'], ['Mega', '1.000.000'], ['Mikro', '0,000001']]);
  zu('tech', 1, 'Tastenkürzel → Funktion', [['Strg + Z', 'Rückgängig'], ['Strg + Y', 'Wiederholen'], ['Strg + F', 'Suchen'], ['Strg + S', 'Speichern']]);
  zu('musik', 3, 'Komponist → Geburtsort', [['Wolfgang Amadeus Mozart', 'Salzburg'], ['Frédéric Chopin', 'Żelazowa Wola'], ['Antonio Vivaldi', 'Venedig'], ['Georg Friedrich Händel', 'Halle']]);
  zu('sprache', 3, 'Stilmittel → Erklärung', [['Euphemismus', 'Beschönigung'], ['Anapher', 'Wiederholung am Satzanfang'], ['Chiasmus', 'Überkreuzstellung'], ['Onomatopoesie', 'Lautmalerei']]);
  zu('wiss', 2, 'Zellbestandteil → Aufgabe', [['Mitochondrium', 'Energiegewinnung'], ['Ribosom', 'Eiweißherstellung'], ['Zellkern', 'Erbinformation'], ['Lysosom', 'Abbau von Stoffen']]);

  hj('gaming', 3, 'Welches Spiel ist gesucht?', ['Ich stamme aus Schottland.', 'Ich erschien 1991.', 'Man steuert eine Gruppe kleiner Figuren mit grünen Haaren.', 'Die Figuren laufen stur weiter und stürzen sonst in den Abgrund.', 'Man gibt ihnen Aufgaben wie Graben, Klettern oder Blockieren.'], 'Lemmings', ['Worms', 'The Lost Vikings', 'Gobliiins']);
  hj('tech', 2, 'Was ist gesucht?', ['Ich schütze Online-Dienste.', 'Mein Name ist eine Abkürzung.', 'Ich soll Menschen von Computerprogrammen unterscheiden.', 'Oft muss man bei mir verzerrte Buchstaben oder Bilder erkennen.', 'Man trifft mich bei Anmeldungen: „Klicke alle Ampeln an“.'], 'CAPTCHA', ['Firewall', 'Cookie', 'Passkey']);
  hj('nostalgie', 2, 'Was ist gesucht?', ['In den 1990ern war ich besonders beliebt.', 'Ich konnte kurze Nachrichten empfangen.', 'Man trug mich oft am Gürtel.', 'Oft zeigte ich nur eine Nummer zum Zurückrufen.', 'Ich bin ein kleiner Funkempfänger, auch „Piepser“ genannt.'], 'Pager', ['Walkman', 'Discman', 'Tamagotchi']);
  hj('sprache', 3, 'Welches Stilmittel ist gesucht?', ['Ich gehöre zur Stilistik.', 'Ich schwäche unangenehme Aussagen ab.', 'Ich ersetze direkte Worte durch mildere.', '„Von uns gegangen“ ist ein Beispiel.', 'Man nutzt mich, wenn man nicht direkt vom Tod sprechen will.'], 'Euphemismus', ['Hyperbel', 'Ironie', 'Metapher']);
  hj('musik', 3, 'Welches Instrument ist gesucht?', ['In den 1960ern wurde ich populär.', 'Ich spiele vorher aufgenommene Klänge ab.', 'Die Klänge stecken auf Tonbändern hinter den Tasten.', 'Die Beatles nutzten mich für „Strawberry Fields Forever“.', 'Ich klinge oft wie ein altes Orchester oder ein Chor.'], 'Mellotron', ['Theremin', 'Hammond-Orgel', 'Synthesizer']);
  hj('allg', 2, 'Was ist gesucht?', ['Ich wurde im 19. Jahrhundert erfunden.', 'Ich erzeuge symmetrische Muster.', 'In mir stecken Spiegel.', 'Bunte Teilchen ordnen sich bei jeder Drehung neu.', 'Man schaut durch mich hindurch auf bunte Sternmuster.'], 'Kaleidoskop', ['Periskop', 'Stereoskop', 'Fernrohr']);
  hj('essen', 2, 'Welches Gericht ist gesucht?', ['Man isst mich in geselliger Runde.', 'Ursprünglich komme ich aus der Schweiz.', 'Alles wird in einem gemeinsamen Topf gegart.', 'Dafür gibt es spezielle lange Gabeln.', 'Man taucht Brot in geschmolzenen Käse.'], 'Fondue', ['Raclette', 'Paella', 'Tartiflette']);
  hj('wiss', 2, 'Was ist gesucht?', ['Ich entstehe durch den Sonnenwind.', 'Man sieht mich vor allem in Polnähe.', 'Geladene Teilchen treffen dabei auf die Atmosphäre.', 'Ich leuchte nachts grün, manchmal auch rot oder violett.', 'Besonders gut sieht man mich in Norwegen und Island.'], 'Polarlicht', ['Halo', 'Zodiakallicht', 'Morgenrot']);

  br('tech', 3, 'Welche davon sind Prozessorarchitekturen?', ['x86', 'ARM', 'RISC-V', 'PowerPC', 'SPARC', 'MIPS'], ['USB', 'HDMI', 'SATA', 'PCIe']);
  br('film', 2, 'Welche Filme basieren auf Werken von Stephen King?', ['Shining', 'Es', 'Die Verurteilten', 'Stand by Me', 'Misery', 'Carrie'], ['Das Schweigen der Lämmer', 'Sieben', 'Zodiac', 'The Sixth Sense']);
  br('musik', 2, 'Welche Bands stammen aus Irland?', ['U2', 'The Cranberries', 'Thin Lizzy', 'The Corrs', 'Boyzone', 'Westlife'], ['Oasis', 'Blur', 'Radiohead', 'Coldplay']);
  br('sprache', 3, 'Welche Wörter stammen aus dem Arabischen?', ['Algebra', 'Algorithmus', 'Alkohol', 'Zucker', 'Ziffer', 'Alchemie'], ['Kiosk', 'Piano', 'Balkon', 'Tomate']);
  br('nostalgie', 2, 'Welche Geräte nutzten Discs?', ['Discman', 'DVD-Player', 'PlayStation 2', 'Dreamcast', 'LaserDisc-Player', 'CD-Player'], ['Videorekorder', 'Walkman', 'Game Boy', 'Diskettenlaufwerk']);
  br('allg', 3, 'Welche Elemente sind nach einem Ort benannt?', ['Germanium', 'Polonium', 'Francium', 'Americium', 'Californium', 'Scandium'], ['Curium', 'Einsteinium', 'Fermium', 'Nobelium']);
  br('essen', 3, 'Welche Gewürze sind Samen?', ['Kreuzkümmel', 'Koriander', 'Senf', 'Fenchel', 'Kardamom', 'Muskatnuss'], ['Safran', 'Zimt', 'Kurkuma', 'Nelken']);

  so('wiss', 2, 'Sortiere nach Ordnungszahl: die kleinste zuerst', [['Kohlenstoff', 6], ['Neon', 10], ['Natrium', 11], ['Silizium', 14]]);
  so('film', 1, 'Sortiere nach Kinostart: der älteste zuerst', [['E.T.', 1982], ['Terminator', 1984], ['Jurassic Park', 1993], ['Matrix', 1999]]);
  so('tech', 3, 'Sortiere die Betriebssysteme: das älteste zuerst', [['Macintosh System 1', 1984], ['Windows 1.0', 1985], ['Windows 95', 1995], ['Mac OS X', 2001]]);
  so('gesch', 2, 'Sortiere die Raumfahrt-Ereignisse: das früheste zuerst', [['Sputnik 1', 1957], ['Erster Mensch im All', 1961], ['Erste Mondlandung', 1969], ['Erster Space-Shuttle-Flug', 1981]]);
  so('musik', 2, 'Sortiere die Alben: das älteste zuerst', [['Born to Run', 1975], ['Back in Black', 1980], ['Purple Rain', 1984], ['Nevermind', 1991]]);
  so('sport', 1, 'Sortiere nach Spielern pro Team auf dem Feld: die wenigsten zuerst', [['Basketball', 5], ['Volleyball', 6], ['Handball', 7], ['Rugby Union', 15]]);

  es('wiss', 2, 'Wie schnell breitet sich Schall in Luft aus (bei 20 °C)?', 343, 'm/s');
  es('wiss', 3, 'Wie viele Liter Luft atmet ein Erwachsener in Ruhe pro Minute ungefähr?', 6, 'Liter');
  es('wiss', 2, 'Wie viele Kilometer Blutgefäße hat ein erwachsener Mensch ungefähr?', 100000, 'km');
  es('wiss', 3, 'Wie viele Tage lebt ein rotes Blutkörperchen ungefähr?', 120, 'Tage');
  es('allg', 2, 'Wie viel wiegt ein normaler Mauerziegel ungefähr?', 2.5, 'kg');

  /* ================= v11: LIEFERUNG CHATGPT TEIL 3 (geprüft und korrigiert) ================= */
  ho('wiss', 2, ['Welcher Planet hat mehr Masse?', 'Welcher Planet hat weniger Masse?'], ['Jupiter', 'ca. 318 Erdmassen'], ['Saturn', 'ca. 95 Erdmassen']);
  ho('wiss', 3, ['Welcher Planet hat mehr Masse?', 'Welcher Planet hat weniger Masse?'], ['Neptun', 'ca. 17 Erdmassen'], ['Uranus', 'ca. 14,5 Erdmassen']);
  ho('wiss', 3, ['Welcher Planet ist größer?', 'Welcher Planet ist kleiner?'], ['Uranus', 'ca. 51.100 km Ø'], ['Neptun', 'ca. 49.500 km Ø']);
  ho('wiss', 2, ['Wo ist die Schwerkraft stärker?', 'Wo ist die Schwerkraft schwächer?'], ['Auf dem Mars', 'ca. 38 % der Erde'], ['Auf dem Mond', 'ca. 17 % der Erde']);
  ho('wiss', 3, ['Welcher Planet rast schneller um die Sonne?', 'Welcher Planet ist langsamer unterwegs?'], ['Merkur', 'ca. 48 km/s'], ['Erde', 'ca. 30 km/s']);
  ho('wiss', 3, ['Welcher Planet hat die höhere Dichte?', 'Welcher Planet hat die geringere Dichte?'], ['Jupiter', 'ca. 1,3 g/cm³'], ['Saturn', 'ca. 0,7 g/cm³ – leichter als Wasser']);

  lg('tech', 2, 'Sicher surfen', ['Das Schloss-Symbol (HTTPS) beweist, dass eine Seite seriös ist.', 'DNS übersetzt Domainnamen in IP-Adressen.', 'TLS verschlüsselt die Verbindung zur Webseite.', 'IP steht für Internet Protocol.']);
  lg('essen', 2, 'Backen', ['Natron und Backpulver sind genau dasselbe.', 'Hefe lässt Teig durch Kohlendioxid aufgehen.', 'Die Maillard-Reaktion sorgt für Bräunung beim Braten und Backen.', 'Stärke verkleistert beim Erhitzen mit Wasser.']);
  lg('wiss', 2, 'Vulkane', ['Alle Vulkane brechen explosionsartig aus.', 'Magma ist geschmolzenes Gestein unter der Erde.', 'An der Oberfläche heißt das geschmolzene Gestein Lava.', 'Schildvulkane haben meist dünnflüssige Lava.']);

  zu('wiss', 2, 'Zeichen → Element', [['Na', 'Natrium'], ['K', 'Kalium'], ['Cu', 'Kupfer'], ['Ag', 'Silber']]);
  zu('allg', 2, 'Autor → Werk', [['Mary Shelley', 'Frankenstein'], ['Bram Stoker', 'Dracula'], ['H. G. Wells', 'Die Zeitmaschine'], ['Jules Verne', '20.000 Meilen unter dem Meer']]);
  zu('allg', 2, 'Kunstrichtung → Künstler', [['Impressionismus', 'Claude Monet'], ['Kubismus', 'Pablo Picasso'], ['Surrealismus', 'Salvador Dalí'], ['Pop-Art', 'Andy Warhol']]);
  zu('allg', 3, 'Baustil → Merkmal', [['Gotik', 'Spitzbögen'], ['Barock', 'Prunkvolle Verzierungen'], ['Romanik', 'Rundbögen'], ['Bauhaus', 'Schlicht und funktional']]);
  zu('wiss', 3, 'Begriff → Bedeutung', [['Perihel', 'Sonnennächster Bahnpunkt'], ['Aphel', 'Sonnenfernster Bahnpunkt'], ['Mondfinsternis', 'Mond im Erdschatten'], ['Sonnenfinsternis', 'Mond verdeckt die Sonne']]);
  zu('wiss', 3, 'Drüse → Hormon', [['Schilddrüse', 'Thyroxin'], ['Bauchspeicheldrüse', 'Insulin'], ['Nebenniere', 'Adrenalin'], ['Hirnanhangdrüse', 'Wachstumshormon']]);
  zu('tech', 2, 'Anschluss → Aufgabe', [['HDMI', 'Bild und Ton'], ['USB', 'Daten und Strom'], ['Ethernet', 'Netzwerk per Kabel'], ['Klinke (3,5 mm)', 'Analoger Ton']]);

  hj('spiele', 2, 'Was ist gesucht?', ['Ich wurde 1974 in Ungarn erfunden.', 'Ursprünglich sollte ich räumliches Denken lehren.', 'Ich habe 54 farbige Felder.', 'Ich habe über 43 Trillionen mögliche Stellungen.', 'Mein Erfinder heißt Ernő Rubik.'], 'Zauberwürfel', ['Sudoku', 'Tangram', '15er-Schiebepuzzle']);
  hj('wiss', 2, 'Was ist gesucht?', ['Ich bin nach einem US-Astronomen benannt.', 'Ich arbeite außerhalb der Erdatmosphäre.', 'Ich wurde 1990 ins All gebracht.', 'Astronauten haben mich mehrfach im All repariert.', 'Ich bin das bekannteste Weltraumteleskop der NASA.'], 'Hubble-Teleskop', ['James-Webb-Teleskop', 'Kepler-Teleskop', 'Spitzer-Teleskop']);
  hj('tech', 2, 'Was ist gesucht?', ['Großbritannien und Frankreich haben mich gemeinsam entwickelt.', 'Mein Erstflug war 1969.', 'Ab 1976 flog ich im Linienverkehr.', 'Ich flog doppelt so schnell wie der Schall.', 'Ich bin das berühmteste Überschall-Passagierflugzeug.'], 'Concorde', ['Tupolew Tu-144', 'Airbus A380', 'Boeing 747']);
  hj('geo', 2, 'Was ist gesucht?', ['Ich bin ein Gotteshaus.', 'Mein Bau begann 1882.', 'Ich bin bis heute nicht ganz fertig.', 'Antoni Gaudí hat mich entworfen.', 'Ich stehe in Barcelona.'], 'Sagrada Família', ['Kölner Dom', 'Kathedrale von Sevilla', 'Petersdom']);
  hj('allg', 3, 'Was ist gesucht?', ['Ich stamme aus Japan.', 'Ich bin eine Kunst, zerbrochene Keramik zu reparieren.', 'Die Risse werden dabei absichtlich sichtbar gelassen.', 'Man verwendet einen speziellen Lack.', 'Die Bruchstellen werden mit Gold hervorgehoben.'], 'Kintsugi', ['Origami', 'Ikebana', 'Sumi-e']);
  hj('sprache', 3, 'Was ist gesucht?', ['Ich bin ein Begriff aus der Sprachwissenschaft.', 'Ich beschreibe eine besondere Art von Satz.', 'In mir kommen alle Buchstaben des Alphabets vor.', 'Man testet mit mir gern Schriftarten.', '„Franz jagt im komplett verwahrlosten Taxi quer durch Bayern“'], 'Pangramm', ['Anagramm', 'Palindrom', 'Akrostichon']);
  hj('wiss', 3, 'Was ist gesucht?', ['Ich bin nach einem österreichischen Physiker benannt.', 'Ich trete bei Wellen auf.', 'Bewegt sich die Quelle, ändert sich die gehörte Frequenz.', 'Eine vorbeifahrende Sirene ist das bekannteste Beispiel.', 'Auch die Rotverschiebung von Galaxien hängt mit mir zusammen.'], 'Doppler-Effekt', ['Compton-Effekt', 'Photoeffekt', 'Hall-Effekt']);
  hj('allg', 2, 'Welches Hobby ist gesucht?', ['Man betreibt mich draußen.', 'Ich nutze GPS-Koordinaten.', 'Man sucht versteckte Behälter.', 'In den Behältern liegt oft ein Logbuch.', 'Ich bin eine moderne, weltweite Schatzsuche.'], 'Geocaching', ['Orientierungslauf', 'Pokémon GO', 'Schnitzeljagd']);

  br('wiss', 3, 'Welche Elemente sind nach Personen benannt?', ['Curium', 'Einsteinium', 'Fermium', 'Mendelevium', 'Nobelium', 'Lawrencium'], ['Plutonium', 'Uran', 'Californium', 'Polonium']);
  br('musik', 1, 'Welche davon sind Saiteninstrumente?', ['Violine', 'Cello', 'Harfe', 'Banjo', 'Mandoline', 'Kontrabass'], ['Klarinette', 'Trompete', 'Oboe', 'Querflöte']);
  br('allg', 1, 'Wer stammt aus der griechischen Mythologie?', ['Athene', 'Hermes', 'Artemis', 'Poseidon', 'Hades', 'Persephone'], ['Thor', 'Loki', 'Odin', 'Freya']);
  br('geo', 2, 'Welche Städte liegen an der Donau?', ['Wien', 'Budapest', 'Belgrad', 'Bratislava', 'Ulm', 'Regensburg'], ['Prag', 'Zagreb', 'München', 'Dresden']);
  br('allg', 3, 'Welche Romane stammen von Jules Verne?', ['20.000 Meilen unter dem Meer', 'Reise zum Mittelpunkt der Erde', 'In 80 Tagen um die Welt', 'Die geheimnisvolle Insel', 'Von der Erde zum Mond', 'Fünf Wochen im Ballon'], ['Die Schatzinsel', 'Dracula', 'Robinson Crusoe', 'Frankenstein']);

  so('sport', 3, 'Sortiere die ersten Sommerspiele der Neuzeit: die früheste zuerst', [['Athen', 1896], ['Paris', 1900], ['St. Louis', 1904], ['London', 1908]]);
  so('allg', 3, 'Sortiere die Romane nach Erscheinen: der älteste zuerst', [['Frankenstein', 1818], ['Alice im Wunderland', 1865], ['Eine Studie in Scharlachrot', 1887], ['Dracula', 1897]]);
  so('tech', 3, 'Sortiere die Computer: der älteste zuerst', [['ENIAC', 1946], ['UNIVAC I', 1951], ['IBM 701', 1952], ['Apple I', 1976]]);
  so('allg', 2, 'Sortiere nach Baubeginn: das früheste zuerst', [['Eiffelturm', 1887], ['Empire State Building', 1930], ['Oper von Sydney', 1959], ['Burj Khalifa', 2004]]);
  so('musik', 2, 'Sortiere die Komponisten nach Geburtsjahr: der älteste zuerst', [['Johann Sebastian Bach', 1685], ['Wolfgang Amadeus Mozart', 1756], ['Ludwig van Beethoven', 1770], ['Frédéric Chopin', 1810]]);

  es('wiss', 2, 'Um wie viel Grad ist die Erdachse geneigt?', 23.4, 'Grad');
  es('wiss', 3, 'Wie groß ist der Durchmesser der Milchstraße ungefähr?', 100000, 'Lichtjahre');
  es('geo', 3, 'Wie lang ist der Suezkanal ungefähr?', 193, 'km');
  es('wiss', 2, 'Wie viele Muskeln hat der menschliche Körper ungefähr?', 650, 'Muskeln');

  /* ================= v12: CHATGPT-LÜGEN (geprüft, entschärft) ================= */
  lg('musik', 3, 'Queen', ['Queen veröffentlichte das erste Album schon 1971.', 'Freddie Mercury wurde auf Sansibar geboren.', 'Brian May ist promovierter Astrophysiker.', 'Bassist John Deacon studierte Elektronik.']);
  lg('musik', 3, 'Die Beatles', ['George Harrison war das älteste Mitglied der Beatles.', '„Abbey Road“ erschien 1969.', 'George Harrison schrieb „Something“.', 'Ringo Starr singt „Octopus’s Garden“.']);
  lg('musik', 2, 'Jazz-Legenden', ['Louis Armstrong wurde in Chicago geboren.', 'Miles Davis war vor allem Trompeter.', 'John Coltrane spielte Saxofon.', 'Ella Fitzgerald nannte man „First Lady of Song“.']);
  lg('musik', 2, 'Klassische Komponisten', ['Beethoven wurde in Wien geboren.', 'Chopin wurde in Polen geboren.', 'Vivaldi war katholischer Priester.', 'Haydn arbeitete lange für die Fürsten Esterházy.']);
  lg('musik', 3, 'Die CD', ['Die Audio-CD hat Sony ganz allein entwickelt.', 'Der erste CD-Spieler kam 1982 auf den Markt.', 'Eine Audio-CD fasst ursprünglich rund 74 Minuten Musik.', 'Eine Audio-CD speichert Ton mit 16 Bit.']);
  lg('geo', 2, 'Afrika', ['Der Kilimandscharo liegt in Kenia.', 'Der Viktoriasee grenzt an Tansania, Uganda und Kenia.', 'Der Sambesi fließt durch Sambia und Mosambik.', 'Madagaskar liegt vor der Südostküste Afrikas.']);
  lg('geo', 2, 'Südamerika', ['Der Titicacasee liegt komplett in Peru.', 'Die Atacama-Wüste liegt in Chile.', 'Paraguay hat keinen Zugang zum Meer.', 'Der Salto Ángel liegt in Venezuela.']);
  lg('geo', 1, 'Mittelmeerinseln', ['Korsika gehört zu Italien.', 'Sardinien gehört zu Italien.', 'Kreta ist die größte griechische Insel.', 'Malta ist ein eigener Staat.']);
  lg('geo', 3, 'Asien', ['Bhutan grenzt direkt an Nepal.', 'Der Mekong fließt durch sechs Länder.', 'Der Ganges mündet in den Golf von Bengalen.', 'Borneo teilen sich Indonesien, Malaysia und Brunei.']);
  lg('geo', 2, 'Europäische Flüsse', ['Die Loire mündet ins Mittelmeer.', 'Der Po mündet in die Adria.', 'Der Rhein mündet in die Nordsee.', 'Die Weichsel mündet in die Ostsee.']);
  lg('allg', 3, 'Erfindungen des Alltags', ['Luftpolsterfolie wurde von Anfang an als Verpackung erfunden.', 'Die Mikrowelle entstand durch Experimente mit Radar.', 'Den Klettverschluss erfand ein Schweizer Ingenieur.', 'Der erste Barcode wurde 1974 auf einer Kaugummipackung gescannt.']);
  lg('allg', 2, 'LEGO', ['LEGO wurde in Schweden gegründet.', 'Der Name kommt vom dänischen „leg godt“ – „spiel gut“.', 'Die Firma wurde 1932 gegründet.', 'Der heutige LEGO-Stein wurde 1958 patentiert.']);
  lg('allg', 2, 'Maße und Einheiten', ['Ein Knoten entspricht genau einem Kilometer pro Stunde.', 'Eine Seemeile ist 1.852 Meter lang.', 'Ein Karat entspricht 200 Milligramm.', 'Ein Hektar hat 10.000 Quadratmeter.']);
  lg('allg', 3, 'Berühmte Bauwerke', ['Die Golden Gate Bridge ist älter als die Brooklyn Bridge.', 'Der Eiffelturm wurde zur Weltausstellung 1889 gebaut.', 'Die Tower Bridge wurde 1894 eröffnet.', 'Das Empire State Building wurde 1931 fertig.']);
  lg('allg', 2, 'Zahlen und Maße', ['Ein Lichtjahr ist die Strecke, die Licht in einem Monat zurücklegt.', 'Ein Dutzend sind zwölf Stück.', 'Ein Halbkreis hat 180 Grad.', 'Ein Oktett besteht aus acht Musikern.']);
  lg('wiss', 3, 'Blut', ['Rote Blutkörperchen eines Erwachsenen haben einen Zellkern.', 'Blutplättchen helfen bei der Blutgerinnung.', 'Blutplasma macht gut die Hälfte des Blutes aus.', 'Hämoglobin transportiert Sauerstoff.']);
  lg('wiss', 2, 'Pflanzen', ['Bambus ist botanisch ein Baum.', 'Manche Bambusarten wachsen fast einen Meter pro Tag.', 'Die Venusfliegenfalle fängt kleine Tiere.', 'Mammutbäume gehören zu den größten Bäumen der Erde.']);
  lg('wiss', 1, 'Elemente', ['Das Zeichen für Silber ist „Si“.', 'Gold hat das Zeichen „Au“.', 'Natrium hat das Zeichen „Na“.', 'Wolfram hat das Zeichen „W“.']);
  lg('wiss', 2, 'Das Auge', ['Die Netzhaut liegt vor der Hornhaut.', 'Die Iris regelt die Größe der Pupille.', 'Die Linse stellt scharf.', 'Der Sehnerv leitet Signale zum Gehirn.']);
  lg('wiss', 3, 'Mikroben', ['Viren haben einen eigenen Stoffwechsel.', 'Bakterien vermehren sich durch Zellteilung.', 'Antibiotika wirken gegen Bakterien.', 'Manche Mikroorganismen leben in kochend heißen Quellen.']);
  lg('nostalgie', 3, 'Das frühe Internet', ['YouTube wurde schon 2003 gegründet.', 'ICQ erschien 1996.', 'Facebook startete 2004.', 'Myspace wurde 2003 gegründet.']);
  lg('nostalgie', 2, 'Handhelds', ['Der Nintendo DS erschien 2001.', 'Die PSP kam 2004 in Japan auf den Markt.', 'Der Nintendo DS hatte zwei Bildschirme.', 'Die PSP spielte Filme auf UMD-Discs ab.']);
  lg('nostalgie', 3, 'Musik und Internet', ['Spotify startete schon 2005.', 'Der iPod wurde 2001 vorgestellt.', 'Der iTunes Store öffnete 2003.', 'Skype erschien 2003.']);
  lg('nostalgie', 2, 'Soziale Netzwerke', ['Instagram gab es schon vor Facebook.', 'Facebook entstand 2004.', 'Twitter startete 2006.', 'StudiVZ wurde 2005 gegründet.']);
  lg('nostalgie', 3, 'Serien der 2000er', ['„Lost“ startete in den USA 2006.', '„Dr. House“ startete 2004.', '„How I Met Your Mother“ startete 2005.', '„Scrubs“ lief ab 2001.']);
  lg('film', 2, 'Der weiße Hai', ['George Lucas führte bei „Der weiße Hai“ Regie.', 'Der Hai wurde am Set „Bruce“ genannt.', 'Der Film kam 1975 ins Kino.', 'Er basiert auf einem Roman von Peter Benchley.']);
  lg('film', 2, 'Zurück in die Zukunft', ['Der erste Teil erschien 1987.', 'Robert Zemeckis führte Regie.', 'Michael J. Fox spielte Marty McFly.', 'Christopher Lloyd spielte Doc Brown.']);
  lg('film', 1, 'Matrix', ['Neo wird von Brad Pitt gespielt.', 'Laurence Fishburne spielt Morpheus.', 'Der Film kam 1999 ins Kino.', 'Regie führten Lana und Lilly Wachowski.']);
  lg('film', 3, 'Der Pate', ['Al Pacino spielt Vito Corleone.', 'Marlon Brando gewann für seine Rolle den Oscar.', 'Francis Ford Coppola führte Regie.', 'Die Geschichte basiert auf einem Roman von Mario Puzo.']);
  lg('film', 3, 'Casablanca', ['„Casablanca“ wurde größtenteils in Marokko gedreht.', 'Humphrey Bogart spielt Rick Blaine.', 'Ingrid Bergman spielt Ilsa Lund.', 'Der Film erschien 1942.']);
  lg('gesch', 3, 'Mittelalter', ['Die Magna Carta wurde 1315 besiegelt.', 'Die Pest erreichte Europa um 1347.', 'Die Hanse war ein großer Städtebund des Handels.', 'Karl der Große wurde im Jahr 800 zum Kaiser gekrönt.']);
  lg('gesch', 2, 'Kolumbus', ['Kolumbus betrat 1492 das nordamerikanische Festland.', 'Seine Schiffe hießen Santa María, Pinta und Niña.', 'Die spanische Krone finanzierte die Reise.', 'Er glaubte, einen Seeweg nach Asien gefunden zu haben.']);
  lg('gesch', 2, 'Amerikanischer Bürgerkrieg', ['Abraham Lincoln wurde erst nach Kriegsende Präsident.', 'Der Krieg begann 1861.', 'Die Südstaaten bildeten die Konföderation.', 'Die Sklaverei war ein zentraler Streitpunkt.']);
  lg('gesch', 2, 'Industrielle Revolution', ['Die industrielle Revolution begann in Frankreich.', 'James Watt verbesserte die Dampfmaschine entscheidend.', 'Die Textilindustrie gehörte zu den ersten Industrien.', 'Eisenbahnen veränderten den Transport grundlegend.']);
  lg('gesch', 3, 'Die Titanic und ihre Schwestern', ['Die Olympic war das jüngste der drei Schwesterschiffe.', 'Die Titanic war beim Stapellauf das größte Schiff der Welt.', 'Die Titanic sank 1912.', 'Die Britannic sank im Ersten Weltkrieg.']);
  lg('sport', 2, 'Fußball-WM', ['Die erste WM fand 1934 in Italien statt.', 'Das erste WM-Finale fand in Montevideo statt.', 'Uruguay gewann das erste WM-Finale.', 'An der ersten WM nahmen 13 Mannschaften teil.']);
  lg('sport', 3, 'Tennis', ['Wimbledon wurde erstmals 1887 ausgetragen.', 'Wimbledon gilt als ältestes Tennisturnier der Welt.', 'Die French Open werden auf Sand gespielt.', 'Der Davis Cup wurde erstmals 1900 ausgetragen.']);
  lg('sport', 3, 'Formel 1', ['Die Formel-1-WM gibt es seit 1960.', 'Giuseppe Farina wurde der erste Formel-1-Weltmeister.', 'Der Große Preis von Monaco fand erstmals 1929 statt.', 'Michael Schumacher und Lewis Hamilton haben je sieben Titel.']);
  lg('sport', 2, 'Schwimmen', ['Beim Brustschwimmen sind Kraulbeinschläge vorgeschrieben.', 'Schmetterling ist eine eigene Disziplin.', 'Olympische Becken sind 50 Meter lang.', 'Beim Rückenschwimmen startet man im Wasser.']);
  lg('sport', 2, 'Leichtathletik-Regeln', ['Beim Kugelstoßen darf man mit beiden Händen stoßen.', 'Speerwurf ist eine olympische Disziplin.', 'Der Zehnkampf hat zehn Disziplinen.', 'Beim Weitsprung misst man ab dem Absprungbalken.']);
  lg('essen', 2, 'Kaffee', ['Der Espresso wurde in Frankreich erfunden.', 'Die Kaffeepflanze stammt ursprünglich aus Afrika.', 'Espresso wird unter hohem Druck gebrüht.', 'Entkoffeinierter Kaffee enthält noch etwas Koffein.']);
  lg('essen', 3, 'Schokolade', ['Kakaobohnen werden vor der Verarbeitung normalerweise nicht fermentiert.', 'Kakaobutter wird aus Kakaobohnen gewonnen.', 'Kakao stammt aus Mittel- und Südamerika.', 'Zartbitterschokolade enthält mehr Kakao als Vollmilchschokolade.']);
  lg('essen', 2, 'Käse aus Europa', ['Gouda stammt ursprünglich aus Belgien.', 'Roquefort ist ein französischer Blauschimmelkäse.', 'Emmentaler stammt aus der Schweiz.', 'Parmesan reift mindestens zwölf Monate.']);
  lg('essen', 3, 'Safran und Co.', ['Safran besteht aus den Blütenblättern des Krokus.', 'Für ein Kilo Safran braucht man über 100.000 Blüten.', 'Vanille ist die Frucht einer Orchidee.', 'Zimt ist getrocknete Baumrinde.']);
  lg('essen', 3, 'Obst und Botanik', ['Die Erdbeere ist botanisch eine Beere.', 'Die Banane ist botanisch eine Beere.', 'Die Tomate ist botanisch eine Frucht.', 'Die Ananas ist ein Fruchtverband.']);
  lg('gaming', 2, 'Tetris', ['Tetris wurde in Japan erfunden.', 'Alexei Paschitnow erfand Tetris 1984.', 'Alle sieben Spielsteine bestehen aus vier Quadraten.', 'Der Name kommt auch vom griechischen Wort für „vier“.']);
  lg('gaming', 2, 'Valve und Steam', ['Steam startete schon 1999.', 'Steam gehört zu Valve.', 'Half-Life erschien 1998.', 'Portal erschien 2007.']);
  lg('gaming', 2, 'The Elder Scrolls', ['Skyrim erschien vor Oblivion.', 'Morrowind erschien 2002.', 'Oblivion erschien 2006.', 'Skyrim spielt in der Provinz Himmelsrand.']);
  lg('gaming', 3, 'The Witcher', ['Die Witcher-Bücher stammen von einem tschechischen Autor.', 'Die Hauptfigur heißt Geralt von Riva.', 'Das erste Witcher-Spiel erschien 2007.', 'Die Spiele stammen von CD Projekt Red.']);
  lg('gaming', 3, 'Indie-Spiele', ['Stardew Valley hat ein großes Entwicklerteam erschaffen.', 'In Stardew Valley erbt man einen Bauernhof vom Großvater.', 'Terraria erschien 2011.', 'Hollow Knight stammt vom australischen Studio Team Cherry.']);
  lg('sprache', 2, 'Fremdwörter', ['„Fenster“ stammt aus dem Französischen.', '„Büro“ stammt aus dem Französischen.', '„Portemonnaie“ stammt aus dem Französischen.', '„Garage“ stammt aus dem Französischen.']);
  lg('sprache', 2, 'Deutsche Wörter im Englischen', ['„Rucksack“ kennt man im Englischen nicht.', '„Kindergarten“ sagt man auch im Englischen.', '„Zeitgeist“ benutzt man auch im Englischen.', '„Doppelgänger“ gibt es auch im Englischen.']);
  lg('sprache', 1, 'Redewendungen', ['„Die Flinte ins Korn werfen“ heißt, hartnäckig weiterzukämpfen.', '„Ins Fettnäpfchen treten“ heißt, etwas Peinliches tun.', '„Jemandem einen Bären aufbinden“ heißt, jemanden anzuschwindeln.', '„Tomaten auf den Augen haben“ heißt, etwas Offensichtliches nicht sehen.']);
  lg('sprache', 2, 'Grammatik', ['Das Deutsche hat fünf Fälle.', 'Der Genitiv ist einer der deutschen Fälle.', 'Nomen schreibt man im Deutschen groß.', 'Adjektive werden im Deutschen gebeugt.']);
  lg('tech', 2, 'Bluetooth', ['Bluetooth ist nach einem schwedischen König benannt.', 'Bluetooth funkt im 2,4-Gigahertz-Bereich.', 'Das Bluetooth-Logo kombiniert zwei Runen.', 'Bluetooth verbindet Geräte ohne Kabel.']);
  lg('tech', 1, 'USB', ['USB wurde für drahtlose Datenübertragung entwickelt.', 'USB steht für Universal Serial Bus.', 'USB entstand Mitte der 1990er.', 'Über USB kann man auch Geräte laden.']);
  lg('tech', 3, 'Computer-Hardware', ['Eine SSD speichert Daten auf rotierenden Magnetscheiben.', '„SSD“ steht für Solid State Drive.', 'Arbeitsspeicher verliert ohne Strom seinen Inhalt.', 'Der Prozessor führt die Rechenbefehle aus.']);
  lg('tech', 2, 'Bildschirme', ['OLED-Bildschirme brauchen eine Hintergrundbeleuchtung.', 'OLED steht für organische Leuchtdiode.', 'LCD-Bildschirme nutzen Flüssigkristalle.', 'Viele LCDs haben eine LED-Hintergrundbeleuchtung.']);
  lg('tech', 3, 'Fotografie', ['Ein RAW-Foto ist schon ein fertig entwickeltes JPEG.', 'Eine kleine Blendenzahl bedeutet eine große Blendenöffnung.', 'Die Blende beeinflusst die Schärfentiefe.', 'Lange Belichtungszeiten verwischen Bewegungen.']);

  /* ================= v12: VON CLAUDE GESCHRIEBEN – Sortieren ================= */
  so('sprache', 1, 'Sortiere nach Buchstaben: das kürzeste Wort zuerst', [['Ei', '2'], ['Haus', '4'], ['Fenster', '7'], ['Kühlschrank', '11']]);
  so('sprache', 3, 'Sortiere nach Muttersprachlern: die wenigsten zuerst', [['Niederländisch', 'ca. 25 Mio.'], ['Deutsch', 'ca. 95 Mio.'], ['Spanisch', 'ca. 480 Mio.'], ['Mandarin', 'ca. 940 Mio.']]);
  so('sprache', 2, 'Sortiere die Fälle: der 1. Fall zuerst', [['Nominativ', '1. Fall'], ['Genitiv', '2. Fall'], ['Dativ', '3. Fall'], ['Akkusativ', '4. Fall']]);
  so('sprache', 3, 'Sortiere die Alphabete nach Buchstaben: das kürzeste zuerst', [['Hawaiianisch', '13'], ['Italienisch', '21'], ['Englisch', '26'], ['Russisch', '33']]);
  so('reality', 2, 'Sortiere nach Start in Deutschland: die älteste Show zuerst', [['Big Brother', 2000], ['Ich bin ein Star – Holt mich hier raus!', 2004], ['Germany’s Next Topmodel', 2006], ['The Voice of Germany', 2011]]);
  so('reality', 3, 'Sortiere nach Start in Deutschland: die älteste Show zuerst', [['Der Bachelor', 2003], ['Das Supertalent', 2007], ['Love Island', 2017], ['Temptation Island', 2019]]);
  so('promis', 2, 'Sortiere nach Geburtsjahr: der älteste zuerst', [['Thomas Gottschalk', 1950], ['Dieter Bohlen', 1954], ['Günther Jauch', 1956], ['Stefan Raab', 1966]]);
  so('promis', 3, 'Sortiere nach Geburtsjahr: die älteste zuerst', [['Heidi Klum', 1973], ['Barbara Schöneberger', 1974], ['Helene Fischer', 1984], ['Lena Meyer-Landrut', 1991]]);
  so('promis', 2, 'Sortiere nach Geburtsjahr: die älteste zuerst', [['Madonna', 1958], ['Jennifer Lopez', 1969], ['Beyoncé', 1981], ['Taylor Swift', 1989]]);
  so('essen', 1, 'Sortiere nach Garzeit: die kürzeste zuerst', [['Weiches Ei', 'ca. 5 Min.'], ['Spaghetti', 'ca. 10 Min.'], ['Kartoffeln', 'ca. 20 Min.'], ['Rinderrouladen', 'ca. 2 Std.']]);
  so('essen', 2, 'Sortiere die Garstufen beim Steak: die blutigste zuerst', [['Rare', 'blutig'], ['Medium rare', 'rosa-blutig'], ['Medium', 'rosa'], ['Well done', 'durch']]);
  so('spiele', 2, 'Sortiere nach Spielfeldgröße: das kleinste zuerst', [['Tic-Tac-Toe', '9 Felder'], ['Mühle', '24 Punkte'], ['Schach', '64 Felder'], ['Go', '361 Punkte']]);
  so('spiele', 3, 'Sortiere die Skat-Farben nach Grundwert: die niedrigste zuerst', [['Karo', '9'], ['Herz', '10'], ['Pik', '11'], ['Kreuz', '12']]);
  so('spiele', 2, 'Sortiere die Brettspiele nach Erscheinen: das älteste zuerst', [['Monopoly', 1935], ['Scrabble', 1948], ['Risiko', 1957], ['Catan', 1995]]);
  so('nostalgie', 2, 'Sortiere nach Erscheinen: das älteste zuerst', [['Game Boy', 1989], ['Tamagotchi', 1996], ['Furby', 1998], ['Nintendo DS', 2004]]);
  so('nostalgie', 3, 'Sortiere die Messenger nach Start: der älteste zuerst', [['ICQ', 1996], ['MSN Messenger', 1999], ['Skype', 2003], ['WhatsApp', 2009]]);
  so('allg', 3, 'Sortiere die Adelstitel: der höchste zuerst', [['König', '1.'], ['Herzog', '2.'], ['Graf', '3.'], ['Freiherr', '4.']]);
  so('allg', 2, 'Sortiere die Sternzeichen im Jahr: das früheste zuerst', [['Wassermann', 'ab 21. Januar'], ['Widder', 'ab 21. März'], ['Löwe', 'ab 23. Juli'], ['Skorpion', 'ab 24. Oktober']]);
  so('geo', 2, 'Sortiere nach Einwohnern: das kleinste Land zuerst', [['Luxemburg', 'ca. 0,7 Mio.'], ['Österreich', 'ca. 9 Mio.'], ['Polen', 'ca. 37 Mio.'], ['Deutschland', 'ca. 84 Mio.']]);
  so('gesch', 3, 'Sortiere die Ereignisse: das früheste zuerst', [['Erster Kreuzzug', 1096], ['Magna Carta', 1215], ['Beginn des Hundertjährigen Krieges', 1337], ['Fall Konstantinopels', 1453]]);
  so('film', 2, 'Sortiere die Animationsfilme: der älteste zuerst', [['Toy Story', 1995], ['Shrek', 2001], ['Findet Nemo', 2003], ['Die Eiskönigin', 2013]]);
  so('musik', 2, 'Sortiere die ESC-Siege: der früheste zuerst', [['ABBA', 1974], ['Nicole', 1982], ['Lena', 2010], ['Måneskin', 2021]]);
  so('tech', 2, 'Sortiere die Meilensteine: der früheste zuerst', [['Erstes Handy zu kaufen (Motorola)', 1983], ['Erste SMS', 1992], ['Erstes iPhone', 2007], ['Erstes iPad', 2010]]);
  so('sport', 2, 'Sortiere die Judo-Gürtel: der Anfänger zuerst', [['Weiß', '1.'], ['Gelb', '2.'], ['Orange', '3.'], ['Grün', '4.']]);
  so('sport', 2, 'Sortiere nach Länge des Spielfelds: das kürzeste zuerst', [['Volleyball', '18 m'], ['Basketball', '28 m'], ['Handball', '40 m'], ['Fußball', '105 m']]);
  so('gaming', 2, 'Sortiere die Spiele nach Erscheinen: das älteste zuerst', [['Super Mario Bros.', 1985], ['Zelda: Ocarina of Time', 1998], ['World of Warcraft', 2004], ['Fortnite', 2017]]);
  so('tiere', 1, 'Sortiere nach Anzahl der Beine: die wenigsten zuerst', [['Schlange', '0'], ['Huhn', '2'], ['Ameise', '6'], ['Spinne', '8']]);
  so('wiss', 2, 'Sortiere die Regenbogenfarben: von außen nach innen', [['Rot', '1.'], ['Gelb', '3.'], ['Grün', '4.'], ['Blau', '5.']]);

  /* ================= v12: VON CLAUDE GESCHRIEBEN – Treffer-Brett ================= */
  br('nostalgie', 3, 'Welche Handys stammen von Nokia?', ['3310', '3210', '6310', 'N95', '8210', '7650'], ['Razr', 'T610', 'C35', 'StarTAC']);
  br('nostalgie', 2, 'Was gab es schon vor 2005?', ['ICQ', 'MSN Messenger', 'Myspace', 'Skype', 'Facebook', 'Friendster'], ['WhatsApp', 'Instagram', 'Snapchat', 'TikTok']);
  br('tech', 1, 'Welche Firmen bauen oder bauten Smartphones?', ['Samsung', 'Apple', 'Nokia', 'Xiaomi', 'Huawei', 'Motorola'], ['Intel', 'Adobe', 'Netflix', 'Spotify']);
  br('tech', 2, 'Welche davon sind Betriebssysteme?', ['Linux', 'Windows', 'macOS', 'Android', 'iOS', 'ChromeOS'], ['Chrome', 'Firefox', 'Office', 'Photoshop']);
  br('geo', 3, 'Welche Länder haben keinen Zugang zum Meer?', ['Schweiz', 'Österreich', 'Ungarn', 'Tschechien', 'Luxemburg', 'Paraguay', 'Bolivien'], ['Portugal', 'Belgien', 'Slowenien']);
  br('geo', 3, 'Welche Länder liegen komplett auf der Südhalbkugel?', ['Australien', 'Argentinien', 'Chile', 'Südafrika', 'Neuseeland', 'Madagaskar'], ['Mexiko', 'Ägypten', 'Indien', 'Spanien']);
  br('geo', 2, 'Welche Städte sind Hauptstädte?', ['Canberra', 'Ottawa', 'Bern', 'Wellington', 'Brasília', 'Ankara'], ['Sydney', 'Zürich', 'Istanbul', 'Toronto']);
  br('allg', 1, 'Welche davon sind Sternzeichen?', ['Widder', 'Stier', 'Zwillinge', 'Krebs', 'Skorpion', 'Steinbock'], ['Drache', 'Tiger', 'Pferd', 'Hase']);
  br('allg', 2, 'Welche Zahlen sind Primzahlen?', ['2', '3', '5', '7', '11', '13', '17'], ['9', '15', '21']);
  br('sport', 2, 'Welche Sportarten sind olympisch?', ['Rudern', 'Fechten', 'Judo', 'Handball', 'Triathlon', 'Badminton'], ['Darts', 'Snooker', 'Kegeln', 'Schach']);
  br('sport', 3, 'Wer hat schon die Fußball-EM der Männer gewonnen?', ['Deutschland', 'Spanien', 'Frankreich', 'Italien', 'Niederlande', 'Portugal', 'Griechenland'], ['England', 'Belgien', 'Kroatien']);
  br('gaming', 1, 'Wer gehört zur Super-Mario-Welt?', ['Luigi', 'Peach', 'Bowser', 'Yoshi', 'Toad', 'Wario'], ['Link', 'Sonic', 'Kirby', 'Samus']);
  br('gaming', 3, 'Welche davon sind Battle-Royale-Spiele?', ['Fortnite', 'PUBG', 'Apex Legends', 'Call of Duty: Warzone', 'Fall Guys'], ['Minecraft', 'FIFA', 'Tetris', 'Stardew Valley', 'Die Sims']);
  br('film', 1, 'Welche Filme sind von Pixar?', ['Toy Story', 'Findet Nemo', 'Oben', 'Ratatouille', 'WALL·E', 'Alles steht Kopf'], ['Shrek', 'Die Eiskönigin', 'Ice Age', 'Madagascar']);
  br('film', 3, 'Wer spielte schon Batman im Kino?', ['Michael Keaton', 'Val Kilmer', 'George Clooney', 'Christian Bale', 'Ben Affleck', 'Robert Pattinson'], ['Tom Cruise', 'Ryan Reynolds', 'Henry Cavill', 'Andrew Garfield']);
  br('musik', 1, 'Wer war bei den Beatles?', ['John Lennon', 'Paul McCartney', 'George Harrison', 'Ringo Starr'], ['Mick Jagger', 'Keith Richards', 'Roger Daltrey', 'Brian May', 'Eric Clapton', 'Pete Townshend']);
  br('musik', 2, 'Welche Songs sind von Queen?', ['Bohemian Rhapsody', 'We Will Rock You', 'Don’t Stop Me Now', 'Radio Ga Ga', 'Somebody to Love', 'Under Pressure'], ['Hotel California', 'Stairway to Heaven', 'Smoke on the Water', 'Imagine']);
  br('essen', 2, 'Welche davon sind Nudelsorten?', ['Farfalle', 'Penne', 'Rigatoni', 'Tagliatelle', 'Orecchiette', 'Fusilli'], ['Risotto', 'Bruschetta', 'Tiramisu', 'Polenta']);
  br('reality', 2, 'Wer hat schon das Dschungelcamp moderiert?', ['Sonja Zietlow', 'Dirk Bach', 'Daniel Hartwich', 'Jan Köppen'], ['Oliver Pocher', 'Günther Jauch', 'Inka Bause', 'Daniela Katzenberger', 'Heidi Klum', 'Stefan Raab']);
  br('promis', 3, 'Wer saß schon in der Jury von „Let’s Dance“?', ['Joachim Llambi', 'Motsi Mabuse', 'Jorge González', 'Harald Glööckler'], ['Dieter Bohlen', 'Heidi Klum', 'Thomas Gottschalk', 'Bruce Darnell', 'Michelle Hunziker', 'Stefan Raab']);
  br('sprache', 2, 'Welche Wörter schreibt man mit „ß“?', ['Straße', 'Fuß', 'Gruß', 'groß', 'weiß', 'heißen'], ['Fluss', 'Kuss', 'muss', 'Schloss']);
  br('sprache', 3, 'Welche Wörter kommen aus dem Italienischen?', ['Konto', 'Bank', 'Piano', 'Cello', 'Spaghetti', 'Risiko'], ['Büro', 'Kindergarten', 'Kiosk', 'Algebra']);
  br('tiere', 3, 'Welche Tiere halten echten Winterschlaf?', ['Igel', 'Murmeltier', 'Siebenschläfer', 'Fledermaus', 'Haselmaus', 'Ziesel'], ['Eichhörnchen', 'Braunbär', 'Fuchs', 'Reh']);
  br('wiss', 2, 'Welche davon sind Edelgase?', ['Helium', 'Neon', 'Argon', 'Krypton', 'Xenon', 'Radon'], ['Wasserstoff', 'Stickstoff', 'Sauerstoff', 'Chlor']);
  br('gesch', 3, 'Wer gründete 1957 die EWG mit?', ['Deutschland', 'Frankreich', 'Italien', 'Belgien', 'Niederlande', 'Luxemburg'], ['Großbritannien', 'Spanien', 'Dänemark', 'Österreich']);

  /* ================= v12: VON CLAUDE GESCHRIEBEN – Zuordnen ================= */
  zu('nostalgie', 2, 'Serie → Figur', [['Die Simpsons', 'Homer'], ['Friends', 'Chandler'], ['Scrubs', 'J.D.'], ['Malcolm mittendrin', 'Dewey']]);
  zu('nostalgie', 3, 'Dienst → Startjahr', [['ICQ', '1996'], ['MSN Messenger', '1999'], ['StudiVZ', '2005'], ['WhatsApp', '2009']]);
  zu('nostalgie', 2, 'Kultobjekt → Was es war', [['Tamagotchi', 'Virtuelles Haustier'], ['Furby', 'Plappernde Plüschfigur'], ['Game Boy', 'Tragbare Konsole'], ['Diddl', 'Springmaus mit Riesenfüßen']]);
  zu('sport', 1, 'Sportler → Sportart', [['Dirk Nowitzki', 'Basketball'], ['Steffi Graf', 'Tennis'], ['Magdalena Neuner', 'Biathlon'], ['Michael Phelps', 'Schwimmen']]);
  zu('sport', 2, 'Verein → Stadion', [['FC Bayern München', 'Allianz Arena'], ['Borussia Dortmund', 'Signal Iduna Park'], ['FC Schalke 04', 'Veltins-Arena'], ['Hamburger SV', 'Volksparkstadion']]);
  zu('sport', 2, 'Sportart → Begriff', [['Golf', 'Birdie'], ['Tennis', 'Ass'], ['Bowling', 'Strike'], ['Fußball', 'Hattrick']]);
  zu('film', 1, 'Film → Bösewicht', [['Star Wars', 'Darth Vader'], ['Der König der Löwen', 'Scar'], ['Harry Potter', 'Voldemort'], ['Batman', 'Joker']]);
  zu('film', 2, 'Film → Berühmter Satz', [['Terminator', '„I’ll be back.“'], ['E.T.', '„Nach Hause telefonieren.“'], ['Casablanca', '„Schau mir in die Augen, Kleines.“'], ['Star Wars', '„Möge die Macht mit dir sein.“']]);
  zu('film', 2, 'Serie → Stadt', [['Friends', 'New York'], ['Breaking Bad', 'Albuquerque'], ['Die Simpsons', 'Springfield'], ['Stranger Things', 'Hawkins']]);
  zu('musik', 1, 'Song → Interpret', [['Atemlos durch die Nacht', 'Helene Fischer'], ['99 Luftballons', 'Nena'], ['Major Tom', 'Peter Schilling'], ['Satellite', 'Lena']]);
  zu('musik', 2, 'Band → Herkunftsland', [['ABBA', 'Schweden'], ['U2', 'Irland'], ['AC/DC', 'Australien'], ['a-ha', 'Norwegen']]);
  zu('essen', 2, 'Getränk → Hauptzutat', [['Tequila', 'Agave'], ['Rum', 'Zuckerrohr'], ['Cidre', 'Äpfel'], ['Sake', 'Reis']]);
  zu('essen', 2, 'Soße → Hauptzutat', [['Pesto', 'Basilikum'], ['Aioli', 'Knoblauch'], ['Tzatziki', 'Joghurt'], ['Hollandaise', 'Butter und Eigelb']]);
  zu('essen', 3, 'Gericht → Land', [['Pierogi', 'Polen'], ['Haggis', 'Schottland'], ['Poutine', 'Kanada'], ['Feijoada', 'Brasilien']]);
  zu('geo', 2, 'Fluss → Land der Mündung', [['Nil', 'Ägypten'], ['Amazonas', 'Brasilien'], ['Mississippi', 'USA'], ['Jangtse', 'China']]);
  zu('geo', 1, 'Insel → Land', [['Sizilien', 'Italien'], ['Mallorca', 'Spanien'], ['Kreta', 'Griechenland'], ['Korsika', 'Frankreich']]);
  zu('geo', 1, 'Sehenswürdigkeit → Stadt', [['Kolosseum', 'Rom'], ['Sagrada Família', 'Barcelona'], ['Big Ben', 'London'], ['Atomium', 'Brüssel']]);
  zu('tech', 1, 'Firma → Gründer', [['Microsoft', 'Bill Gates'], ['Apple', 'Steve Jobs'], ['Facebook', 'Mark Zuckerberg'], ['Amazon', 'Jeff Bezos']]);
  zu('tech', 1, 'Dateiendung → Inhalt', [['.mp3', 'Musik'], ['.docx', 'Textdokument'], ['.xlsx', 'Tabelle'], ['.zip', 'Gepacktes Archiv']]);
  zu('gaming', 2, 'Figur → Spiel', [['Lara Croft', 'Tomb Raider'], ['Geralt', 'The Witcher'], ['Steve', 'Minecraft'], ['Ezio', 'Assassin’s Creed']]);
  zu('spiele', 1, 'Spiel → Typischer Ausruf', [['UNO', '„UNO!“'], ['Skat', '„Kontra!“'], ['Mau-Mau', '„Mau-Mau!“'], ['Poker', '„All-in!“']]);
  zu('allg', 1, 'Hochzeitstag → Jahre', [['Papierne Hochzeit', '1'], ['Hölzerne Hochzeit', '5'], ['Silberne Hochzeit', '25'], ['Goldene Hochzeit', '50']]);
  zu('allg', 1, 'Farben mischen → Ergebnis', [['Blau + Gelb', 'Grün'], ['Rot + Gelb', 'Orange'], ['Rot + Blau', 'Lila'], ['Rot + Weiß', 'Rosa']]);
  zu('sprache', 1, 'Abkürzung → Bedeutung', [['z. B.', 'zum Beispiel'], ['usw.', 'und so weiter'], ['bzw.', 'beziehungsweise'], ['ggf.', 'gegebenenfalls']]);
  zu('sprache', 2, 'Sprache → „Danke“', [['Spanisch', 'Gracias'], ['Italienisch', 'Grazie'], ['Französisch', 'Merci'], ['Niederländisch', 'Dank je']]);
  zu('promis', 2, 'Promi → Spitzname', [['Franz Beckenbauer', 'Der Kaiser'], ['Michael Schumacher', 'Schumi'], ['Boris Becker', 'Bum-Bum-Boris'], ['Elvis Presley', 'The King']]);
  zu('reality', 1, 'Show → Was man gewinnt', [['Bauer sucht Frau', 'Die große Liebe'], ['DSDS', 'Plattenvertrag'], ['Germany’s Next Topmodel', 'Modelvertrag'], ['Dschungelcamp', 'Dschungelkrone']]);
  zu('tiere', 1, 'Tier → Laut', [['Hund', 'Bellen'], ['Katze', 'Miauen'], ['Pferd', 'Wiehern'], ['Esel', 'Iahen']]);
  zu('wiss', 2, 'Planet → Mond', [['Erde', 'Mond'], ['Mars', 'Phobos'], ['Jupiter', 'Ganymed'], ['Saturn', 'Titan']]);
  zu('gesch', 3, 'Herrscher → Land', [['Ludwig XIV.', 'Frankreich'], ['Peter der Große', 'Russland'], ['Friedrich der Große', 'Preußen'], ['Heinrich VIII.', 'England']]);

  /* ================= v12: VON CLAUDE GESCHRIEBEN – Mehr oder weniger ================= */
  ho('nostalgie', 1, ['Was hat mehr Speicherplatz?', 'Was hat weniger Speicherplatz?'], ['Erster iPod (2001)', '5 GB'], ['Diskette', '1,44 MB']);
  ho('nostalgie', 2, ['Welches Handy ist schwerer?', 'Welches Handy ist leichter?'], ['Motorola DynaTAC (1983)', 'ca. 800 g'], ['Nokia 3310', 'ca. 133 g']);
  ho('nostalgie', 3, ['Welche Konsole wurde öfter verkauft?', 'Welche Konsole wurde seltener verkauft?'], ['Nintendo DS', 'ca. 154 Mio.'], ['Game Boy Advance', 'ca. 81 Mio.']);
  ho('gaming', 2, ['Welche Konsole wurde öfter verkauft?', 'Welche Konsole wurde seltener verkauft?'], ['PlayStation 2', 'über 155 Mio.'], ['Wii', 'ca. 101 Mio.']);
  ho('gaming', 3, ['Welches Spiel wurde öfter verkauft?', 'Welches Spiel wurde seltener verkauft?'], ['Super Mario Bros. (NES)', 'ca. 40 Mio.'], ['Tetris (Game Boy)', 'ca. 35 Mio.']);
  ho('gaming', 2, ['Wo spielen mehr Leute in einer Partie?', 'Wo spielen weniger Leute in einer Partie?'], ['Fortnite (Battle Royale)', '100'], ['Counter-Strike (Wettkampf)', '10']);
  ho('gaming', 3, ['Welche Pokémon-Generation brachte mehr neue Pokémon?', 'Welche brachte weniger neue Pokémon?'], ['1. Generation', '151'], ['2. Generation', '100']);
  ho('spiele', 2, ['Was hat mehr Spielsteine?', 'Was hat weniger Spielsteine?'], ['Domino (Doppel-Sechs)', '28'], ['Mühle', '18']);
  ho('spiele', 2, ['Wo würfelt man mit mehr Würfeln?', 'Wo würfelt man mit weniger Würfeln?'], ['Kniffel', '5'], ['Risiko (Angreifer)', 'bis zu 3']);
  ho('musik', 2, ['Welcher Song ist länger?', 'Welcher Song ist kürzer?'], ['Hey Jude', 'ca. 7:10 Min.'], ['Yesterday', 'ca. 2:05 Min.']);
  ho('musik', 3, ['Was hat mehr Saiten?', 'Was hat weniger Saiten?'], ['Konzertharfe', '47'], ['Konzertzither', 'bis ca. 42']);
  ho('musik', 3, ['Welcher Ton ist höher?', 'Welcher Ton ist tiefer?'], ['Kammerton a', '440 Hz'], ['Das mittlere C', 'ca. 262 Hz']);
  ho('film', 1, ['Welcher Film ist länger?', 'Welcher Film ist kürzer?'], ['Avengers: Endgame', 'ca. 181 Min.'], ['Der König der Löwen (1994)', 'ca. 88 Min.']);
  ho('film', 2, ['Welche Serie hat mehr Folgen?', 'Welche Serie hat weniger Folgen?'], ['Die Simpsons', 'über 750'], ['Friends', '236']);
  ho('film', 1, ['Welche Serie hat mehr Staffeln?', 'Welche Serie hat weniger Staffeln?'], ['Grey’s Anatomy', 'über 20'], ['Breaking Bad', '5']);
  ho('film', 3, ['Wer ist größer?', 'Wer ist kleiner?'], ['Chewbacca-Darsteller Peter Mayhew', 'ca. 2,18 m'], ['Darth-Vader-Darsteller David Prowse', 'ca. 1,98 m']);
  ho('promis', 1, ['Wer ist größer?', 'Wer ist kleiner?'], ['Dirk Nowitzki', '2,13 m'], ['Arnold Schwarzenegger', 'ca. 1,88 m']);
  ho('promis', 2, ['Wer ist größer?', 'Wer ist kleiner?'], ['Tom Hanks', 'ca. 1,83 m'], ['Tom Cruise', 'ca. 1,70 m']);
  ho('promis', 2, ['Wer ist älter?', 'Wer ist jünger?'], ['Helene Fischer', 'geb. 1984'], ['Lena Meyer-Landrut', 'geb. 1991']);
  ho('sprache', 2, ['Welches Alphabet hat mehr Buchstaben?', 'Welches Alphabet hat weniger Buchstaben?'], ['Deutsch (mit Ä, Ö, Ü, ß)', '30'], ['Englisch', '26']);
  ho('sprache', 2, ['Welche Sprache hat mehr Fälle?', 'Welche Sprache hat weniger Fälle?'], ['Finnisch', '15'], ['Deutsch', '4']);
  ho('sprache', 3, ['Welche Sprache hat mehr Muttersprachler?', 'Welche Sprache hat weniger Muttersprachler?'], ['Hindi', 'ca. 345 Mio.'], ['Deutsch', 'ca. 95 Mio.']);

  /* ================= v12: VON CLAUDE GESCHRIEBEN – Herr der Ringe (Fans) ================= */
  mc('hdr', 2, 'Wer besiegt in Moria den Balrog?', ['Gandalf', 'Aragorn', 'Legolas', 'Gimli']);
  mc('hdr', 3, 'Auf welchem Gipfel endet Gandalfs Kampf mit dem Balrog?', ['Silberzinne', 'Caradhras', 'Wetterspitze', 'Amon Hen']);
  mc('hdr', 3, 'Wie heißt Frodos Vater?', ['Drogo Beutlin', 'Bungo Beutlin', 'Bilbo Beutlin', 'Fosco Beutlin']);
  mc('hdr', 2, 'Wie heißt Sams große Liebe?', ['Rosie', 'Goldbeere', 'Lobelia', 'Esmeralda']);
  mc('hdr', 3, 'Wie heißt Tom Bombadils Frau?', ['Goldbeere', 'Arwen', 'Lúthien', 'Rosie']);
  mc('hdr', 2, 'Wie heißt das nahrhafte Reisebrot der Elben?', ['Lembas', 'Cram', 'Miruvor', 'Ent-Trunk']);
  mc('hdr', 3, 'Wer trägt am Ende den Elbenring Narya?', ['Gandalf', 'Elrond', 'Galadriel', 'Círdan']);
  tf('hdr', 2, 'Legolas ist der Sohn von Thranduil.', true);
  tf('hdr', 3, 'Im Buch bringt Arwen Frodo zur Furt des Bruinen.', false);
  tf('hdr', 3, 'Laut Buch segelt auch Gimli am Ende in den Westen.', true);
  tf('hdr', 1, 'Faramir ist der jüngere Bruder von Boromir.', true);
  es('hdr', 3, 'Wie alt wird Aragorn ungefähr?', 210, 'Jahre');

  /* ================= v12: VON CLAUDE GESCHRIEBEN – Harry Potter (Fans) ================= */
  mc('hp', 2, 'Wie heißt Hagrids Babydrache?', ['Norbert', 'Fluffy', 'Seidenschnabel', 'Krummbein']);
  mc('hp', 2, 'Wie heißt Rons Ratte?', ['Krätze', 'Krummbein', 'Trevor', 'Fang']);
  mc('hp', 3, 'Welche Gestalt hat Hermines Patronus?', ['Otter', 'Hirsch', 'Katze', 'Hase']);
  mc('hp', 3, 'Welche Gestalt hat Snapes Patronus?', ['Hirschkuh', 'Hirsch', 'Phönix', 'Wolf']);
  mc('hp', 2, 'Wie heißt der Todesfluch?', ['Avada Kedavra', 'Crucio', 'Imperio', 'Sectumsempra']);
  mc('hp', 3, 'Wer leitet im vierten Band die Schule Durmstrang?', ['Igor Karkaroff', 'Viktor Krum', 'Bartemius Crouch', 'Ludo Bagman']);
  mc('hp', 2, 'Wie heißen beim Quidditch die beiden wilden Bälle?', ['Klatscher', 'Kugler', 'Treiber', 'Pucks']);
  mc('hp', 3, 'Auf welcher Position spielt Ron Quidditch?', ['Hüter', 'Sucher', 'Treiber', 'Jäger']);
  tf('hp', 2, 'Sirius Black kann sich in einen großen schwarzen Hund verwandeln.', true);
  tf('hp', 3, 'Nevilles Eltern wurden von Bellatrix Lestrange gefoltert.', true);
  es('hp', 3, 'Wie viele Knuts ergeben einen Sickel?', 29, 'Knuts');
  es('hp', 3, 'Wie viele Sickel ergeben eine Galleone?', 17, 'Sickel');
})();
