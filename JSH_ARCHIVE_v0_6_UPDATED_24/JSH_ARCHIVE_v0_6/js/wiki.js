/* J.SH Wiki — artículos compilados SOLO a partir del contenido ya publicado en este archivo.
   Sintaxis: [[id|texto]] enlaza a otro artículo · {{ficha:id|texto}} enlaza a la ficha completa en proyectos/ */
(()=>{
const A={}; // id -> artículo
const add=(id,o)=>{A[id]=Object.assign({id},o)};
const IM='assets/img/';

/* ───────── IDENTIDAD ───────── */
add('jsh',{t:'J.SH',cat:['Identidad'],img:IM+'about/jsh_about_thumb.jpg',cap:'J.SH · hielo, luna, café',
 sum:'Proyecto artístico independiente originario de Perú.',
 info:[['Nombre real','Juan Enrique Josué Suárez Hernández'],['Origen','Pisco, Perú'],['Género','Rap · hip-hop experimental · alternativa'],['Identidades','Juan.S → J.S → J.SH (2024)'],['Sello','[[delechiwa|Delechiwa]]']],
 body:`<p><b>J.SH</b> es un proyecto artístico independiente originario de Perú, desarrollado por Juan Enrique Josué Suárez Hernández. Abarca música, producción, experimentación sonora, narrativa audiovisual y la construcción de universos ficticios.</p>
<p>El rap es una de las bases de su identidad, pero no el límite: su trabajo incorpora elementos del hip-hop, la música alternativa, el rock experimental, la psicodelia, el ambient y otros territorios sonoros. Cada lanzamiento puede tener una dirección estética, conceptual y musical distinta.</p>
<h2>Identidad</h2><p>La trayectoria comenzó bajo el nombre Juan.S, pasó por J.S y adoptó la denominación J.SH en 2024. Ver [[etapas|Etapas]].</p>
<h2>Filosofía artística</h2><p>No se establece una separación estricta entre ser rapero, productor, compositor o creador de conceptos: pueden coexistir dentro de una misma identidad. «La música es el punto de partida, pero no necesariamente el límite.» Temas recurrentes: autodescubrimiento, nostalgia, aislamiento, amor, pérdida, identidad, imperfección y búsqueda de tranquilidad.</p>
<h2>Influencias</h2><p>Tyler, The Creator · Kanye West · Devon Hendryx · Tally Hall · Mild High Club · Mac DeMarco · Roar · Death Grips · Cass Elliot. Se usan como puntos de exploración, no como modelos a reproducir.</p>
<h2>Obra principal</h2><ul><li>[[morir-morden|MORIR MORDEN]]</li><li>[[rotativo-4x|ROTATIVO 4X]]</li><li>[[alfalfa|ALFALFA LOVES ME]]</li><li>[[mandragora|MANDRÁGORA]]</li></ul>
<p>Más en la página <a href="biografia.html">Sobre J.SH</a>.</p>`,
 see:['etapas','delechiwa','glosario']});

add('etapas',{t:'Etapas: Juan.S, J.S y J.SH',cat:['Identidad'],
 sum:'Las tres identidades artísticas, de 2020 a hoy.',
 info:[['Juan.S','2020–2023'],['J.S','2024'],['J.SH','2024 en adelante']],
 body:`<p>El archivo organiza la trayectoria en tres etapas. Antes de 2023 no hay lanzamientos oficiales documentados; los antecedentes de Juan.S están en <a href="archivo.html">Archive notes</a>.</p>
<h2>Juan.S · 2020–2023</h2><p>Antecedentes como <i>Blanca flor</i> (2020), <i>Días sin ti</i> (2022), <i>Note and notes</i> (2023) y <i>Confiusus</i> (2023). Único lanzamiento del archivo de esta etapa: [[sorry-agam|'SORRY' (AGAM Demos)]] (2023).</p>
<h2>J.S · 2024</h2><p>Antecedentes como <i>CD Man</i>, <i>Bad days</i>, <i>WIZZARD</i>, <i>MR.FLO (FLOWERY V1)</i>, <i>I LOVE SHALOT</i> y <i>PORQUE NO EXISTE NINGUNA OTRA FLOR.</i> Aparecen los primeros antecedentes de [[flowery|Flowery]] (MR.FLO) y se publican [[juan-is-dead|Juan is Dead]] y [[morir-morden|MORIR. MORDEN]].</p>
<h2>J.SH · 2024–</h2><p>Identidad adoptada en 2024: «el comienzo de una identidad artística más definida, con mayor interés en desarrollar proyectos conceptuales». Incluye [[morir-morden-demos|MORIR. MORDEN (Demos)]], [[california|CALIFORNIA NUEVO DIA, Vol. 1]], [[alfalfa|ALFALFA LOVES ME]] y el [[sad-ep|EP (;´༎ຶٹ༎ຶ;)]].</p>
<h2>Cómo evolucionó cada idea</h2><ul><li>MORIR → MORIR MORDEN</li><li>U.L.T TIME → ROTATIVO 4X</li><li>I HATE EVERYBODY → ALFALFA LOVES ME, I HATE EVERYBODY</li></ul>`,
 see:['jsh','morir-morden','rotativo-4x','alfalfa']});

/* ───────── PROYECTOS / LANZAMIENTOS ───────── */
add('morir-morden',{t:'MORIR MORDEN',cat:['Lanzamientos','Proyectos'],img:IM+'morir-morden/1796857109929_image_web.jpg',cap:'Portada de MORIR MORDEN',ficha:'morir-morden-v5',
 sum:'Álbum-película sobre la vida y muerte de Mr. Juloney / Henry Jamber.',
 info:[['Tipo','Álbum conceptual y narrativo (álbum-película)'],['Artista','J.SH'],['Publicación','6 de noviembre de 2024'],['Actualización','LOS PERDIDOS NUNCA SE VAN DEL TODO · 12 pistas'],['Protagonista','[[henry-jamber|Henry Jamber]] · [[mr-juloney|Mr. Juloney]] · Tainman'],['Escuchar','<a href="https://jejsh.bandcamp.com/" target="_blank" rel="noopener">Bandcamp ↗</a>']],
 body:`<p><b>MORIR MORDEN</b> es la versión definitiva y ampliada del proyecto <i>MORIR</i>: no es un Redux, ni un remake independiente, ni un segundo álbum. Narra la vida y muerte de [[mr-juloney|Mr. Juloney]]: su deterioro, sus recuerdos, sus conflictos y los acontecimientos que forman su historia.</p>
<p>Es un proyecto musical y cinematográfico: el álbum y la película son dos expresiones de una misma obra. Aborda la pérdida, la soledad, la culpa, la identidad, los recuerdos y la permanencia de lo que parece haber desaparecido.</p>
<h2>Argumento</h2><p>La historia no es estrictamente lineal: recuerdos, sueños y voces aparecen fuera de orden.</p>
<ol><li><b>Antes del accidente.</b> Henry tenía una vida anterior; su relación sentimental es parte del contexto de la tragedia.</li><li><b>El accidente de [[agmelich|Agmelich]].</b> Henry discute con su pareja mientras viajan en un automóvil; ocurre el accidente. Ella muere; él sobrevive con el rostro y la cabeza deformados.</li><li><b>El hospital.</b> Henry despierta cambiado y usa una máscara; después escapa.</li><li><b>La vida después.</b> Comienza su deterioro psicológico: memoria fragmentada, desorientación, alteraciones de la percepción (elementos narrativos, no un diagnóstico externo).</li><li><b>6 de noviembre de 2024.</b> Henry muere en su apartamento, aunque todavía puede ver y escuchar.</li><li><b>12 de noviembre de 2024.</b> Misa y funeral: el funeral cierra la película, nunca la abre.</li></ol>
<h2>Relación con MANDRÁGORA</h2><p>Continúa elementos de [[mandragora|MANDRÁGORA]]: el accidente de Agmelich, al final de MANDRÁGORA, es el punto de quiebre entre ambas historias.</p>
<h2>El desenlace</h2><p>La última pista, «¿Ahora a dónde voy?», muestra el dolor de una mujer ante la pérdida. El cierre usa violines y guitarra acústica con el mensaje «Descansa en paz, Henry J. Flowery Jamber». La guitarra acústica lo conecta con [[rotativo-4x|ROTATIVO 4X]]: en la continuidad narrativa, Henry será reconstruido en 2078.</p>
<h2>Personajes y figuras</h2><p>[[henry-jamber|Henry Jamber]] · [[agmelich|Agmelich]] · [[la-agonia|La Agonía]] · [[sculpt|Sculpt]] · [[padre-de-ceremonia|Padre de Ceremonia]] · [[flowery|Flowery]]</p>
<h2>Símbolos</h2><p>Ver [[mascaras-y-paleta|Máscaras y paleta]]. Máscaras negras: vacío y agonía. Máscaras blancas: ocultamiento y consuelo.</p>
<h2>El título</h2><p>«Los perdidos nunca se van del todo»: no porque regresen físicamente, sino porque su existencia sigue dejando consecuencias en los recuerdos, los lugares, las personas y las historias.</p>
<h2>Tracklist (actualización · 12 pistas)</h2><ol><li>Buen día, Mr. Juloney</li><li>Memorias insólitas</li><li>Comprendo</li><li>X.</li><li>Ohhh agmelich...</li><li>Nunca es tarde para salir adelante pensando constantemente en vivir</li><li>Üp &amp; Dœwn</li><li>Los perdidos nunca se van del todo</li><li>Desintegræte</li><li>Siempre es tarde para salir adelante pensando constantemente en MORIR.</li><li>¿Iré al cielo después de esto?</li><li>¿Ahora a dónde voy?</li></ol>
<h2>La película</h2><p>En desarrollo cinematográfico y coordinación de dirección de arte. Instrumentales completadas; voces, diálogos y efectos pendientes. Fecha objetivo de estreno: 6 de noviembre de 2027.</p>`,
 see:['morir-morden-demos','henry-jamber','mandragora','rotativo-4x','mascaras-y-paleta']});

add('morir-morden-demos',{t:'MORIR. MORDEN (Demos)',cat:['Lanzamientos'],img:IM+'morir-demos/morir_demos_web.jpg',cap:'MORIR. MORDEN (Demos)',ficha:'morir-morden-demos',
 sum:'Edición de 2025 de 29 canciones, disponible en Bandcamp.',
 info:[['Tipo','Edición de demos'],['Año','2025'],['Canciones','29 (la ficha interna lista 30 títulos)'],['Escuchar','<a href="https://jejsh.bandcamp.com/" target="_blank" rel="noopener">Bandcamp ↗</a>']],
 body:`<p>Edición de 2025 de [[morir-morden|MORIR MORDEN]] con 29 canciones y aprox. 1 h 29 min. Es la versión que está en Bandcamp como demos; la actualización <i>Los perdidos nunca se van del todo</i> tiene 12 pistas.</p>
<p>Incluye títulos como <i>Good Morning</i>, <i>Mr.juloney.</i>, <i>My soul.</i>, <i>Máscara</i>, <i>JAMBER is (DEAD)</i> o <i>agmelich</i>.</p>
<p class="wk-note">La ficha interna lista 30 títulos; falta identificar cuál no forma parte de la edición publicada.</p>`,
 see:['morir-morden']});

add('alfalfa',{t:'ALFALFA LOVES ME',cat:['Lanzamientos','Proyectos'],img:IM+'alfalfa/alfalfa_redux_portada_web.jpg',cap:'Portada de la actualización',ficha:'alfalfa-loves-me-i-hate-everybody-v5',
 sum:'Álbum nacido de un desamor, con identidad propia y Unicode como parte de su estética.',
 info:[['Título','ALFALFA LOVES ME!, みんな嫌いです :('],['Tipo','Álbum'],['Lanzamiento','12 de febrero de 2026'],['Universo sonoro','hip-hop experimental, alternativa'],['Alter ego','[[heartman|Heartman]]'],['Escuchar','<a href="https://jejsh.bandcamp.com/" target="_blank" rel="noopener">Bandcamp ↗</a>']],
 body:`<p>Uno de los proyectos personales de J.SH: un trabajo nacido de un desamor que se convirtió en una obra con identidad propia, no una colección de canciones sueltas. El nombre central es <i>ALFALFA LOVES ME</i>; también se usa <i>ALFALFA LOVES ME I HATE EVERYBODY</i>.</p>
<h2>Origen</h2><p>Una experiencia sentimental privada transformada en producción musical. El contexto conocido es el desamor; los acontecimientos concretos no se documentan aquí.</p>
<h2>Actualización en curso</h2><p>Mejora de la obra original (no es un álbum nuevo, ni una Redux, ni un remake): mejores versiones de las canciones, mejor mezcla, nueva portada, conservación de los elementos Unicode y retirada del sample de Hillary.</p>
<h2>Antecedentes</h2><p>I HATE EVERYBODY V1–V3 y NOBODY LOVES ME I HATE EVERYBODY (V4).</p>
<h2>Identidad visual</h2><p>Los Unicode forman parte de la presentación y la identidad del proyecto, no son adornos al azar.</p>
<p class="wk-note">La tracklist definitiva no está documentada en el archivo.</p>`,
 see:['heartman','glosario']});

add('california',{t:'CALIFORNIA NUEVO DIA, Vol. 1',cat:['Lanzamientos'],img:IM+'california/california_web.jpg',cap:'CALIFORNIA NUEVO DIA, Vol. 1',ficha:'california-nuevo-dia-vol-1',
 sum:'Álbum publicado el 31 de diciembre de 2025.',
 info:[['Tipo','Álbum'],['Lanzamiento','31 de diciembre de 2025'],['Artista','J.SH'],['Escuchar','Bandcamp · YouTube']],
 body:`<p><b>CALIFORNIA NUEVO DIA, Vol. 1</b> es un álbum de J.SH publicado el 31 de diciembre de 2025, dentro de la etapa [[etapas|J.SH]]. Se puede escuchar en el reproductor de su ficha (Bandcamp y lista de YouTube).</p>`,
 see:['etapas']});

add('sad-ep',{t:'(;´༎ຶٹ༎ຶ;) (EP)',cat:['Lanzamientos'],img:IM+'ep-emoticon/1796886811473_image_web.jpg',cap:'(;´༎ຶٹ༎ຶ;)',ficha:'sad-ep-2026',
 sum:'EP de J.SH publicado el 6 de noviembre de 2026.',
 info:[['Tipo','EP'],['Lanzamiento','6 de noviembre de 2026'],['Artista','J.SH']],
 body:`<p>EP de seis canciones titulado con el emoticón <b>(;´༎ຶٹ༎ຶ;)</b>. Es el último lanzamiento oficial registrado en el archivo.</p><p class="wk-note">La tracklist completa del EP aún está pendiente de documentar.</p>`,
 see:['alfalfa']});

add('juan-is-dead',{t:'Juan is Dead',cat:['Lanzamientos'],img:IM+'juan-is-dead/1796886497878_image_web.jpg',cap:'Juan is Dead',ficha:'juan-is-dead',
 sum:'Sencillo de 2024, etapa de transición J.S → J.SH.',
 info:[['Tipo','Sencillo'],['Año','2024']],
 body:`<p>Sencillo de 2024, publicado durante el paso de [[etapas|J.S a J.SH]].</p>`,see:['etapas']});

add('sorry-agam',{t:"'SORRY' (AGAM Demos)",cat:['Lanzamientos'],img:IM+'sorry-agam/300ed3db7994d8bcfc252a900d05502b_web.jpg',cap:"'SORRY' (AGAM Demos)",ficha:'sorry-agam-demos',
 sum:'Demo de 2023, etapa Juan.S.',
 info:[['Tipo','Demo'],['Año','2023'],['Etapa','Juan.S']],
 body:`<p>Demo de 2023, el lanzamiento más antiguo del catálogo. Comparte nombre con «Sorry», antecedente V1 (2023) de <i>I HATE EVERYBODY</i> que aparece en Archive notes (origen de [[alfalfa|ALFALFA LOVES ME]]); la relación exacta no está confirmada.</p>`,see:['etapas','alfalfa']});

add('rotativo-4x',{t:'ROTATIVO 4X',cat:['Proyectos','Universo'],img:IM+'wiki/rotativo4x.jpg',cap:'Portada provisional (ilustración del archivo)',ficha:'rotativo-4x-u-l-t-time-v5',
 sum:'Proyecto principal, antes U.L.T TIME. En desarrollo.',
 info:[['Estado','Proyecto principal · en desarrollo'],['Antes','U.L.T TIME'],['Estreno objetivo','12/11/2027'],['Versión en archivo','ROTATIVO 4X PERFECT WORLD (U.L.T 2078) (V7) · 2026']],
 body:`<p><b>ROTATIVO 4X</b> (conocido internamente como U.L.T TIME V5) es uno de los proyectos más importantes de J.SH. Explora el autodescubrimiento, el perdón personal, la paz y el sacrificio necesario para comprenderse a uno mismo en un mundo que exige perfección.</p>
<p>Está conectado al universo de [[morir-morden|MORIR MORDEN]]: en la continuidad narrativa, [[henry-jamber|Henry]] será reconstruido en 2078, y la guitarra acústica del cierre de MORIR MORDEN lo enlaza con este proyecto. En ROTATIVO 4X el personaje aparece estilizado y plástico.</p>
<h2>Historia de versiones</h2><ul><li>Último tiempo (U.L.T TIME V1) · 2023</li><li>U.L.T TIME V2 · 2023</li><li>U.L.T TIME V3 · 2025</li><li>Cruel summer (V1) · 2025</li><li>In a perfect WORLD (V2) · 2025</li><li>ROTATIVO 4X PERFECT WORLD (U.L.T 2078) (V7) · 2026</li></ul>
<p class="wk-note">La página completa y la tracklist aún no están publicadas. La imagen es una portada provisional creada para el archivo, no una portada oficial.</p>`,
 see:['morir-morden','mandragora','henry-jamber','newcast4000x']});

add('mandragora',{t:'MANDRÁGORA',cat:['Proyectos','Universo'],img:IM+'wiki/mandragora.jpg',cap:'Portada provisional (ilustración del archivo)',ficha:'mandragora',
 sum:'Tercera parte de la trilogía; el retorno a una identidad propia.',
 info:[['Estado','Proyecto principal · en desarrollo'],['Estreno objetivo','18/11/2027'],['Símbolo','Flor blanca ([[flowery|Flowery]])']],
 body:`<p><b>MANDRÁGORA</b> es la tercera parte de la trilogía: el retorno a una identidad propia. [[flowery|Flowery]] representa a Henry mediante la flor blanca de su inocencia original.</p>
<p>Su final enlaza con [[morir-morden|MORIR MORDEN]]: el accidente de [[agmelich|Agmelich]] ocurre al final de MANDRÁGORA y es el punto de quiebre entre ambas historias.</p>
<p class="wk-note">La página completa aún no está publicada. La imagen es una portada provisional creada para el archivo.</p>`,
 see:['morir-morden','flowery','agmelich']});

add('dystopya',{t:'DYSTOPYA',cat:['Proyectos','Juegos'],img:IM+'games/dystopia_cover.jpg',cap:'Portada de DYSTOPYA',
 sum:'Juego 3D de J.SH, jugable desde la página GAMES.',
 info:[['Tipo','Videojuego 3D (navegador)'],['Dónde','<a href="juego.html">Página GAMES</a>'],['Antecedente','DYSTOPYA (V1) · 2026']],
 body:`<p><b>DYSTOPYA</b> es un juego 3D de J.SH que se abre a pantalla completa desde <a href="juego.html">GAMES</a> (botón JUGAR; Esc para salir). Su interfaz cambia al iniciar el juego.</p>
<p>Incluye escenarios como <i>Gallery Amberis</i> y <i>Hotel Moon IV</i>.</p>
<p class="wk-note">Los finales del juego están pendientes de documentar.</p>`,
 see:['newcast4000x']});

/* ───────── PERSONAJES ───────── */
add('henry-jamber',{t:'Henry Jamber',cat:['Personajes'],glyph:'☻',
 sum:'Protagonista de MORIR MORDEN; también Mr. Juloney y Tainman.',
 info:[['Nombres','Henry J. Flowery Jamber · Mr. Juloney · Tainman'],['Aparece en','[[morir-morden|MORIR MORDEN]] · [[mandragora|MANDRÁGORA]] · [[rotativo-4x|ROTATIVO 4X]]'],['Rasgo visual','Máscara (etapa del hospital)']],
 body:`<p>Henry Jamber es el protagonista de la continuidad narrativa de J.SH. Mr. Juloney es el nombre usado dentro de MORIR MORDEN; Henry J. Flowery Jamber se usó en etapas del desarrollo del personaje. Son tres nombres de una misma persona.</p>
<p>Su historia no comienza ni termina en un solo álbum: aparece en distintas etapas, representando distintas condiciones de su existencia. [[mr-juloney|Mr. Juloney]] y [[flowery|Flowery]] están vinculados a él y no son personajes independientes.</p>
<h2>Apariencia</h2><p>Deformación en rostro y cabeza tras el accidente de [[agmelich|Agmelich]]; máscara en la etapa del hospital. La máscara oculta la deformación y simboliza la separación entre su identidad exterior y su experiencia interior. En ROTATIVO 4X aparece estilizado y plástico.</p>
<p>Su sufrimiento no se reduce a una caricatura: es una persona que atraviesa una tragedia, no un monstruo ni un villano.</p>
<h2>Destino</h2><p>Muere el 6 de noviembre de 2024 dentro de la historia; en la continuidad narrativa será reconstruido en 2078.</p>`,
 see:['mr-juloney','flowery','agmelich','la-agonia']});
add('mr-juloney',{t:'Mr. Juloney',cat:['Personajes'],glyph:'☹',
 sum:'Nombre con el que se conoce a Henry dentro de MORIR MORDEN.',
 info:[['Es','[[henry-jamber|Henry Jamber]]']],
 body:`<p>Mr. Juloney es el nombre usado dentro de la historia de [[morir-morden|MORIR MORDEN]] para el protagonista, [[henry-jamber|Henry Jamber]]. La primera pista del álbum se titula «Buen día, Mr. Juloney». No debe leerse como un personaje independiente.</p>`,see:['henry-jamber']});
add('flowery',{t:'Flowery',cat:['Personajes'],glyph:'✿',
 sum:'La flor blanca: la inocencia original de Henry.',
 info:[['Es','Representación de [[henry-jamber|Henry]]'],['Símbolo','Flor blanca'],['Origen','MR.FLO (FLOWERY V1) · 2024']],
 body:`<p>Flowery representa especialmente la inocencia original de Henry, simbolizada en la flor blanca. Aparece mediante la identidad de flor en [[rotativo-4x|ROTATIVO 4X]] y mediante la representación de [[mandragora|MANDRÁGORA]]. Sus antecedentes más tempranos en el archivo son <i>MR.FLO (FLOWERY V1)</i> y <i>PORQUE NO EXISTE NINGUNA OTRA FLOR.</i> (2024).</p>`,see:['henry-jamber','mandragora']});
add('agmelich',{t:'Agmelich',cat:['Personajes'],glyph:'♡',
 sum:'La pareja de Henry; muere en el accidente.',
 info:[['Relación','Pareja de [[henry-jamber|Henry]]'],['Aparece en','[[mandragora|MANDRÁGORA]] · [[morir-morden|MORIR MORDEN]]']],
 body:`<p>Figura fundamental del accidente. Agmelich muere en el accidente, al final de [[mandragora|MANDRÁGORA]], mientras Henry sobrevive con el rostro deformado. Su pérdida es parte del trasfondo de [[morir-morden|MORIR MORDEN]]; la pista «Ohhh agmelich...» y el título «agmelich» de la edición de demos lo recuerdan.</p><p class="wk-note">Apariencia e historia no están documentadas.</p>`,see:['henry-jamber']});
add('heartman',{t:'Heartman',cat:['Personajes'],glyph:'♥',
 sum:'Representante del amor y alter ego del universo de ALFALFA LOVES ME.',
 info:[['Proyecto','[[alfalfa|ALFALFA LOVES ME]]']],
 body:`<p>Heartman es el representante del amor y un alter ego asociado al universo de [[alfalfa|ALFALFA LOVES ME]]. No es el título del álbum, no representa necesariamente todas las canciones, no es el autor real de la obra y el disco no es solo la historia de un personaje.</p>
<p>No pertenece a la historia de Henry Jamber sin confirmación del artista.</p><p class="wk-note">Apariencia, personalidad e historia completa: pendientes de confirmar.</p>`,see:['alfalfa']});
add('la-agonia',{t:'La Agonía',cat:['Personajes'],glyph:'◍',
 sum:'La criatura azul: el dolor interior de Henry.',
 info:[['Aparece en','[[morir-morden|MORIR MORDEN]]'],['Colores','Azul y negro']],
 body:`<p>Figura humanoide azul de cabeza casi esférica, ojos y boca vacíos, extremidades o tentáculos negros y lágrimas negras. Representa el dolor y la agonía interior de [[henry-jamber|Henry]], lo que no consigue expresar. No es un monstruo convencional: su silencio pesa más que el diálogo y no aparece en todas las escenas.</p>`,see:['mascaras-y-paleta','henry-jamber']});
add('sculpt',{t:'Sculpt',cat:['Personajes'],glyph:'▣',
 sum:'Confronta a Mr. Juloney con sus fracasos.',info:[['Aparece en','[[morir-morden|MORIR MORDEN]]']],
 body:`<p>Figura que confronta cruelmente a [[mr-juloney|Mr. Juloney]] con sus propios fracasos.</p><p class="wk-note">Origen y naturaleza no documentados.</p>`,see:['morir-morden']});
add('padre-de-ceremonia',{t:'Padre de Ceremonia',cat:['Personajes'],glyph:'✝',
 sum:'Figura de una escena ceremonial.',info:[['Aparece en','[[morir-morden|MORIR MORDEN]]']],
 body:`<p>Figura de una escena ceremonial, con una bienvenida y humor oscuro y teatral. No es un sacerdote tradicional.</p><p class="wk-note">Otras funciones: no documentadas.</p>`,see:['morir-morden']});

/* ───────── UNIVERSO ───────── */
add('newcast4000x',{t:'Newcast4000X',cat:['Universo','Juegos'],glyph:'◈',
 sum:'Elemento del universo narrativo de MORIR MORDEN y ROTATIVO 4X.',
 info:[['Universo','[[morir-morden|MORIR MORDEN]] · [[rotativo-4x|ROTATIVO 4X]]'],['Archivo','Newcast4000X (FAKE) · 2026'],['En GAMES','Newcast, bot de ayuda del chat']],
 body:`<p>Newcast4000X pertenece al universo narrativo de MORIR MORDEN y ROTATIVO 4X, según el archivo. En la página <a href="juego.html">GAMES</a>, <b>Newcast</b> es el bot de ayuda del chat: responde dudas sobre los juegos y entiende comandos como <code>/help</code>, <code>/wave</code>, <code>/who</code>, <code>/games</code> e <code>/intro</code>.</p><p class="wk-note">El archivo marca el registro «Newcast4000X (FAKE)» como antecedente de 2026; su detalle narrativo no está documentado.</p>`,see:['dystopya','rotativo-4x']});
add('mascaras-y-paleta',{t:'Máscaras y paleta',cat:['Universo','Glosario'],glyph:'◐',
 sum:'Lenguaje visual de MORIR MORDEN.',info:[['Obra','[[morir-morden|MORIR MORDEN]]']],
 body:`<h2>Máscaras</h2><p><b>Negras:</b> vacío, agonía, ceguera emocional, ausencia, desconexión. <b>Blancas:</b> ocultamiento, consuelo, intentos de esconder el sufrimiento, apariencia de calma; no son puras, pueden estar sucias y deterioradas.</p>
<h2>Espacios</h2><p>Apartamento: aislamiento e intimidad. Habitación: familiar e incómoda. Pasillos y puertas: incertidumbre. Exteriores: un mundo que sigue sin él. Recuerdos: sin geografía ni cronología fijas.</p>
<h2>Paleta</h2><p><b>Azul:</b> dolor, vacío, la criatura. <b>Negro:</b> ausencia, agonía. <b>Blanco:</b> ocultamiento, consuelo, ambigüedad. <b>Gris:</b> transición, deterioro, recuerdos.</p>`,see:['la-agonia','morir-morden']});

/* ───────── HERRAMIENTAS Y SELLO ───────── */
add('delechiwa',{t:'Delechiwa',cat:['Sello','Herramientas'],img:IM+'delechiwa/warning_dialog_web.jpg',cap:'Delechiwa',
 sum:'Sello discográfico independiente: comunidad en 2024, sello en 2026.',
 info:[['Tipo','Sello independiente'],['Origen','Comunidad en 2024'],['Formalizado','2026'],['Equipo','Dunidor · Kayamil · Jhond'],['Web oficial','URL pendiente']],
 body:`<p><b>Delechiwa ®</b> es un sello discográfico independiente. Inició como comunidad en 2024 y se formalizó como sello en 2026. Ver la página <a href="delechiwa.html">Delechiwa</a>.</p>
<h2>Equipo</h2><ul><li><b>Dunidor</b> — administrador y mano derecha.</li><li><b>Kayamil</b> — manager y segunda mano derecha; CEO de Weo24.</li><li><b>Jhond</b> — equipo de sonido y administración.</li></ul>
<h2>Plataformas y herramientas</h2><ul><li>Symphonic — distribución actual</li><li>[[swarma|SWARMA Distribution]] — planeado como reemplazo de Symphonic; los artistas gestionarían sus propios WAV e imágenes</li><li>Control Room — cuentas creadas mediante códigos, sin registro por Gmail</li><li>Vitrina — páginas de álbum con portada, tracklist, waveform y panel tipo televisión para GIF o video, estética retro/vaporwave</li><li>DDE — moneda interna basada en CDs (antes PLASMA)</li><li>CDs, Tienda, perfiles personalizables</li><li>Misiones diarias con mini IA</li><li>Supabase y SWARMA DAW</li></ul>
<p class="wk-note">El estado de implementación de cada herramienta no está verificado.</p>`,see:['swarma','jsh']});
add('swarma',{t:'SWARMA',cat:['Herramientas'],glyph:'⌬',
 sum:'Ecosistema de herramientas creativas.',info:[['Incluye','SWARMA DAW · SWARMA Distribution']],
 body:`<p>Ecosistema de herramientas creativas que incluye <b>SWARMA DAW</b> y <b>SWARMA Distribution</b> (planeada como reemplazo de Symphonic dentro de [[delechiwa|Delechiwa]]). Avances sin confirmar.</p>`,see:['delechiwa','lowl','sonora']});
add('lowl',{t:'LOWL',cat:['Herramientas'],glyph:'▦',
 sum:'Generador visual retro privado para PC.',info:[['Plataforma','PC · uso privado'],['Estética','Finales de los 90 y PS1']],
 body:`<p>Generador visual retro privado para PC: estética de finales de los 90 y PS1, con visuales, GIF y videos poligonales. En desarrollo.</p>`,see:['swarma','sonora']});
add('sonora',{t:'SONORA',cat:['Herramientas'],glyph:'♪',
 sum:'Reproductor musical personal para Android.',info:[['Plataforma','Android'],['Estética','Retro azul y dorada, inspirada en VHS']],
 body:`<p>Reproductor musical personal para Android, con estética retro azul y dorada inspirada en VHS. La primera versión no usa recomendaciones mediante IA. En desarrollo.</p>`,see:['swarma','lowl']});
add('jsh-archive',{t:'J.SH ARCHIVE',cat:['Herramientas','Identidad'],img:IM+'sky-butterflies.gif',cap:'sky-butterflies.gif',
 sum:'Este sitio: el archivo oficial de J.SH.',info:[['Versión','v0.6'],['Secciones','Discografía · Wiki · Sobre J.SH · GAMES · Delechiwa · Archive notes']],
 body:`<p>El archivo oficial de J.SH: discografía con reproductores por lanzamiento, fichas de cada obra, esta wiki, la página de juegos y las <a href="archivo.html">Archive notes</a> con material histórico sin verificar.</p>`,see:['jsh','glosario']});

/* ───────── GLOSARIO ───────── */
add('glosario',{t:'Glosario',cat:['Glosario'],glyph:'Aa',
 sum:'Términos y etiquetas que se usan en el archivo.',info:[],
 body:`<dl class="wk-dl">
<dt>Canon confirmado</dt><dd>Información establecida por el artista.</dd>
<dt>Información oficial</dt><dd>Dato publicado o confirmado por J.SH.</dd>
<dt>Pendiente de confirmar</dt><dd>Mencionado, pero sin confirmación del artista.</dd>
<dt>Histórico / desarrollo</dt><dd>Plan o versión anterior; hay que verificarlo antes de considerarlo definitivo.</dd>
<dt>Álbum-película</dt><dd>Obra donde álbum y película son dos expresiones de una misma historia, como [[morir-morden|MORIR MORDEN]].</dd>
<dt>Actualización</dt><dd>Mejora de una obra existente; no es un álbum nuevo, ni una Redux, ni un remake.</dd>
<dt>Archive notes</dt><dd>Menciones breves de versiones internas y antecedentes; no son lanzamientos oficiales. Ver <a href="archivo.html">Archive notes</a>.</dd>
<dt>Unicode</dt><dd>Símbolos usados como identidad visual en [[alfalfa|ALFALFA LOVES ME]].</dd>
<dt>U.L.T</dt><dd>Siglas de «Último tiempo», origen de [[rotativo-4x|ROTATIVO 4X]].</dd></dl>`,see:['jsh-archive']});

const CATS=[['Lanzamientos','♫','Álbumes, EP, sencillos y demos'],['Proyectos','★','Obras principales y en desarrollo'],['Personajes','☻','Henry, Flowery, Heartman…'],['Universo','✧','Lugares, símbolos y continuidad'],['Herramientas','⚙','SWARMA, LOWL, SONORA'],['Sello','◈','Delechiwa'],['Juegos','▶','DYSTOPYA y Newcast'],['Identidad','☆','J.SH, etapas, archivo'],['Glosario','Aa','Términos del archivo']];
const FEATURED='morir-morden';
window.JSH_WIKI=A;
const $=s=>document.querySelector(s),root=$('#wk');if(!root)return;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const link=h=>h.replace(/\[\[([a-z0-9-]+)\|([^\]]+)\]\]/g,(m,id,t)=>A[id]?`<a class="wl" href="#${id}">${t}</a>`:`<span class="wl red">${t}</span>`)
  .replace(/\{\{ficha:([a-z0-9-]+)\|([^}]+)\}\}/g,(m,id,t)=>`<a href="proyectos/${id}.html">${t}</a>`);
