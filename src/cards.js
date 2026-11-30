const svg = s =>
  '<svg viewBox="0 0 300 140" role="img" aria-label="Mathematische Zeichnung">' +
  s +
  '</svg>';
const axis =
  '<path d="M150 10V130" stroke="#64748b" stroke-dasharray="6 4" stroke-width="2"/>';
const cards = [
  [
    'Wo liegt der Spiegelpunkt A′?',
    'Rechts der Achse, im gleichen Abstand.',
    svg(
      axis +
        '<circle cx="80" cy="65" r="5" fill="#2563eb"/><text x="65" y="50">A</text>'
    ),
  ],
  [
    'Wie heißt die gestrichelte Gerade?',
    'Streckensymmetrale.',
    svg(
      '<path d="M40 70H260" stroke="#2563eb" stroke-width="3"/>' +
        axis +
        '<text x="30" y="90">A</text><text x="260" y="90">B</text>'
    ),
  ],
  [
    'Welches Werkzeug zeichnet Kreisbögen?',
    'Der Zirkel.',
    svg(
      '<circle cx="150" cy="70" r="50" fill="none" stroke="#2563eb" stroke-width="2"/><circle cx="150" cy="70" r="4"/>'
    ),
  ],
  [
    'Sind diese Figuren kongruent?',
    'Ja, sie sind deckungsgleich.',
    svg(
      '<path d="M30 110L80 25L130 110Z M170 110L220 25L270 110Z" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>'
    ),
  ],
  [
    'Welche Koordinaten hat P?',
    'P (2 | 1)',
    svg(
      '<path d="M40 110H270 M70 130V10" stroke="#334155" stroke-width="2"/><path d="M110 105V115 M150 105V115 M65 70H75" stroke="#334155"/><text x="145" y="130">2</text><text x="50" y="74">1</text><circle cx="150" cy="70" r="5" fill="#2563eb"/><text x="160" y="62">P</text>'
    ),
  ],
  [
    'Wie viele Symmetrieachsen hat ein Quadrat?',
    'Vier.',
    svg(
      '<rect x="100" y="20" width="100" height="100" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>'
    ),
  ],
  [
    'Welcher Winkel liegt vor?',
    'Ein rechter Winkel (90°).',
    svg(
      '<path d="M80 20V110H240 M80 85H105V110" fill="none" stroke="#2563eb" stroke-width="3"/>'
    ),
  ],
  ['Ist 126 durch 9 teilbar?', 'Ja, die Ziffernsumme ist 9.', ''],
  ['Zerlege 60 in Primfaktoren.', '60 = 2 · 2 · 3 · 5', ''],
  ['Bestimme den ggT von 12 und 18.', '6', ''],
];
// Solution diagrams preserve the original geometry and highlight the answer.
const green = '#15803d';
const overlay = (index, markup) => cards[index][2].replace('</svg>', markup + '</svg>');
cards[0][3] = overlay(0, '<path d="M80 65H220" stroke="'+green+'" stroke-dasharray="5 4" stroke-width="2"/><path d="M150 55H160V65" fill="none" stroke="'+green+'"/><circle cx="220" cy="65" r="5" fill="'+green+'"/><text x="225" y="50" fill="'+green+'">A′</text>');
cards[1][3] = overlay(1, '<path d="M150 10V130" stroke="'+green+'" stroke-dasharray="6 4" stroke-width="3"/><path d="M150 60H160V70" fill="none" stroke="'+green+'" stroke-width="2"/><circle cx="150" cy="70" r="4" fill="'+green+'"/><text x="157" y="88" fill="'+green+'">M</text>');
cards[2][3] = svg('<circle cx="150" cy="70" r="50" fill="none" stroke="#2563eb" stroke-width="2"/><path d="M150 70L175 12L200 70" fill="none" stroke="'+green+'" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="175" cy="12" r="5" fill="'+green+'"/><circle cx="150" cy="70" r="4"/><path d="M150 70H200" stroke="'+green+'" stroke-dasharray="4 3"/><text x="208" y="40" fill="'+green+'">Zirkel</text>');
cards[3][3] = overlay(3, '<path d="M30 110L80 25L130 110Z M170 110L220 25L270 110Z" fill="none" stroke="'+green+'" stroke-width="3"/><path d="M105 45H195" stroke="'+green+'" stroke-dasharray="4 3"/><text x="150" y="37" text-anchor="middle" fill="'+green+'">≅</text>');
cards[4][3] = overlay(4, '<path d="M150 110V70H70" fill="none" stroke="'+green+'" stroke-width="2" stroke-dasharray="5 3"/><circle cx="150" cy="70" r="6" fill="'+green+'"/><text x="165" y="90" fill="'+green+'"> (2 | 1)</text>');
cards[5][3] = overlay(5, '<path d="M150 10V130 M90 70H210 M100 20L200 120 M200 20L100 120" fill="none" stroke="'+green+'" stroke-width="2" stroke-dasharray="5 3"/>');
cards[6][3] = overlay(6, '<path d="M80 85H105V110H80Z" fill="#dcfce7" stroke="'+green+'" stroke-width="2"/><text x="115" y="95" fill="'+green+'">90°</text>');
const m3 = [
  ["(5²)³ als eine Potenz", "5⁶", '', ''],
  ["Ist 438 durch 6 teilbar? Begründe.", "Ja: 438 ist gerade und die Ziffernsumme 15 ist durch 3 teilbar.", '', ''],
  ["4³ · 3³ als eine Potenz", "12³", '', ''],
  ["Welche Regel gilt beim Potenzieren einer Potenz?", "Die Basis bleibt gleich; die Hochzahlen werden multipliziert.", '', ''],
  ["Primfaktorzerlegung von 90", "2 · 3² · 5", '', svg('<g stroke="#64748b" fill="none"><path d="M150 18L75 45M150 18L225 45M225 55L185 80M225 55L265 80M265 90L240 120M265 90L290 120"/></g><g font-size="14" text-anchor="middle" fill="#1755a0"><text x="150" y="15">90</text><text x="75" y="55">2</text><text x="225" y="55">45</text><text x="185" y="90">3</text><text x="265" y="90">15</text><text x="240" y="135">3</text><text x="290" y="135">5</text></g>')],
  ["18⁴ : 6⁴ als eine Potenz", "3⁴", '', ''],
  ["(−7)²", "49", '', ''],
  ["(2 · 7)³ als Produkt zweier Potenzen", "2³ · 7³", '', ''],
  ["Welche Regel gilt beim Potenzieren eines Quotienten?", "Dividend und Divisor werden mit derselben Hochzahl potenziert; der Divisor darf nicht null sein.", '', ''],
  ["Drei Viertel dividiert durch drei Achtel", "2", '', ''],
  ["(a³)⁵ als eine Potenz", "a¹⁵", '', ''],
  ["kgV von 12 und 20", "60", '', ''],
  ["(20 : 5)² als Quotient zweier Potenzen", "20² : 5²", '', ''],
  ["Welche Regel gilt beim Potenzieren eines Produkts?", "Jeder Faktor wird mit derselben Hochzahl potenziert.", '', ''],
  ["8² · 8⁵ als eine Potenz", "8⁷", '', ''],
];
function factorTree(number, factors) {
  const rows = factors.map((factor, index) => {
    const quotient = factors.slice(0,index).reduce((n,f)=>n/f,number);
    return '<text x="135" y="'+(24+index*27)+'" text-anchor="end">'+quotient+'</text><text x="165" y="'+(24+index*27)+'" fill="#15803d">'+factor+'</text>';
  }).join('');
  return '<svg viewBox="0 0 300 150" role="img" aria-label="Primfaktorzerlegung durch fortgesetztes Dividieren"><g font-size="20" fill="#202124">'+rows+'<text x="135" y="'+(24+factors.length*27)+'" text-anchor="end">1</text></g><path d="M150 5V145" stroke="#334155" stroke-width="2"/></svg>';
}
cards[8][3] = factorTree(60,[2,2,3,5]);
m3[4][3] = factorTree(90,[2,3,3,5]);
m3[4][1] = '90 = 2 · 3 · 3 · 5';
const rectPic = '<rect x="85" y="35" width="130" height="70" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>';
const newM2 = [
 ['Sind diese Figuren kongruent?','Ja, gleiche Form und Größe.',svg('<path d="M30 30H90V100Z M270 30H210V100Z" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>'),svg('<path d="M30 30H90V100Z M270 30H210V100Z" fill="#dcfce7" stroke="#15803d" stroke-width="2"/><text x="150" y="70" text-anchor="middle">≅</text>')],
 ['Nenne alle Teiler von 18.','1, 2, 3, 6, 9, 18'],
 ['Wie viele Symmetrieachsen hat dieses Rechteck?','Zwei.',svg(rectPic),svg(rectPic+'<path d="M150 15V125 M65 70H235" stroke="#15803d" stroke-width="2" stroke-dasharray="5 4"/>')],
 ['Ist 57 eine Primzahl?','Nein, 57 = 3 · 19.'],
 ['Ist die rote Gerade eine Symmetrieachse?','Nein, sie liegt nicht in der Mitte.',svg(rectPic+'<path d="M115 15V125" stroke="#dc2626" stroke-width="2"/>'),svg(rectPic+'<path d="M115 15V125" stroke="#dc2626" stroke-dasharray="4 4"/><path d="M150 15V125" stroke="#15803d" stroke-width="2"/>')],
 ['Berechne: −7 + 12','5'],
 ['Welche Figur ist nicht kongruent zu den anderen?','C, sie ist kleiner.',svg('<g fill="#dbeafe" stroke="#2563eb" stroke-width="2"><rect x="25" y="30" width="50" height="50"/><rect x="125" y="30" width="50" height="50"/><rect x="225" y="40" width="30" height="30"/></g><g text-anchor="middle"><text x="50" y="105">A</text><text x="150" y="105">B</text><text x="240" y="105">C</text></g>'),svg('<g fill="#dbeafe" stroke="#2563eb" stroke-width="2"><rect x="25" y="30" width="50" height="50"/><rect x="125" y="30" width="50" height="50"/></g><rect x="225" y="40" width="30" height="30" fill="#dcfce7" stroke="#15803d" stroke-width="3"/><g text-anchor="middle"><text x="50" y="105">A</text><text x="150" y="105">B</text><text x="240" y="105" fill="#15803d">C</text></g>')],
 ['Ist 324 durch 9 teilbar?','Ja, die Ziffernsumme ist 9.'],
 ['In welchem Quadranten liegt P(−3 | 4)?','Im zweiten Quadranten.',svg('<path d="M70 70H230 M150 8V132" stroke="#334155"/><circle cx="120" cy="30" r="4" fill="#2563eb"/><text x="105" y="24">P</text>'),svg('<rect x="70" y="8" width="80" height="62" fill="#dcfce7"/><path d="M70 70H230 M150 8V132" stroke="#334155"/><circle cx="120" cy="30" r="4" fill="#15803d"/><text x="95" y="55">II</text>')],
 ['Bestimme das kgV von 6 und 8.','24'],
 ['Ändert sich die Größe einer Figur beim Spiegeln?','Nein, Form und Größe bleiben gleich.'],
 ['Zerlege 42 in Primfaktoren.','42 = 2 · 3 · 7','',factorTree(42,[2,3,7])]
];
cards[1]=['Wie nennt man die Gerade, an der gespiegelt wird?','Spiegelachse.',svg(axis),svg('<path d="M150 10V130" stroke="#15803d" stroke-width="2"/><text x="160" y="70">Spiegelachse</text>')];
function pointMirror(x,y,axisName,solved) {
 const X=n=>150+n*15, Y=n=>70-n*15;
 const xx=axisName==='y'?-x:x, yy=axisName==='x'?-y:y;
 let grid='';
 for(let n=-4;n<=4;n++){grid+='<path d="M'+X(n)+' 10V130 M90 '+Y(n)+'H210" stroke="#e2e8f0"/>';if(n!==0)grid+='<text x="'+X(n)+'" y="82" text-anchor="middle" font-size="8">'+n+'</text><text x="142" y="'+(Y(n)+3)+'" text-anchor="end" font-size="8">'+n+'</text>';}
 return svg(grid+'<path d="M80 70H220 M150 5V135" stroke="#334155"/><path d="'+(axisName==='x'?'M80 70H220':'M150 5V135')+'" stroke="#dc2626" stroke-width="2"/><text x="224" y="65">x</text><text x="157" y="12">y</text><circle cx="'+X(x)+'" cy="'+Y(y)+'" r="4" fill="#2563eb"/><text x="'+(X(x)+6)+'" y="'+(Y(y)-6)+'" fill="#2563eb">P</text>'+(solved?'<path d="M'+X(x)+' '+Y(y)+'L'+X(xx)+' '+Y(yy)+'" stroke="#15803d" stroke-dasharray="4 3"/><circle cx="'+X(xx)+'" cy="'+Y(yy)+'" r="4" fill="#15803d"/><text x="'+(X(xx)+6)+'" y="'+(Y(yy)-6)+'" fill="#15803d">P′</text>':''));
}
newM2.push(
 ['Welche Koordinaten hat P′, wenn P(2 | 3) an der x-Achse gespiegelt wird?','P′(2 | −3). Die y-Koordinate wechselt das Vorzeichen.',pointMirror(2,3,'x',false),pointMirror(2,3,'x',true)],
 ['Welche Koordinaten hat P′, wenn P(−3 | 2) an der y-Achse gespiegelt wird?','P′(3 | 2). Die x-Koordinate wechselt das Vorzeichen.',pointMirror(-3,2,'y',false),pointMirror(-3,2,'y',true)]
);
const m3Today=[
 ['Vereinfache: x³ · x⁵ · x⁴ : x⁶','x⁶'],
 ['Berechne: −8 + 13','5'],
 ['Vereinfache: (a²)³ · a⁴','a¹⁰'],
 ['Wie heißen die markierten Teile einer Potenz?','Blau: Basis. Grün: Hochzahl (Exponent).',svg('<text x="125" y="100" font-size="72" fill="#2563eb">5</text><text x="170" y="50" font-size="36" fill="#15803d">3</text>'),svg('<text x="125" y="100" font-size="72" fill="#2563eb">5</text><text x="170" y="50" font-size="36" fill="#15803d">3</text><path d="M110 80H65" stroke="#2563eb"/><text x="15" y="85" fill="#2563eb">Basis</text><path d="M195 40H220" stroke="#15803d"/><text x="220" y="35" fill="#15803d">Exponent</text>')],
 ['Vereinfache: y⁹ : y⁴','y⁵'],
 ['Berechne: (−6) · (−4)','24'],
 ['Schreibe als eine Potenz: 2⁴ · 5⁴','10⁴'],
 ['Welcher Bruchteil ist blau gefärbt?','¾',svg('<g stroke="#334155" stroke-width="2"><rect x="50" y="45" width="50" height="50" fill="#60a5fa"/><rect x="100" y="45" width="50" height="50" fill="#60a5fa"/><rect x="150" y="45" width="50" height="50" fill="#60a5fa"/><rect x="200" y="45" width="50" height="50" fill="none"/></g>'),svg('<g stroke="#334155" stroke-width="2"><rect x="50" y="25" width="50" height="50" fill="#60a5fa"/><rect x="100" y="25" width="50" height="50" fill="#60a5fa"/><rect x="150" y="25" width="50" height="50" fill="#60a5fa"/><rect x="200" y="25" width="50" height="50" fill="none"/></g><text x="150" y="115" text-anchor="middle" fill="#15803d">3 von 4</text>')],
 ['Schreibe als eine Potenz: 15³ : 5³','3³'],
 ['Bestimme den ggT von 12 und 16.','4'],
 ['Vereinfache: x⁶ · x² · y⁵ : (x³ · y²)','x⁵ · y³'],
 ['Berechne: 7 · 8','56']
];
m3Today.push(['Berechne: 2/7 + 3/7','5/7'],['Berechne: 3/4 − 1/2','1/4'],['Berechne: 2/3 · 3/5','2/5'],['Berechne: 2/3 : 4/5','5/6']);
function bisector(kind,solved){
 const line=kind==='slant'?'M100 125L200 15':kind==='offset'?'M180 15V125':'M150 15V125';
 return svg('<path d="M50 70H250" stroke="#2563eb" stroke-width="3"/><circle cx="50" cy="70" r="3" fill="#2563eb"/><circle cx="250" cy="70" r="3" fill="#2563eb"/><text x="45" y="88">A</text><text x="245" y="88">B</text><path d="'+line+'" stroke="#dc2626" stroke-width="2.5"/><text x="155" y="12" fill="#dc2626">s</text>'+(solved?'<circle cx="150" cy="70" r="4" fill="#15803d"/><text x="139" y="91" fill="#15803d">M</text>'+(kind!=='slant'?'<path d="M'+(kind==='offset'?180:150)+' 59h11v11" fill="none" stroke="#15803d"/>':''):''));
}
const m2Nov25=[
 ['Ist die rote Gerade eine Streckensymmetrale?','Ja. Sie halbiert AB und steht normal darauf.',bisector('correct',false),bisector('correct',true)],
 ['Berechne: 8 · 7','56'],
 ['Welche Bedingung fehlt bei dieser Geraden?','Sie steht nicht normal auf der Strecke.',bisector('slant',false),bisector('slant',true)],
 ['Eine Strecke ist 14 cm lang. Wie weit ist ihr Mittelpunkt von A entfernt?','7 cm'],
 ['Welche Koordinaten hat P′ bei Spiegelung von P(3 | 2) an der x-Achse?','P′(3 | −2)',pointMirror(3,2,'x',false),pointMirror(3,2,'x',true)],
 ['Welche Bedingung fehlt bei der roten Geraden?','Sie geht nicht durch den Mittelpunkt.',bisector('offset',false),bisector('offset',true)],
 ['Ist 126 durch 9 teilbar?','Ja. Die Ziffernsumme ist 9.'],
 ['Wie groß ist der Winkel zwischen Strecke und Streckensymmetrale?','90°',bisector('correct',false),bisector('correct',true)],
 ['P liegt auf der Streckensymmetrale. PA = 6 cm. Wie lang ist PB?','6 cm',svg('<path d="M50 110H250" stroke="#2563eb" stroke-width="2"/><path d="M150 10V135" stroke="#dc2626"/><path d="M50 110L150 30L250 110" stroke="#64748b" stroke-dasharray="4 3" fill="none"/><text x="42" y="128">A</text><text x="250" y="128">B</text><text x="158" y="28">P</text><text x="72" y="61">6 cm</text>'),svg('<path d="M50 110H250" stroke="#2563eb" stroke-width="2"/><path d="M150 10V135" stroke="#dc2626"/><path d="M50 110L150 30L250 110" stroke="#15803d" stroke-dasharray="4 3" fill="none"/><text x="42" y="128">A</text><text x="250" y="128">B</text><text x="158" y="28">P</text><text x="72" y="61" fill="#15803d">6 cm</text><text x="198" y="61" fill="#15803d">6 cm</text>')],
 ['Bestimme das kgV von 4 und 6.','12'],
 ['Wie heißt die Symmetrieachse einer Strecke?','Streckensymmetrale',bisector('correct',false),bisector('correct',true)],
 ['Zerlege 84 in Primfaktoren.','84 = 2 · 2 · 3 · 7',null,factorTree(84,[2,2,3,7])]
];
const m2Mixed25=[
 ['Welche zwei Eigenschaften hat eine Streckensymmetrale?','Sie halbiert die Strecke und steht normal darauf.',bisector('correct',false),bisector('correct',true)],
 ['Berechne: 3,5 + 2,8','6,3'],
 ['AB ist 18 cm lang. Wie lang ist AM, wenn M der Mittelpunkt ist?','9 cm',svg("<path d=\"M40 65H260\" stroke=\"#2563eb\" stroke-width=\"3\"/><path d=\"M40 59V71 M150 59V71 M260 59V71\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"40\" y=\"85\" text-anchor=\"middle\">A</text><text x=\"150\" y=\"85\" text-anchor=\"middle\">M</text><text x=\"260\" y=\"85\" text-anchor=\"middle\">B</text><path d=\"M40 35V25H260V35\" stroke=\"#334155\" fill=\"none\"/><text x=\"150\" y=\"19\" text-anchor=\"middle\">18 cm</text><path d=\"M40 96V106H150V96\" stroke=\"#334155\" fill=\"none\"/><text x=\"95\" y=\"124\" text-anchor=\"middle\" fill=\"#334155\">?</text>"),svg("<path d=\"M40 65H260\" stroke=\"#2563eb\" stroke-width=\"3\"/><path d=\"M40 59V71 M150 59V71 M260 59V71\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"40\" y=\"85\" text-anchor=\"middle\">A</text><text x=\"150\" y=\"85\" text-anchor=\"middle\">M</text><text x=\"260\" y=\"85\" text-anchor=\"middle\">B</text><path d=\"M40 35V25H260V35\" stroke=\"#334155\" fill=\"none\"/><text x=\"150\" y=\"19\" text-anchor=\"middle\">18 cm</text><path d=\"M40 96V106H150V96\" stroke=\"#15803d\" fill=\"none\"/><text x=\"95\" y=\"124\" text-anchor=\"middle\" fill=\"#15803d\">9 cm</text>")],
 ['Bestimme den ggT von 18 und 24.','6'],
 ['Ist diese Gerade die Streckensymmetrale von AB?','Nein. Sie ist normal zu AB, halbiert AB aber nicht.',bisector('offset',false),bisector('offset',true)],
 ['Kürze vollständig: 6/8','3/4'],
 ['P liegt auf der Streckensymmetrale. PB = 8 cm. Wie lang ist PA?','8 cm',svg("<path d=\"M50 110H250\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M150 8V135\" stroke=\"#dc2626\" stroke-width=\"2\"/><path d=\"M50 110L150 30L250 110\" stroke=\"#64748b\" stroke-dasharray=\"4 3\" fill=\"none\"/><text x=\"42\" y=\"128\">A</text><text x=\"250\" y=\"128\">B</text><text x=\"158\" y=\"25\">P</text><text x=\"203\" y=\"62\">8 cm</text><text x=\"65\" y=\"62\" fill=\"#334155\">?</text>"),svg("<path d=\"M50 110H250\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M150 8V135\" stroke=\"#dc2626\" stroke-width=\"2\"/><path d=\"M50 110L150 30L250 110\" stroke=\"#15803d\" stroke-dasharray=\"4 3\" fill=\"none\"/><text x=\"42\" y=\"128\">A</text><text x=\"250\" y=\"128\">B</text><text x=\"158\" y=\"25\">P</text><text x=\"203\" y=\"62\">8 cm</text><text x=\"65\" y=\"62\" fill=\"#15803d\">8 cm</text>")],
 ['Welche Koordinaten hat P′ bei Spiegelung von P(2 | −3) an der y-Achse?','P′(−2 | −3)',pointMirror(2,-3,'y',false),pointMirror(2,-3,'y',true)],
 ['Wie nennt man den Schnittpunkt der Strecke mit ihrer Streckensymmetrale?','Mittelpunkt M',bisector('correct',false),bisector('correct',true)],
 ['Wie heißen diese beiden Geraden zueinander?','Parallel',svg('<path d="M45 105L220 25 M80 130L255 50" stroke="#2563eb" stroke-width="3"/><text x="225" y="25">g</text><text x="260" y="50">h</text>'),svg('<path d="M45 105L220 25 M80 130L255 50" stroke="#15803d" stroke-width="3"/><text x="225" y="25">g</text><text x="260" y="50">h</text>')],
 ['Zerlege 66 in Primfaktoren.','66 = 2 · 3 · 11',null,factorTree(66,[2,3,11])],
 ['Die rote Gerade halbiert AB. Warum ist sie trotzdem keine Streckensymmetrale?','Sie bildet keinen rechten Winkel mit AB.',bisector('slant',false),bisector('slant',true)]
];
const m3Nov25=[
['Berechne: 4 + 2³ · 3','28'],
['Berechne: (−4)²','16'],
['Berechne: −4²','−16'],
['Welche Rechnung hat Vorrang?','Die Potenz 3².',svg('<text x="150" y="80" text-anchor="middle" font-size="36">5 + 3² · 2</text>'),svg('<text x="150" y="80" text-anchor="middle" font-size="36">5 + <tspan fill="#15803d">3²</tspan> · 2</text>')],
['Berechne: 2 · (−2)³','−16'],
['Berechne: 18 : 3 · 2','12'],
['Vereinfache: a⁴ · a³','a⁷'],
['Vereinfache: (b³)²','b⁶'],
['Berechne: −12 + 7','−5'],
['Berechne: 2/5 + 1/5','3/5'],
['Berechne: 4,2 · 0,5','2,1'],
['Wie heißt der markierte Kreisteil?','Radius',svg('<circle cx="150" cy="70" r="52" fill="none" stroke="#334155" stroke-width="2"/><circle cx="150" cy="70" r="3"/><path d="M150 70H202" stroke="#2563eb" stroke-width="3"/>'),svg('<circle cx="150" cy="70" r="52" fill="none" stroke="#334155" stroke-width="2"/><circle cx="150" cy="70" r="3"/><path d="M150 70H202" stroke="#15803d" stroke-width="3"/><text x="176" y="62" fill="#15803d">r</text>')]
];
function m1NumberLine(ok){return svg('<path d="M25 70H280l-8 -5m8 5l-8 5" stroke="#334155" stroke-width="2" fill="none"/>'+[0,1,2,3,4,5].map((n)=>'<path d="M'+(35+n*44)+' 64v12" stroke="#334155"/><text x="'+(35+n*44)+'" y="94" text-anchor="middle">'+(n===3?(ok?'30':'?'):n*10)+'</text>').join('')+'<circle cx="167" cy="70" r="5" fill="'+(ok?'#15803d':'#2563eb')+'"/>');}
const m1Nov25=[
['Welche Zahl ist am Zahlenstrahl markiert?','30',m1NumberLine(false),m1NumberLine(true)],
['Welche Zahl ist größer: 407 oder 470?','470'],
['Welchen Stellenwert hat die Ziffer 6 in 3 642?','Hunderter',svg('<text x="150" y="80" text-anchor="middle" font-size="36">3 <tspan fill="#2563eb">6</tspan>42</text>'),svg('<text x="150" y="80" text-anchor="middle" font-size="36">3 <tspan fill="#15803d">6</tspan>42</text>')],
['Runde 367 auf Zehner.','370'],
['Welche natürliche Zahl entspricht der römischen Zahl XIV?','14'],
['Berechne: 48 + 27','75'],
['Berechne: 90 − 36','54'],
['Welche Zahl fehlt? 35 + ? = 60','25'],
['Berechne: 7 · 9','63'],
['Berechne: 72 : 8','9'],
['Berechne: 5 + 3 · 4','17'],
['Berechne: (12 + 8) · 3','60']
];
const decks = {
 M1:[{date:'25.11.2026',title:'Natürliche Zahlen und Grundrechenarten',cards:m1Nov25}],
 M2: [{date:'24.11.2026',title:'Geometrie und Zahlen',cards},{date:'24.11.2026',title:'Geometrie und gemischte Wiederholung',cards:newM2},{date:'25.11.2026',title:'Streckensymmetrale und Grundlagen M1',cards:m2Mixed25}],
 M3: [{date:'24.11.2026',title:'Produkte, Quotienten und Potenzen potenzieren · Gemischte Wiederholung',cards:m3},{date:'24.11.2026',title:'Potenzregeln anwenden · Gemischte Wiederholung',cards:m3Today},{date:'25.11.2026',title:'Erweiterte Vorrangregeln · Gemischte Wiederholung',cards:m3Nov25}]
};
decks.M3.push({"date":"29.11.2026","title":"Zehnerpotenzen · Gemischte Wiederholung","cards":[["Berechne: 10⁴","10 000",""],["Berechne: 3,7 · 10³","3 700",""],["Eine Million als Zehnerpotenz","10⁶",""],["Vereinfache: x⁴ · x²","x⁶",""],["Eine Milliarde als Zehnerpotenz","10⁹",""],["Berechne: 3/7 + 2/7","5/7",""],["50 000 mit Vorzahl und Zehnerpotenz","5 · 10⁴",""],["Berechne: 6 + 2³ · 4","38",""],["Berechne: 2,4 · 10⁵","240 000",""],["Berechne: 7,5 − 2,8","4,7",""],["Berechne: (−5)²","25",""],["Welcher Winkel ist dargestellt?","Rechter Winkel","<svg viewBox=\"0 0 300 140\"><path d=\"M80 20V110H240 M80 85H105V110\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3\"/></svg>"]]});
decks.M2.push({"date":"29.11.2026","title":"Streckensymmetrale · Achsenspiegelung · Gemischte Wiederholung","cards":[["P liegt 3 cm links von der Spiegelachse. Wo liegt P′?","3 cm rechts der Achse, auf gleicher Höhe.","<svg viewBox=\"0 0 300 140\"><path d=\"M150 8V132\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"158\" y=\"18\">s</text><circle cx=\"90\" cy=\"65\" r=\"3.5\" fill=\"#111827\"/><text x=\"97\" y=\"58\">P</text><text x=\"105\" y=\"85\">3 cm</text></svg>","<svg viewBox=\"0 0 300 140\"><path d=\"M150 8V132\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"158\" y=\"18\">s</text><circle cx=\"90\" cy=\"65\" r=\"3.5\" fill=\"#111827\"/><text x=\"97\" y=\"58\">P</text><circle cx=\"210\" cy=\"65\" r=\"3.5\" fill=\"#111827\"/><text x=\"217\" y=\"58\">P′</text><path d=\"M90 65H210\" stroke=\"#64748b\" stroke-dasharray=\"4 3\"/><text x=\"105\" y=\"85\">3 cm</text><text x=\"170\" y=\"85\">3 cm</text></svg>"],["Was muss bei beiden Kreisbögen gleich bleiben?","Die Zirkelöffnung."],["Welche Punkte musst du verbinden?","Die beiden Schnittpunkte der Kreisbögen.","<svg viewBox=\"0 0 300 140\"><path d=\"M70 70H230\" stroke=\"#2563eb\" stroke-width=\"3\"/><text x=\"65\" y=\"90\">A</text><text x=\"230\" y=\"90\">B</text><circle cx=\"70\" cy=\"70\" r=\"100\" fill=\"none\" stroke=\"#94a3b8\" stroke-dasharray=\"4 3\"/><circle cx=\"230\" cy=\"70\" r=\"100\" fill=\"none\" stroke=\"#94a3b8\" stroke-dasharray=\"4 3\"/><circle cx=\"70\" cy=\"70\" r=\"3.5\" fill=\"#111827\"/><circle cx=\"230\" cy=\"70\" r=\"3.5\" fill=\"#111827\"/></svg>","<svg viewBox=\"0 0 300 140\"><path d=\"M70 70H230\" stroke=\"#2563eb\" stroke-width=\"3\"/><text x=\"65\" y=\"90\">A</text><text x=\"230\" y=\"90\">B</text><circle cx=\"70\" cy=\"70\" r=\"100\" fill=\"none\" stroke=\"#94a3b8\" stroke-dasharray=\"4 3\"/><circle cx=\"230\" cy=\"70\" r=\"100\" fill=\"none\" stroke=\"#94a3b8\" stroke-dasharray=\"4 3\"/><path d=\"M150 5V135\" stroke=\"#15803d\" stroke-width=\"3\"/><circle cx=\"150\" cy=\"10\" r=\"4\" fill=\"#15803d\"/><circle cx=\"150\" cy=\"130\" r=\"4\" fill=\"#15803d\"/><circle cx=\"70\" cy=\"70\" r=\"3.5\" fill=\"#111827\"/><circle cx=\"230\" cy=\"70\" r=\"3.5\" fill=\"#111827\"/></svg>"],["Berechne: 7,4 − 2,9","4,5"],["Welcher Punkt ist der richtige Spiegelpunkt von A: B, C oder D?","C. Er liegt gleich weit von der Achse entfernt und auf gleicher Höhe.","<svg viewBox=\"0 0 300 140\"><path d=\"M150 8V132\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"158\" y=\"18\">s</text><circle cx=\"90\" cy=\"65\" r=\"3.5\" fill=\"#111827\"/><text x=\"97\" y=\"58\">A</text><circle cx=\"210\" cy=\"35\" r=\"3.5\" fill=\"#111827\"/><text x=\"217\" y=\"28\">B</text><circle cx=\"210\" cy=\"65\" r=\"3.5\" fill=\"#111827\"/><text x=\"217\" y=\"58\">C</text><circle cx=\"240\" cy=\"100\" r=\"3.5\" fill=\"#111827\"/><text x=\"247\" y=\"93\">D</text></svg>","<svg viewBox=\"0 0 300 140\"><path d=\"M150 8V132\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"158\" y=\"18\">s</text><circle cx=\"90\" cy=\"65\" r=\"3.5\" fill=\"#111827\"/><text x=\"97\" y=\"58\">A</text><circle cx=\"210\" cy=\"35\" r=\"3.5\" fill=\"#111827\"/><text x=\"217\" y=\"28\">B</text><circle cx=\"210\" cy=\"65\" r=\"3.5\" fill=\"#111827\"/><text x=\"217\" y=\"58\">C</text><circle cx=\"240\" cy=\"100\" r=\"3.5\" fill=\"#111827\"/><text x=\"247\" y=\"93\">D</text><path d=\"M90 65H210\" stroke=\"#15803d\" stroke-dasharray=\"4 3\"/><circle cx=\"210\" cy=\"65\" r=\"8\" fill=\"none\" stroke=\"#15803d\"/></svg>"],["Warum reicht bei AB = 6 cm eine Zirkelöffnung von genau 3 cm nicht?","Die Kreisbögen haben nur einen gemeinsamen Punkt.","<svg viewBox=\"0 0 300 140\" role=\"img\"><path d=\"M60 80H240\" stroke=\"#2563eb\" stroke-width=\"3\"/><circle cx=\"60\" cy=\"80\" r=\"3\"/><circle cx=\"240\" cy=\"80\" r=\"3\"/><text x=\"48\" y=\"98\">A</text><text x=\"240\" y=\"98\">B</text><path d=\"M60 112V120H240V112\" fill=\"none\" stroke=\"#64748b\"/><text x=\"150\" y=\"135\" text-anchor=\"middle\">6 cm</text></svg>","<svg viewBox=\"0 0 300 140\" role=\"img\"><path d=\"M60 80H240\" stroke=\"#2563eb\" stroke-width=\"3\"/><circle cx=\"60\" cy=\"80\" r=\"3\"/><circle cx=\"240\" cy=\"80\" r=\"3\"/><text x=\"48\" y=\"98\">A</text><text x=\"240\" y=\"98\">B</text><path d=\"M60 112V120H240V112\" fill=\"none\" stroke=\"#64748b\"/><text x=\"150\" y=\"135\" text-anchor=\"middle\">6 cm</text><circle cx=\"60\" cy=\"80\" r=\"90\" fill=\"none\" stroke=\"#94a3b8\"/><circle cx=\"240\" cy=\"80\" r=\"90\" fill=\"none\" stroke=\"#94a3b8\"/><circle cx=\"150\" cy=\"80\" r=\"5\" fill=\"#15803d\"/></svg>"],["Bestimme das kgV von 12 und 18.","36"],["Welchen Winkel bildet die Streckensymmetrale mit AB?","90°","<svg viewBox=\"0 0 300 140\"><path d=\"M70 70H230\" stroke=\"#2563eb\" stroke-width=\"3\"/><text x=\"65\" y=\"90\">A</text><text x=\"230\" y=\"90\">B</text><path d=\"M150 10V130\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"158\" y=\"17\" fill=\"#334155\">s<tspan baseline-shift=\"sub\" font-size=\"10\">AB</tspan></text><circle cx=\"70\" cy=\"70\" r=\"3.5\" fill=\"#111827\"/><circle cx=\"230\" cy=\"70\" r=\"3.5\" fill=\"#111827\"/></svg>","<svg viewBox=\"0 0 300 140\"><path d=\"M70 70H230\" stroke=\"#2563eb\" stroke-width=\"3\"/><text x=\"65\" y=\"90\">A</text><text x=\"230\" y=\"90\">B</text><path d=\"M150 10V130 M150 55H165V70\" stroke=\"#15803d\" fill=\"none\" stroke-width=\"2\"/><text x=\"170\" y=\"50\">90°</text><text x=\"158\" y=\"17\" fill=\"#334155\">s<tspan baseline-shift=\"sub\" font-size=\"10\">AB</tspan></text><circle cx=\"70\" cy=\"70\" r=\"3.5\" fill=\"#111827\"/><circle cx=\"230\" cy=\"70\" r=\"3.5\" fill=\"#111827\"/></svg>"],["Das Dreieck wurde gespiegelt. Welcher Bildpunkt ist falsch?","C′. Er muss auf gleicher Höhe wie C liegen, gleich weit von der Achse entfernt.","<svg viewBox=\"0 0 300 140\"><path d=\"M150 8V132\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"158\" y=\"18\">s</text><polygon points=\"55,100 110,100 90,35\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><circle cx=\"55\" cy=\"100\" r=\"3.5\" fill=\"#111827\"/><text x=\"62\" y=\"93\">A</text><circle cx=\"110\" cy=\"100\" r=\"3.5\" fill=\"#111827\"/><text x=\"117\" y=\"93\">B</text><circle cx=\"90\" cy=\"35\" r=\"3.5\" fill=\"#111827\"/><text x=\"97\" y=\"28\">C</text><polygon points=\"245,100 190,100 210,55\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><circle cx=\"245\" cy=\"100\" r=\"3.5\" fill=\"#111827\"/><text x=\"252\" y=\"93\">A′</text><circle cx=\"190\" cy=\"100\" r=\"3.5\" fill=\"#111827\"/><text x=\"197\" y=\"93\">B′</text><circle cx=\"210\" cy=\"55\" r=\"3.5\" fill=\"#111827\"/><text x=\"217\" y=\"48\">C′</text></svg>","<svg viewBox=\"0 0 300 140\"><path d=\"M150 8V132\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"158\" y=\"18\">s</text><polygon points=\"55,100 110,100 90,35\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><circle cx=\"55\" cy=\"100\" r=\"3.5\" fill=\"#111827\"/><text x=\"62\" y=\"93\">A</text><circle cx=\"110\" cy=\"100\" r=\"3.5\" fill=\"#111827\"/><text x=\"117\" y=\"93\">B</text><circle cx=\"90\" cy=\"35\" r=\"3.5\" fill=\"#111827\"/><text x=\"97\" y=\"28\">C</text><polygon points=\"245,100 190,100 210,35\" fill=\"none\" stroke=\"#15803d\" stroke-width=\"2\"/><circle cx=\"245\" cy=\"100\" r=\"3.5\" fill=\"#111827\"/><text x=\"252\" y=\"93\">A′</text><circle cx=\"190\" cy=\"100\" r=\"3.5\" fill=\"#111827\"/><text x=\"197\" y=\"93\">B′</text><circle cx=\"210\" cy=\"35\" r=\"3.5\" fill=\"#111827\"/><text x=\"217\" y=\"28\">C′</text><path d=\"M90 35H210\" stroke=\"#64748b\" stroke-dasharray=\"4 3\"/></svg>"],["Berechne: 4 + 3 · 5","19"],["P liegt auf der Streckensymmetrale. PA = 6 cm. Wie lang ist PB?","6 cm","<svg viewBox=\"0 0 300 140\" role=\"img\"><path d=\"M60 110H240\" stroke=\"#2563eb\" stroke-width=\"3\"/><path d=\"M150 5V135\" stroke=\"#dc2626\" stroke-width=\"2\"/><path d=\"M60 110L150 35L240 110\" fill=\"none\" stroke=\"#64748b\" stroke-dasharray=\"4 3\"/><circle cx=\"150\" cy=\"35\" r=\"4\"/><text x=\"42\" y=\"128\">A</text><text x=\"240\" y=\"128\">B</text><text x=\"158\" y=\"34\">P</text><text x=\"158\" y=\"17\" fill=\"#334155\">s<tspan baseline-shift=\"sub\" font-size=\"10\">AB</tspan></text><text x=\"75\" y=\"65\">6 cm</text><text x=\"215\" y=\"65\">?</text><circle cx=\"60\" cy=\"110\" r=\"3.5\" fill=\"#111827\"/><circle cx=\"240\" cy=\"110\" r=\"3.5\" fill=\"#111827\"/></svg>","<svg viewBox=\"0 0 300 140\" role=\"img\"><path d=\"M60 110H240\" stroke=\"#2563eb\" stroke-width=\"3\"/><path d=\"M150 5V135\" stroke=\"#dc2626\" stroke-width=\"2\"/><path d=\"M60 110L150 35L240 110\" fill=\"none\" stroke=\"#64748b\" stroke-dasharray=\"4 3\"/><circle cx=\"150\" cy=\"35\" r=\"4\"/><text x=\"42\" y=\"128\">A</text><text x=\"240\" y=\"128\">B</text><text x=\"158\" y=\"34\">P</text><text x=\"158\" y=\"17\" fill=\"#334155\">s<tspan baseline-shift=\"sub\" font-size=\"10\">AB</tspan></text><text x=\"75\" y=\"65\">6 cm</text><text x=\"215\" y=\"65\" fill=\"#15803d\">6 cm</text><circle cx=\"60\" cy=\"110\" r=\"3.5\" fill=\"#111827\"/><circle cx=\"240\" cy=\"110\" r=\"3.5\" fill=\"#111827\"/></svg>"],["Ist 135 durch 5 und 9 teilbar?","Ja, durch beide. Endziffer 5, Ziffernsumme 9."]]});
decks.M2.push({"date":"30.11.2026","title":"Umkreismittelpunkt · Winkel · Gemischte Wiederholung","cards":[["Wie heißt der Schnittpunkt der drei Streckensymmetralen?","Umkreismittelpunkt U","<svg viewBox=\"0 0 300 190\" role=\"img\"><path d=\"M75 120L225 120L150 30Z\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><g fill=\"#111827\"><circle cx=\"75\" cy=\"120\" r=\"3\"/><circle cx=\"225\" cy=\"120\" r=\"3\"/><circle cx=\"150\" cy=\"30\" r=\"3\"/><text x=\"60\" y=\"135\">A</text><text x=\"230\" y=\"135\">B</text><text x=\"150\" y=\"23\">C</text></g><path d=\"M150 20V185 M52.5 25L232.5 175 M247.5 25L67.5 175\" stroke=\"#dc2626\" stroke-dasharray=\"5 3\" fill=\"none\"/><circle cx=\"150\" cy=\"106.25\" r=\"4\" fill=\"#111827\"/></svg>","<svg viewBox=\"0 0 300 190\" role=\"img\"><path d=\"M75 120L225 120L150 30Z\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><g fill=\"#111827\"><circle cx=\"75\" cy=\"120\" r=\"3\"/><circle cx=\"225\" cy=\"120\" r=\"3\"/><circle cx=\"150\" cy=\"30\" r=\"3\"/><text x=\"60\" y=\"135\">A</text><text x=\"230\" y=\"135\">B</text><text x=\"150\" y=\"23\">C</text></g><path d=\"M150 20V185 M52.5 25L232.5 175 M247.5 25L67.5 175\" stroke=\"#dc2626\" stroke-dasharray=\"5 3\" fill=\"none\"/><circle cx=\"150\" cy=\"106.25\" r=\"76.25\" stroke=\"#15803d\" fill=\"none\" stroke-width=\"2\"/><circle cx=\"150\" cy=\"106.25\" r=\"4\" fill=\"#15803d\"/><text x=\"158\" y=\"101\" fill=\"#15803d\">U</text></svg>"],["Berechne: 2/7 + 3/7","5/7"],["Welche Winkelart ist dargestellt?","Spitzer Winkel","<svg viewBox=\"0 0 300 140\" role=\"img\"><path d=\"M235 95H150L215.11377766511313 40.363053176644165\" stroke=\"#334155\" stroke-width=\"2.5\" fill=\"none\"/><path d=\"M180 95 A30 30 0 0 0 172.98133329356935 75.71637170940383\" stroke=\"#2563eb\" stroke-width=\"2\" fill=\"none\"/><circle cx=\"150\" cy=\"95\" r=\"3\" fill=\"#111827\"/></svg>","<svg viewBox=\"0 0 300 140\" role=\"img\"><path d=\"M235 95H150L215.11377766511313 40.363053176644165\" stroke=\"#334155\" stroke-width=\"2.5\" fill=\"none\"/><path d=\"M180 95 A30 30 0 0 0 172.98133329356935 75.71637170940383\" stroke=\"#15803d\" stroke-width=\"2\" fill=\"none\"/><circle cx=\"150\" cy=\"95\" r=\"3\" fill=\"#111827\"/><text x=\"190\" y=\"115\" fill=\"#15803d\">40°</text></svg>"],["U ist der Umkreismittelpunkt. UA = 4 cm. Wie lang ist UC?","4 cm"],["Berechne: 5/8 − 2/8","3/8"],["Welche Winkelart ist dargestellt?","Stumpfer Winkel","<svg viewBox=\"0 0 300 140\" role=\"img\"><path d=\"M235 95H150L95.36305317664414 29.886222334886867\" stroke=\"#334155\" stroke-width=\"2.5\" fill=\"none\"/><path d=\"M180 95 A30 30 0 0 0 130.71637170940383 72.01866670643066\" stroke=\"#2563eb\" stroke-width=\"2\" fill=\"none\"/><circle cx=\"150\" cy=\"95\" r=\"3\" fill=\"#111827\"/></svg>","<svg viewBox=\"0 0 300 140\" role=\"img\"><path d=\"M235 95H150L95.36305317664414 29.886222334886867\" stroke=\"#334155\" stroke-width=\"2.5\" fill=\"none\"/><path d=\"M180 95 A30 30 0 0 0 130.71637170940383 72.01866670643066\" stroke=\"#15803d\" stroke-width=\"2\" fill=\"none\"/><circle cx=\"150\" cy=\"95\" r=\"3\" fill=\"#111827\"/><text x=\"190\" y=\"115\" fill=\"#15803d\">130°</text></svg>"],["Bestimme den ggT von 8 und 12.","4"],["Wie groß ist ein gestreckter Winkel?","180°","<svg viewBox=\"0 0 300 140\" role=\"img\"><path d=\"M235 95H150L65 94.99999999999999\" stroke=\"#334155\" stroke-width=\"2.5\" fill=\"none\"/><path d=\"M180 95 A30 30 0 0 0 120 95\" stroke=\"#2563eb\" stroke-width=\"2\" fill=\"none\"/><circle cx=\"150\" cy=\"95\" r=\"3\" fill=\"#111827\"/></svg>","<svg viewBox=\"0 0 300 140\" role=\"img\"><path d=\"M235 95H150L65 94.99999999999999\" stroke=\"#334155\" stroke-width=\"2.5\" fill=\"none\"/><path d=\"M180 95 A30 30 0 0 0 120 95\" stroke=\"#15803d\" stroke-width=\"2\" fill=\"none\"/><circle cx=\"150\" cy=\"95\" r=\"3\" fill=\"#111827\"/><text x=\"190\" y=\"115\" fill=\"#15803d\">180°</text></svg>"],["Wie viele Streckensymmetralen eines Dreiecks muss man mindestens konstruieren, um U zu finden?","Zwei."],["Kürze vollständig: 2/4","1/2"],["Wie nennt man einen Winkel zwischen 180° und 360°?","Erhabener Winkel"],["Ist 72 durch 9 teilbar?","Ja. Die Ziffernsumme ist 9."]]});
const cardKey=c=>JSON.stringify(c.slice(0,2).map(x=>x.trim()));
for(const g of Object.keys(decks)){const seen=new Set();for(const d of decks[g])d.cards=d.cards.filter(c=>{const k=cardKey(c);if(seen.has(k))return false;seen.add(k);return true;});}
let hidden=new Set();try{hidden=new Set(JSON.parse(localStorage.getItem('mathe-hidden-v2')||'[]'));}catch{}
const visible=d=>d.cards.filter(c=>!hidden.has(grade+cardKey(c)));
let manage=false;
let grade='M2', selected='0', order=[...cards], i=0, known=0, missed=0, flipped=false;
const app=document.querySelector('#app');
const escapeText=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function shuffle(list){for(let j=list.length-1;j>0;j--){const k=Math.floor(Math.random()*(j+1));[list[j],list[k]]=[list[k],list[j]];}return list;}
function currentCards(){if(selected==='mix'){const unique=new Map();for(const d of decks[grade])for(const c of visible(d))unique.set(JSON.stringify(c.slice(0,2)),c);return shuffle([...unique.values()]).slice(0,15);}return [...(decks[grade][Number(selected)]?visible(decks[grade][Number(selected)]):[])];}
let ratings = [];
function reset(){i=known=missed=0;flipped=false;ratings=[];}
function mathCardText(value){
 const frac=(n,d)=>'<span style="display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.25;margin:.12em .2em"><span style="border-bottom:2px solid currentColor;padding:0 .22em .12em">'+escapeText(n)+'</span><span style="padding:.12em .22em 0">'+escapeText(d)+'</span></span>';
 const fractionExpression=v=>escapeText(v).replace(/(\d+)\/(\d+)/g,(_,n,d)=>frac(n,d));
 if(/^\d+\/\d+$/.test(value))return fractionExpression(value);
 if(value==='¾')return frac('3','4');
 const match=value.match(/^(Vereinfache|Berechne|Schreibe als eine Potenz|Kürze vollständig): (.+)$/);
 if(match){let expr=match[2], parts=expr.split(' : ');let body=/\d+\/\d+/.test(expr)?fractionExpression(expr):parts.length===2&&!/ · /.test(parts[1])?frac(parts[0],parts[1].replace(/^\((.*)\)$/,'$1')):escapeText(expr);return '<span style="display:block;font-size:.78em;margin-bottom:.65em">'+match[1]+':</span><span style="display:block;font-size:1.15em">'+body+'</span>';}
 return escapeText(value).replace(/\b(AB|AM|MB|PA|PB|CD)\b/g,'<span style="text-decoration:overline;white-space:nowrap">$1</span>');
}
function render(){
 app.innerHTML='<header><small>MATHEMATIK · MITTELSCHULE</small><h1>Mathe-Karteikarten</h1><nav>'+['M1','M2','M3'].map(g=>'<button data-grade="'+g+'" class="'+(grade===g?'active':'')+'">'+g+'</button>').join('')+'</nav></header>';
 if(!decks[grade].length){app.innerHTML+='<section class="panel"><h2>'+grade+'</h2><p>Noch keine Kartensätze vorhanden.</p></section>';return;}
 if(manage){app.innerHTML+='<section class="panel"><h2>Karten lokal verwalten – '+grade+'</h2><p>Änderungen gelten nur in diesem Browser, nicht für die öffentliche Bibliothek.</p><button id="manage">Zurück zum Lernen</button> <button id="restore">Alle lokal ausgeblendeten Karten wiederherstellen</button>'+decks[grade].map((d,j)=>'<h3>'+d.date+' – '+escapeText(d.title)+'</h3>'+d.cards.map((c,k)=>'<p>'+escapeText(c[0])+'<br><button data-hide="'+j+':'+k+'">'+(hidden.has(grade+cardKey(c))?'Wiederherstellen':'Lokal ausblenden')+'</button></p>').join('')).join('')+'</section>';return;}
 const d=decks[grade][Number(selected)], done=i>=order.length, p=known+missed?known/(known+missed)*100:0, note=p>=90?1:p>=80?2:p>=65?3:p>=50?4:5;
 app.innerHTML+='<section class="panel"><label for="deck"><strong>Kartensatz auswählen</strong></label><select id="deck" style="display:block;width:100%;padding:12px;margin:10px 0 18px;border:1px solid #94a3b8;border-radius:10px;font-size:16px;background:white;color:#172033">'+decks[grade].map((d,j)=>'<option value="'+j+'" '+(selected===String(j)?'selected':'')+'>'+d.date+' – '+escapeText(d.title)+' ('+visible(d).length+')</option>').join('')+'<option value="mix" '+(selected==='mix'?'selected':'')+'>15 zufällige Karten aus allen Sätzen</option></select><div class="toolbar"><button id="shuffle">Mischen</button><button id="reset">Neustart</button></div>'+
 (!order.length ? '<p>Keine sichtbaren Karten in diesem Satz.</p>' : done ?
 '<div class="result"><h2>Runde abgeschlossen!</h2><small>DEINE ÜBUNGSNOTE</small><strong class="grade-result">'+(known+missed?note:'–')+'</strong><p>'+(known+missed?['','Sehr gut','Gut','Befriedigend','Genügend','Nicht genügend'][note]:'Keine Karten bewertet')+'</p><p>'+known+' gewusst · '+missed+' noch üben · '+(order.length-known-missed)+' übersprungen</p><p>'+(known+missed?p.toLocaleString('de-AT',{maximumFractionDigits:1})+' % der bewerteten Karten':'')+'</p><small>Selbsteinschätzung – keine offizielle Schulnote</small><button id="prev">← Zurück</button></div>' :
 '<button id="flip" class="flash"><small class="position">'+(i+1)+' von '+order.length+'</small><div class="question">'+(flipped?(order[i][3]||''):'')+'<strong class="'+(!flipped&&order[i][2]?'visual-prompt':flipped && /Primfaktor/i.test(order[i][0])?'factor-product':'')+'">'+mathCardText(order[i][flipped?1:0])+'</strong>'+(!flipped?(order[i][2]||''):'')+'</div><span>'+(flipped?'Frage ansehen':'Antwort ansehen')+'</span></button><div class="controls"><button id="prev" aria-label="Zurück" '+(i===0?'disabled':'')+'>←</button><button id="no" aria-label="Noch üben" class="'+(ratings[i]===false?'marked':'')+'">× <small>'+missed+'</small></button><button id="yes" aria-label="Gewusst" class="'+(ratings[i]===true?'marked':'')+'">'+known+' ✓</button><button id="next" aria-label="Weiter">→</button></div>')+'</section><footer style="text-align:center;padding:16px"><button id="manage">Karten lokal verwalten</button></footer>';
}
app.addEventListener('change',e=>{if(e.target.id==='deck'){selected=e.target.value;order=currentCards();reset();render();}});
app.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='manage'){manage=!manage;render();return;}if(b.id==='restore'||b.dataset.hide){if(b.id==='restore')hidden.clear();else{const [j,k]=b.dataset.hide.split(':').map(Number);const key=grade+cardKey(decks[grade][j].cards[k]);if(hidden.has(key))hidden.delete(key);else if(confirm('Diese Karte auf diesem Gerät ausblenden?'))hidden.add(key);}try{localStorage.setItem('mathe-hidden-v2',JSON.stringify([...hidden]));}catch{}order=currentCards();reset();render();return;}if(b.dataset.grade){grade=b.dataset.grade;selected='0';order=currentCards();reset();render();return;}if(b.id==='flip')flipped=!flipped;if(b.id==='prev'){i=Math.max(0,i-1);flipped=false;}if(b.id==='next'){i=Math.min(order.length,i+1);flipped=false;}if(b.id==='yes'||b.id==='no'){ratings[i]=b.id==='yes';known=ratings.filter(v=>v===true).length;missed=ratings.filter(v=>v===false).length;i++;flipped=false;}if(b.id==='reset'||b.id==='shuffle'){order=currentCards();if(b.id==='shuffle')shuffle(order);reset();}render();});
render();





