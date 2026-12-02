/* =====================================================================
   COUCHQUIZ – Fragenkatalog
   ---------------------------------------------------------------------
   Neue Fragen einfach unten in der passenden Kategorie ergänzen.
   Format (eine Zeile pro Frage):

   mc(kategorie, schwierigkeit, 'Frage', ['RICHTIG', 'falsch', 'falsch', 'falsch']);
   tf(kategorie, schwierigkeit, 'Aussage', true/false);
   es(kategorie, schwierigkeit, 'Schätzfrage', zahl, 'Einheit');
   so(kategorie, schwierigkeit, 'Aufgabe', [['Erstes', Wert], ['Zweites', Wert], ['Drittes', Wert], ['Viertes', Wert]]);

   - Bei Multiple Choice steht die RICHTIGE Antwort IMMER an erster Stelle
     (das Spiel mischt die Reihenfolge selbst).
   - Schwierigkeit: 1 = leicht (100er-Feld), 2 = mittel (200), 3 = schwer (300)
   - Kategorien: allg, film, musik, wiss, gesch, essen, spiele, tiere, reality, promis,
     geo, sport, tech, nostalgie, sprache
   - Spezialkategorien (nur Tafel): hdr, hp
   - Kommazahlen bei Schätzfragen mit Punkt schreiben: 3.8
   ===================================================================== */