const plain=h=>h.replace(/<[^>]+>/g,' ').replace(/\[\[[^|]+\|([^\]]+)\]\]/g,'$1');
const thumb=a=>a.img?`<img src="${a.img}" alt="">`:`<span class="g">${a.glyph||'✦'}</span>`;
const list=ids=>ids.map(id=>A[id]).filter(Boolean).map(a=>`<li><a href="#${a.id}">${thumb(a)}<b>${esc(a.t)}</b><small>${esc(a.sum)}</small></a></li>`).join('');
const byCat=c=>Object.values(A).filter(a=>a.cat.includes(c)).sort((x,y)=>x.t.localeCompare(y.t,'es'));

function side(){
 $('#wk-side').innerHTML=`<div class="wk-box"><h4>Navegación</h4><ul><li><a href="#">Portada de la wiki</a></li><li><a href="#" data-rand>Artículo aleatorio</a></li><li><a href="#todo">Todos los artículos</a></li><li><a href="index.html">Volver al inicio</a></li></ul></div>
 <div class="wk-box"><h4>Categorías</h4><ul>${CATS.map(c=>`<li><a href="#cat:${c[0]}">${c[1]} ${c[0]} <span>${byCat(c[0]).length}</span></a></li>`).join('')}</ul></div>
 <div class="wk-box"><h4>Fuera de la wiki</h4><ul><li><a href="discografia.html">Discografía</a></li><li><a href="archivo.html">Archive notes</a></li><li><a href="biografia.html">Sobre J.SH</a></li><li><a href="juego.html">GAMES</a></li></ul></div>`;
}
function home(){
 const n=Object.keys(A).length;
 return `<div class="wk-main-head"><h1>Bienvenido a la <b>J.SH Wiki</b></h1><p>La enciclopedia del universo de J.SH. <b>${n}</b> artículos, compilados solo con lo que ya está documentado en el archivo. Lo que falta aparece marcado como pendiente.</p></div>
 <div class="wk-two"><div class="wk-card"><h3>★ Artículo destacado</h3>${(()=>{const a=A[FEATURED];return `<a class="wk-feat" href="#${a.id}"><img src="${a.img}" alt=""><b>${esc(a.t)}</b><span>${esc(a.sum)}</span></a>`})()}</div>
 <div class="wk-card"><h3>☰ Explorar por categoría</h3><div class="wk-cats">${CATS.map(c=>`<a href="#cat:${c[0]}"><i>${c[1]}</i><b>${c[0]}</b><small>${c[2]}</small></a>`).join('')}</div></div></div>
 <div class="wk-card"><h3>♪ Lanzamientos</h3><ul class="wk-list">${list(byCat('Lanzamientos').map(a=>a.id))}</ul></div>
 <div class="wk-card"><h3>☻ Personajes</h3><ul class="wk-list">${list(byCat('Personajes').map(a=>a.id))}</ul></div>
 <div class="wk-card"><h3>⚙ Herramientas y sello</h3><ul class="wk-list">${list([...byCat('Herramientas'),...byCat('Sello')].filter((a,i,s)=>s.indexOf(a)===i).map(a=>a.id))}</ul></div>
 <p class="wk-foot">¿Falta algo? Los datos pendientes se documentan cuando J.SH los confirma. Material histórico sin verificar: <a href="archivo.html">Archive notes</a>.</p>`;
}
function article(a){
 const info=a.info&&a.info.length?`<aside class="wk-info"><div class="wk-info-t"><span>EXPEDIENTE W-${String(Object.keys(A).indexOf(a.id)+1).padStart(2,'0')}</span><i>${esc(a.cat[0]).toUpperCase()}</i></div><div class="wk-info-n">${esc(a.t)}</div>${a.img?`<div class="wk-info-i"><img src="${a.img}" alt="${esc(a.cap||a.t)}">${a.cap?`<small>${esc(a.cap)}</small>`:''}</div>`:`<div class="wk-info-i g">${a.glyph||'✦'}<small>Sin imagen · pendiente</small></div>`}<table>${a.info.map(r=>`<tr><th>${r[0]}</th><td>${link(r[1])}</td></tr>`).join('')}</table>${a.ficha?`<a class="pill" href="proyectos/${a.ficha}.html">Ficha completa →</a>`:''}</aside>`:'';
 let body=link(a.body),toc=[];
 body=body.replace(/<h2>(.*?)<\/h2>/g,(m,t)=>{const id='s'+toc.length;toc.push([id,t.replace(/<[^>]+>/g,'')]);return `<h2 id="${id}">${t}</h2>`});
 const tocH=toc.length>2?`<nav class="wk-toc"><b>Contenido</b><ol>${toc.map(t=>`<li><a href="#${a.id}" data-s="${t[0]}">${esc(t[1])}</a></li>`).join('')}</ol></nav>`:'';
 const see=(a.see||[]).filter(i=>A[i]);
 const back=Object.values(A).filter(o=>o.id!==a.id&&(o.see||[]).includes(a.id)).map(o=>o.id);
 return `<div class="wk-art">${info}<h1>${esc(a.t)}</h1><p class="wk-sub">De J.SH Wiki, la enciclopedia del archivo</p><p class="wk-lead">${esc(a.sum)}</p>${tocH}<div class="wk-body">${body}</div>
 ${see.length?`<h2 class="wk-h">Véase también</h2><ul class="wk-list">${list(see)}</ul>`:''}
 ${back.length?`<h2 class="wk-h">Enlazan aquí</h2><p class="wk-back">${[...new Set(back)].map(i=>`<a href="#${i}">${esc(A[i].t)}</a>`).join(' · ')}</p>`:''}
 <div class="wk-catbar"><b>Categorías:</b> ${a.cat.map(c=>`<a href="#cat:${c}">${c}</a>`).join(' · ')}</div></div>`;
}
function catPage(c){const m=CATS.find(x=>x[0]===c);return `<div class="wk-art"><h1>Categoría: ${esc(c)}</h1><p class="wk-sub">${m?m[2]:''}</p><ul class="wk-list">${list(byCat(c).map(a=>a.id))||'<li>Sin artículos.</li>'}</ul></div>`}
function all(){return `<div class="wk-art"><h1>Todos los artículos</h1><p class="wk-sub">${Object.keys(A).length} artículos en orden alfabético</p><ul class="wk-list">${list(Object.values(A).sort((x,y)=>x.t.localeCompare(y.t,'es')).map(a=>a.id))}</ul></div>`}
function search(q){q=q.toLowerCase();const r=Object.values(A).map(a=>{const t=a.t.toLowerCase(),b=(plain(a.body)+' '+a.sum).toLowerCase();return [a,(t.includes(q)?10:0)+(b.includes(q)?1:0)]}).filter(x=>x[1]).sort((x,y)=>y[1]-x[1]).map(x=>x[0].id);
 return `<div class="wk-art"><h1>Resultados de «${esc(q)}»</h1><p class="wk-sub">${r.length} coincidencia(s)</p><ul class="wk-list">${list(r)||'<li class="wk-empty">No hay artículos con ese término.</li>'}</ul></div>`}
function route(){
 const h=decodeURIComponent(location.hash.slice(1));let html,title='Portada';
 if(!h)html=home();else if(h==='todo'){html=all();title='Todos'}else if(h.startsWith('cat:')){html=catPage(h.slice(4));title=h.slice(4)}else if(h.startsWith('q:')){html=search(h.slice(2));title='Búsqueda'}else if(A[h]){html=article(A[h]);title=A[h].t}else{html=`<div class="wk-art"><h1>Artículo inexistente</h1><p>No hay artículo «${esc(h)}». <a href="#">Volver a la portada</a>.</p></div>`}
 $('#wk-main').innerHTML=html;document.title=title+' — J.SH Wiki';
 const t=$('#wk-title');if(t)t.textContent=title;
 scrollTo(0,0);
}
side();route();addEventListener('hashchange',route);
document.addEventListener('click',e=>{const r=e.target.closest('[data-rand]');if(r){e.preventDefault();const ids=Object.keys(A);location.hash=ids[Math.floor(Math.random()*ids.length)]}
 const s=e.target.closest('[data-s]');if(s){e.preventDefault();const el=document.getElementById(s.dataset.s);if(el)el.scrollIntoView({behavior:'smooth'})}});
const f=$('#wk-q');if(f)f.form.addEventListener('submit',e=>{e.preventDefault();const q=f.value.trim();if(q)location.hash='q:'+q});