window.KATEGORIEN = {
  allg:   'Allgemeinwissen',
  film:   'Filme & Serien',
  musik:  'Musik',
  wiss:   'Wissenschaft',
  gesch:  'Geschichte',
  essen:  'Essen & Kochen',
  spiele: 'Spiele',
  tiere:  'Tiere',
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

/* Spezialkategorien: tauchen NUR auf der Tafel (Runde 2 / Heimspiel) auf, max. eine pro Tafel */
window.SPEZIAL = ['hdr', 'hp'];

window.FRAGEN = [];
(function () {
  var F = window.FRAGEN;
  function mc(k, d, q, a) { F.push({ k: k, d: d, t: 'mc', q: q, a: a }); }
  function tf(k, d, q, ok) { F.push({ k: k, d: d, t: 'tf', q: q, ok: ok }); }
  function so(k, d, q, items) { F.push({ k: k, d: d, t: 'sort', q: q, items: items }); }
  function es(k, d, q, v, u) { F.push({ k: k, d: d, t: 'est', q: q, v: v, u: u || '' }); }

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
  tf('allg', 2, 'In Deutschland leben mehr als 80 Millionen Menschen.', true);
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
  mc('spiele', 1, 'Wie heißt der berühmte Klempner aus den Nintendo-Spielen?', ['Mario', 'Luigi', 'Wario', 'Toad']);
  mc('spiele', 1, 'Wie viele Felder hat ein Schachbrett?', ['64', '81', '100', '49']);
  mc('spiele', 1, 'Welche Farbe hat Pac-Man?', ['Gelb', 'Rot', 'Grün', 'Blau']);
  mc('spiele', 1, 'Bei welchem Brettspiel kauft man Straßen und baut Häuser?', ['Monopoly', 'Risiko', 'Catan', 'Cluedo']);
  mc('spiele', 1, 'Wie heißt der blaue Igel von Sega?', ['Sonic', 'Knuckles', 'Tails', 'Shadow']);
  mc('spiele', 2, 'Welche Schachfigur zieht nur diagonal?', ['Läufer', 'Turm', 'Springer', 'Dame']);
  mc('spiele', 2, 'Wie viele Augen hat ein normaler Würfel insgesamt?', ['21', '18', '24', '36']);
  mc('spiele', 2, 'Welches Spiel stammt vom schwedischen Studio Mojang?', ['Minecraft', 'Fortnite', 'Roblox', 'Terraria']);
  mc('spiele', 2, 'Welches Pokémon hat die Nummer 25 im Pokédex?', ['Pikachu', 'Glumanda', 'Bisasam', 'Schiggy']);
  mc('spiele', 2, 'In welchem Land wurde „Tetris“ entwickelt?', ['Sowjetunion', 'Japan', 'USA', 'Finnland']);
  mc('spiele', 2, 'Wie viele Karten hat ein Skatblatt?', ['32', '52', '36', '40']);
  mc('spiele', 2, 'Wie heißt die Stadt in „GTA V“?', ['Los Santos', 'Liberty City', 'Vice City', 'San Fierro']);
  mc('spiele', 3, 'In welchem Jahr erschien der erste Game Boy?', ['1989', '1985', '1992', '1996']);
  mc('spiele', 3, 'Welches Studio entwickelte „The Witcher 3“?', ['CD Projekt Red', 'Bethesda', 'BioWare', 'Ubisoft']);
  mc('spiele', 3, 'Wie viele Spielsteine hat jeder Spieler beim Backgammon?', ['15', '12', '16', '10']);
  mc('spiele', 3, 'Welche Konsole brachte Sony 1994 in Japan heraus?', ['PlayStation', 'Dreamcast', 'Saturn', 'GameCube']);
  tf('spiele', 1, 'Bei UNO gibt es eine „+4“-Karte.', true);
  tf('spiele', 1, 'Die Schlossallee ist bei Monopoly die teuerste Straße.', true);
  tf('spiele', 2, 'Pac-Man wurde in Japan entwickelt.', true);
  tf('spiele', 2, 'Die Nintendo Switch kam 2017 auf den Markt.', true);
  tf('spiele', 2, 'Ein klassisches Sudoku hat 81 Kästchen.', true);
  tf('spiele', 3, 'Beim Schach steht die Dame zu Beginn auf einem Feld ihrer eigenen Farbe.', true);
  es('spiele', 2, 'Wie viele Felder hat ein Monopoly-Spielbrett?', 40, 'Felder');
  es('spiele', 2, 'Wie viele Pokémon gab es in der ersten Generation?', 151, 'Pokémon');
  es('spiele', 3, 'In welchem Jahr erschien „Super Mario Bros.“ für das NES?', 1985, '');
  es('spiele', 3, 'Wie viele Schnittpunkte hat ein großes Go-Brett (19 × 19)?', 361, 'Punkte');

  /* ---------------- TIERE ---------------- */
  mc('tiere', 1, 'Welches ist das größte Tier der Welt?', ['Blauwal', 'Afrikanischer Elefant', 'Pottwal', 'Walhai']);
  mc('tiere', 1, 'Wie viele Beine hat eine Spinne?', ['8', '6', '10', '12']);
  mc('tiere', 1, 'Welches Tier ist das Wappentier Deutschlands?', ['Adler', 'Löwe', 'Bär', 'Hirsch']);
  mc('tiere', 1, 'Was fressen Große Pandas hauptsächlich?', ['Bambus', 'Fisch', 'Beeren', 'Insekten']);
  mc('tiere', 1, 'Wie nennt man ein junges Pferd?', ['Fohlen', 'Kalb', 'Lamm', 'Ferkel']);
  mc('tiere', 1, 'Welches ist das schnellste Landtier?', ['Gepard', 'Löwe', 'Antilope', 'Windhund']);
  mc('tiere', 2, 'Wie viele Herzen hat ein Oktopus?', ['3', '1', '2', '8']);
  mc('tiere', 2, 'Welches dieser Säugetiere kann wirklich fliegen?', ['Fledermaus', 'Flughörnchen', 'Gleitbeutler', 'Flugfisch']);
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
  mc('spiele', 1, 'Wie heißt die Prinzessin, die Mario häufig retten muss?', ['Peach', 'Daisy', 'Zelda', 'Rosalina']);
  mc('spiele', 2, 'Wie heißt der Protagonist der „God of War“-Reihe?', ['Kratos', 'Atreus', 'Joel', 'Geralt']);
  mc('spiele', 3, 'Welches Studio entwickelte das Rollenspiel „Skyrim“?', ['Bethesda Game Studios', 'CD Projekt Red', 'BioWare', 'Obsidian Entertainment']);
  mc('spiele', 3, 'Wie heißt die Welt, in der „The Legend of Zelda“ überwiegend spielt?', ['Hyrule', 'Mushroom Kingdom', 'Tamriel', 'Azeroth']);
  tf('spiele', 2, '„The Last of Us Part II“ erschien vor dem ersten Teil.', false);
  tf('spiele', 3, 'Das erste „The Sims“-Spiel erschien im Jahr 2000.', true);
  es('spiele', 3, 'In welchem Jahr erschien die erste PlayStation in Europa?', 1995, '');

  /* TIERE */
  mc('tiere', 1, 'Welches Tier ist das größte heute lebende Landraubtier?', ['Eisbär', 'Löwe', 'Tiger', 'Wolf']);
  mc('tiere', 2, 'Wie nennt man die Verwandlung einer Raupe zum Schmetterling?', ['Metamorphose', 'Mutation', 'Mimikry', 'Migration']);
  mc('tiere', 2, 'Welches Säugetier legt Eier?', ['Schnabeltier', 'Koala', 'Dachs', 'Otter']);
  mc('tiere', 3, 'Wie heißt die Gruppe von Tieren, zu der Salamander gehören?', ['Schwanzlurche', 'Froschlurche', 'Schuppenkriechtiere', 'Schildkröten']);
  mc('tiere', 3, 'Welcher Vogel besitzt die größte Flügelspannweite unter heute lebenden Vögeln?', ['Wanderalbatros', 'Seeadler', 'Andenkondor', 'Schwan']);
  tf('tiere', 1, 'Katzen können ihre Krallen teilweise einziehen.', true);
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
  es('hdr', 2, 'Wie viele Mitglieder hat die Gemeinschaft des Ringes?', 9, 'Mitglieder');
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

  mc('spiele', 1, 'Wie heißt Marios Bruder?', ['Luigi', 'Wario', 'Toad', 'Yoshi']);
  mc('spiele', 1, 'Bei welchem Spiel muss man vier Steine in eine Reihe bringen?', ['Vier gewinnt', 'Mühle', 'Dame', 'Halma']);
  mc('spiele', 1, 'Wie heißt der grüne Dinosaurier aus den Mario-Spielen?', ['Yoshi', 'Bowser', 'Rex', 'Birdo']);
  mc('spiele', 1, 'Welche Firma stellt die Xbox her?', ['Microsoft', 'Sony', 'Nintendo', 'Sega']);
  mc('spiele', 1, 'Wie heißt die Heldin der „Tomb Raider“-Reihe?', ['Lara Croft', 'Samus Aran', 'Jill Valentine', 'Ellie']);
  mc('spiele', 2, 'Wie viele Steine hat jeder Spieler bei Mühle?', ['9', '7', '12', '10']);
  mc('spiele', 2, 'Wie heißt der Spielzug, bei dem König und Turm gleichzeitig ziehen?', ['Rochade', 'En passant', 'Gambit', 'Patt']);
  mc('spiele', 2, 'In welchem Jahr erschien „Pokémon Go“?', ['2016', '2014', '2018', '2012']);
  mc('spiele', 2, 'Wie heißt der Erzfeind in „The Legend of Zelda“?', ['Ganon', 'Bowser', 'Dr. Wily', 'Ridley']);
  mc('spiele', 3, 'Wer erfand „Die Siedler von Catan“?', ['Klaus Teuber', 'Reiner Knizia', 'Uwe Rosenberg', 'Alex Randolph']);
  tf('spiele', 1, 'Bei „Mensch ärgere dich nicht“ braucht man meist eine Sechs, um eine Figur ins Spiel zu bringen.', true);
  tf('spiele', 2, 'Monopoly wurde in Deutschland erfunden.', false);
  tf('spiele', 3, 'Mario war in seinem ersten Auftritt in „Donkey Kong“ Zimmermann statt Klempner.', true);
  es('spiele', 1, 'Wie viele Karten hat ein Pokerblatt ohne Joker?', 52, 'Karten');
  es('spiele', 3, 'Wie viele Steine hat ein klassisches Domino-Spiel (Doppel-Sechs)?', 28, 'Steine');
  es('spiele', 3, 'Wie viele Punkte, auf die man Steine setzen kann, hat ein Mühlebrett?', 24, 'Punkte');
  es('spiele', 3, 'In welchem Jahr erschien die Vollversion von „Minecraft“?', 2011, '');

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
  so('spiele', 2, 'Sortiere die Konsolen nach Erscheinen: die älteste zuerst', [['Game Boy', 1989], ['PlayStation', 1994], ['Wii', 2006], ['Nintendo Switch', 2017]]);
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
})();