/* ───────── WIZZARD: diálogo de bienvenida ───────── */
(()=>{const box=$('#wz');if(!box)return;
 const n=Object.keys(A).length;
 const L=['Bienvenido a la J.SH WIKI, viajero. Soy WIZZARD, tu guía por este archivo.',
  'Aquí hay '+n+' expedientes: lanzamientos, personajes, universos y herramientas de J.SH.',
  'Todo lo que lees viene del archivo oficial. Lo que aún no está confirmado aparece marcado como PENDIENTE.',
  'Usa el buscador, las categorías o ARTÍCULO ALEATORIO si quieres perderte un rato. ¡Buen viaje!'];
 let i=0,t=null;const tx=$('#wz-t'),nx=$('#wz-n');
 const type=()=>{clearInterval(t);const m=L[i];let k=0;tx.textContent='';nx.textContent=i<L.length-1?'SIGUIENTE ▸':'ENTRAR ▸';
  t=setInterval(()=>{tx.textContent=m.slice(0,++k);if(k>=m.length)clearInterval(t)},22)};
 const close=()=>{clearInterval(t);box.hidden=true;try{sessionStorage.setItem('wz','1')}catch(e){}};
 const open=()=>{i=0;box.hidden=false;type()};
 nx.onclick=()=>{if(tx.textContent.length<L[i].length){clearInterval(t);tx.textContent=L[i];return}if(i<L.length-1){i++;type()}else close()};
 $('#wz-s').onclick=close;
 const re=$('#wz-re');if(re)re.onclick=open;
 let seen=false;try{seen=sessionStorage.getItem('wz')==='1'}catch(e){}
 if(!seen)open();else box.hidden=true;
})();
window.JSH_WIKI=A;
})();
