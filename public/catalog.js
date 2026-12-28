window.CATEGORIES = [
["Educación","ED","Cursos, universidades y aprendizaje"],
["Negocios y empleo","NE","Trabajo, empresas y servicios profesionales"],
["Finanzas e inversión","FI","Mercados, bancos y plataformas financieras"],
["Noticias y medios","NM","Prensa, actualidad y periodismo"],
["Ciencia e investigación","CI","Publicaciones, datos y descubrimientos"],
["Tecnología e informática","TI","Software, programación y herramientas"],
["Ciberseguridad","CS","Seguridad digital y privacidad"],
["Deportes","DE","Estadísticas, resultados y noticias"],
["Música y radio","MR","Escucha, descubrimiento y emisoras"],
["Cultura e historia","CH","Patrimonio, arte y humanidades"],
["Gobierno y derecho","GD","Servicios públicos, legislación y justicia"],
["Salud y bienestar","SB","Información sanitaria y medicina"],
["Viajes y geografía","VG","Mapas, turismo y transporte"],
["Compras y comercio","CC","Comercio electrónico y marketplaces"],
["Diseño y creatividad","DC","Recursos creativos e imágenes"],
["Agricultura y medio ambiente","AM","Clima, sostenibilidad y naturaleza"],
["Datos y directorios","DD","Buscadores, catálogos y bases de datos"],
["Entretenimiento","EN","Video, cine y lectura"],
["Redes y comunidades","RC","Foros y comunidades"],
["Productividad","PR","Herramientas personales y de oficina"],
["Sin clasificar","SC","Sitios de descubrimiento web sin categoría confirmada"]
];
window.COUNTRIES = {"CO":"Colombia","US":"Estados Unidos","GB":"Reino Unido","ES":"España","MX":"México","AR":"Argentina","CL":"Chile","PE":"Perú","BR":"Brasil","FR":"Francia","DE":"Alemania","IT":"Italia","CA":"Canadá","AU":"Australia","JP":"Japón","IN":"India","CN":"China","CH":"Suiza","NL":"Países Bajos","SE":"Suecia","FI":"Finlandia","NO":"Noruega","DK":"Dinamarca","PT":"Portugal","NZ":"Nueva Zelanda","SG":"Singapur","ZA":"Sudáfrica","IE":"Irlanda","BE":"Bélgica","AT":"Austria","KR":"Corea del Sur","IL":"Israel","TW":"Taiwán","UY":"Uruguay","EC":"Ecuador","CR":"Costa Rica","PA":"Panamá","DO":"República Dominicana","CU":"Cuba","PR":"Puerto Rico","VE":"Venezuela","RU":"Rusia","INT":"Internacional","?":"No identificado"};
window.LANGUAGES={"es":"Español","en":"Inglés","pt":"Portugués","fr":"Francés","de":"Alemán","it":"Italiano","ja":"Japonés","ko":"Coreano","zh":"Chino","nl":"Neerlandés","ru":"Ruso","multi":"Multilingüe","?":"No identificado"};
// Nombre | dominio o URL | categoría | subcategoría | país | idiomas | descripción | etiquetas 
window.RAW_CATALOG = `
Coursera|coursera.org|ED|Cursos online|US|multi|Cursos universitarios, certificados y títulos digitales.|cursos online maestrías doctorados carreras contabilidad tecnología
edX|edx.org|ED|Cursos online|US|multi|Cursos y programas de universidades internacionales.|mooc universidad certificados formación
Udemy|udemy.com|ED|Cursos online|US|multi|Marketplace de cursos prácticos para profesionales y aficionados.|aprendizaje formación tutorial cursos oficios
Khan Academy|khanacademy.org|ED|Educación gratuita|US|multi|Lecciones gratuitas de matemáticas, ciencias y economía.|colegio aprender contabilidad
SENA|sena.edu.co|ED|Formación técnica|CO|es|Formación profesional, técnica y tecnológica en Colombia.|cursos gratuitos certificado oficios
Platzi|platzi.com|ED|Cursos online|CO|es|Formación digital en tecnología, negocios y habilidades profesionales.|programación marketing cursos
Aprende.org|aprende.org|ED|Educación gratuita|MX|es|Recursos gratuitos de formación y capacitación para el trabajo.|oficios estudios capacitación
Miríadax|miriadax.net|ED|Cursos online|ES|es|Cursos abiertos de instituciones iberoamericanas.|mooc universidades
FutureLearn|futurelearn.com|ED|Cursos online|GB|en|Cursos y programas de formación a distancia.|universidad certificados
OpenLearn|open.edu/openlearn|ED|Educación gratuita|GB|en|Cursos abiertos de The Open University.|universidad aprendizaje
OpenClassrooms|openclassrooms.com|ED|Cursos online|FR|multi|Programas formativos centrados en habilidades digitales.|trabajo programación
Alison|alison.com|ED|Cursos online|IE|multi|Cursos de formación profesional en línea.|diplomas certificado
Class Central|classcentral.com|ED|Buscadores de cursos|US|en|Buscador y agregador de cursos en línea.|directorio mooc cursos universidades
MIT OpenCourseWare|ocw.mit.edu|ED|Material universitario|US|en|Material abierto de asignaturas del MIT.|universidad ingeniería
Harvard Online|harvardonline.harvard.edu|ED|Cursos online|US|en|Formación online de Harvard.|certificados programas
Stanford Online|online.stanford.edu|ED|Cursos online|US|en|Programas y cursos de Stanford.|universidades
UNAM|unam.mx|ED|Universidades|MX|es|Universidad Nacional Autónoma de México.|carreras investigación
Universidad Nacional de Colombia|unal.edu.co|ED|Universidades|CO|es|Universidad pública colombiana.|carreras maestrías doctorados
Universidad de los Andes|uniandes.edu.co|ED|Universidades|CO|es|Universidad colombiana con programas de pregrado y posgrado.|carreras maestrías
UNED|uned.es|ED|Universidades|ES|es|Universidad Nacional de Educación a Distancia.|carreras online posgrados
Duolingo|duolingo.com|ED|Idiomas|US|multi|Aprendizaje de idiomas mediante ejercicios.|inglés francés alemán
BBC Learning English|bbc.co.uk/learningenglish|ED|Idiomas|GB|en|Recursos para aprender inglés.|idiomas
LinkedIn Learning|linkedin.com/learning|ED|Cursos online|US|multi|Formación profesional y habilidades digitales.|cursos empleo
Domestika|domestika.org|ED|Cursos online|ES|multi|Cursos de creatividad, ilustración, diseño y oficios.|arte diseño
AccountingCoach|accountingcoach.com|ED|Contabilidad|US|en|Lecciones y ejercicios de contabilidad.|contable auditoría finanzas
ACCA|accaglobal.com|ED|Contabilidad|GB|en|Recursos y cualificaciones profesionales de contabilidad.|auditoría contador certificación
AICPA & CIMA|aicpa-cima.com|ED|Contabilidad|US|en|Formación y recursos para profesionales contables.|auditoría contabilidad
Indeed|indeed.com|NE|Empleo|US|multi|Buscador de vacantes de trabajo.|empleo remoto trabajo oportunidades
LinkedIn|linkedin.com|NE|Empleo|US|multi|Red profesional y portal de vacantes.|trabajo networking
Computrabajo|computrabajo.com|NE|Empleo|ES|es|Vacantes de empleo en múltiples países de América Latina.|trabajo Colombia
Elempleo|elempleo.com|NE|Empleo|CO|es|Portal de vacantes en Colombia.|trabajo empleo
Servicio Público de Empleo|serviciodeempleo.gov.co|NE|Empleo|CO|es|Red de servicios públicos de empleo de Colombia.|vacantes
We Work Remotely|weworkremotely.com|NE|Trabajo remoto|CA|en|Vacantes de trabajo remoto en diferentes áreas.|remoto worldwide
Remote OK|remoteok.com|NE|Trabajo remoto|INT|en|Bolsa de trabajo para profesionales remotos.|remoto teletrabajo
Remotive|remotive.com|NE|Trabajo remoto|INT|en|Portal de oportunidades de trabajo remoto.|empleo teletrabajo
FlexJobs|flexjobs.com|NE|Trabajo remoto|US|en|Ofertas y recursos de trabajo flexible.|remoto empleo
Upwork|upwork.com|NE|Freelance|US|en|Marketplace de servicios profesionales independientes.|trabajo freelance contador
Fiverr|fiverr.com|NE|Freelance|IL|multi|Marketplace de servicios digitales.|freelance
Workana|workana.com|NE|Freelance|AR|multi|Plataforma de proyectos freelance para América Latina.|contabilidad trabajo remoto
Freelancer|freelancer.com|NE|Freelance|AU|multi|Proyectos de profesionales independientes.|servicios trabajo remoto
World Office|worldoffice.com.co|NE|Software contable|CO|es|Software empresarial y contable colombiano.|contabilidad nómina facturación
Siigo|siigo.com|NE|Software contable|CO|es|Soluciones de contabilidad y facturación empresarial.|contabilidad pymes
Alegra|alegra.com|NE|Software contable|CO|es|Herramientas de facturación, gestión y contabilidad.|contabilidad pymes
QuickBooks|quickbooks.intuit.com|NE|Software contable|US|multi|Software contable para empresas pequeñas.|contabilidad impuestos gestión
Xero|xero.com|NE|Software contable|NZ|en|Contabilidad y gestión financiera en la nube.|contabilidad facturas
Odoo|odoo.com|NE|Software empresarial|BE|multi|Suite de gestión empresarial con contabilidad e inventarios.|erp software
TradingView|tradingview.com|FI|Análisis de mercados|US|multi|Gráficos y herramientas de análisis financiero.|trading bolsa acciones cripto indicadores
Investing.com|investing.com|FI|Análisis de mercados|IL|multi|Noticias, cotizaciones y calendario económico.|acciones etf bolsa divisas criptomonedas
Yahoo Finance|finance.yahoo.com|FI|Análisis de mercados|US|en|Cotizaciones y noticias financieras.|acciones bolsa etf
Morningstar|morningstar.com|FI|Fondos y ETF|US|multi|Información y análisis de fondos e inversiones.|etf acciones fondos
JustETF|justetf.com|FI|Fondos y ETF|DE|multi|Buscador y comparador de ETF.|fondos etf inversión
Interactive Brokers|interactivebrokers.com|FI|Corredores de bolsa|US|multi|Intermediación para distintos mercados e instrumentos.|acciones etf broker
Trii|trii.co|FI|Corredores de bolsa|CO|es|Aplicación de inversión vinculada a mercados de América Latina.|acciones bolsa colombia
BVC|bvc.com.co|FI|Bolsas de valores|CO|es|Mercado bursátil colombiano e información de valores.|acciones bolsa
SEC EDGAR|sec.gov/edgar|FI|Información financiera|US|en|Consulta de documentos presentados ante la SEC.|estados financieros acciones empresas
CoinMarketCap|coinmarketcap.com|FI|Criptoactivos|US|multi|Datos y capitalización de criptoactivos.|criptomonedas monedas
CoinGecko|coingecko.com|FI|Criptoactivos|SG|multi|Datos de precios, mercados y criptoactivos.|crypto criptomonedas
DefiLlama|defillama.com|FI|Criptoactivos|INT|en|Datos y métricas de finanzas descentralizadas.|defi blockchain
Kickstarter|kickstarter.com|FI|Crowdfunding|US|multi|Financiación colectiva de proyectos creativos.|crowdfunding proyectos
Indiegogo|indiegogo.com|FI|Crowdfunding|US|en|Plataforma de financiación colectiva de proyectos.|crowdfunding
a2censo|a2censo.com|FI|Crowdfunding|CO|es|Financiación colaborativa de empresas colombianas.|inversiones proyectos
World Bank Data|data.worldbank.org|FI|Datos económicos|INT|multi|Indicadores económicos y sociales internacionales.|economía datos
IMF|imf.org|FI|Datos económicos|INT|multi|Información económica y financiera internacional.|macroeconomía
Banrep|banrep.gov.co|FI|Datos económicos|CO|es|Banco de la República de Colombia.|tasas inflación moneda
Reuters|reuters.com|NM|Noticias internacionales|GB|en|Agencia internacional de noticias.|actualidad periodismo
Associated Press|apnews.com|NM|Noticias internacionales|US|en|Agencia de noticias internacionales.|actualidad periodismo
BBC News|bbc.com/news|NM|Noticias internacionales|GB|en|Cobertura informativa de actualidad mundial.|periodismo
BBC Mundo|bbc.com/mundo|NM|Noticias internacionales|GB|es|Noticias internacionales en español.|actualidad periodismo
DW Español|dw.com/es|NM|Noticias internacionales|DE|es|Información internacional de Deutsche Welle.|actualidad
France 24|france24.com|NM|Noticias internacionales|FR|multi|Canal internacional de noticias y análisis.|actualidad
Al Jazeera|aljazeera.com|NM|Noticias internacionales|INT|en|Cobertura internacional de noticias.|actualidad conflictos
El País|elpais.com|NM|Prensa|ES|es|Diario de información general en español.|noticias actualidad
El Tiempo|eltiempo.com|NM|Prensa|CO|es|Diario colombiano de información general.|noticias Colombia
El Espectador|elespectador.com|NM|Prensa|CO|es|Diario colombiano de noticias y opinión.|noticias Colombia
La Silla Vacía|lasillavacia.com|NM|Política|CO|es|Periodismo y análisis político colombiano.|actualidad política
El Universal Cartagena|eluniversal.com.co|NM|Noticias locales|CO|es|Actualidad de Cartagena y Colombia.|noticias caribe bolívar
El Heraldo|elheraldo.co|NM|Noticias locales|CO|es|Noticias de Barranquilla y la región Caribe.|noticias Colombia
Clarín|clarin.com|NM|Prensa|AR|es|Diario argentino de actualidad.|noticias
La Nación|lanacion.com.ar|NM|Prensa|AR|es|Noticias y análisis de Argentina.|actualidad
El Universal México|eluniversal.com.mx|NM|Prensa|MX|es|Noticias de México y del mundo.|actualidad
The Guardian|theguardian.com|NM|Prensa|GB|en|Noticias, cultura y asuntos internacionales.|actualidad
Le Monde|lemonde.fr|NM|Prensa|FR|fr|Diario francés de información general.|noticias
Der Spiegel|spiegel.de|NM|Prensa|DE|de|Noticias y análisis en alemán.|actualidad
Google News|news.google.com|NM|Agregadores|US|multi|Agregador de fuentes de noticias.|buscador prensa
Science|science.org|CI|Revistas científicas|US|en|Investigación y comunicación científica.|papers ciencia
Nature|nature.com|CI|Revistas científicas|GB|en|Revistas e información sobre investigación científica.|papers ciencia
arXiv|arxiv.org|CI|Publicaciones abiertas|US|en|Repositorio de prepublicaciones científicas.|papers física matemáticas informática
PubMed|pubmed.ncbi.nlm.nih.gov|CI|Publicaciones abiertas|US|en|Buscador de literatura biomédica.|investigación medicina
Google Scholar|scholar.google.com|CI|Buscadores académicos|US|multi|Búsqueda de literatura académica.|papers tesis investigaciones
Semantic Scholar|semanticscholar.org|CI|Buscadores académicos|US|en|Herramienta de búsqueda de publicaciones científicas.|papers investigación
OpenAlex|openalex.org|CI|Datos científicos|US|en|Catálogo abierto de trabajos e instituciones académicas.|papers datos
DOAJ|doaj.org|CI|Publicaciones abiertas|GB|en|Directorio de revistas científicas de acceso abierto.|papers journals
SciELO|scielo.org|CI|Publicaciones abiertas|BR|multi|Biblioteca científica electrónica de acceso abierto.|investigación latinoamérica
Redalyc|redalyc.org|CI|Publicaciones abiertas|MX|multi|Red de revistas científicas de acceso abierto.|papers investigación
ResearchGate|researchgate.net|CI|Redes académicas|DE|en|Red para investigadores y publicaciones científicas.|papers
NASA|nasa.gov|CI|Astronomía y espacio|US|en|Agencia de investigación espacial de Estados Unidos.|espacio astronomía
ESA|esa.int|CI|Astronomía y espacio|INT|en|Agencia Espacial Europea.|espacio astronomía
CERN|home.cern|CI|Física|CH|en|Laboratorio europeo de física de partículas.|investigación
Smithsonian Magazine|smithsonianmag.com|CI|Divulgación|US|en|Ciencia, historia, cultura y descubrimientos.|arqueología antropología
GitHub|github.com|TI|Código abierto|US|en|Repositorios de código y colaboración en proyectos.|programación software open source
GitLab|gitlab.com|TI|Código abierto|US|en|Plataforma de desarrollo y colaboración de software.|programación repositorios
Codeberg|codeberg.org|TI|Código abierto|DE|en|Alojamiento comunitario de proyectos de software libre.|git repositorios
SourceForge|sourceforge.net|TI|Software|US|en|Directorio y distribución de software.|open source programas
Stack Overflow|stackoverflow.com|TI|Programación|US|en|Preguntas y respuestas de desarrollo de software.|programación código
MDN Web Docs|developer.mozilla.org|TI|Documentación|US|multi|Documentación para desarrollar aplicaciones web.|html css javascript
freeCodeCamp|freecodecamp.org|TI|Programación|US|multi|Recursos gratuitos para aprender programación.|cursos código
W3Schools|w3schools.com|TI|Programación|NO|en|Tutoriales de tecnologías web y lenguajes.|aprender programación
Hugging Face|huggingface.co|TI|Inteligencia artificial|US|en|Modelos y conjuntos de datos de aprendizaje automático.|ia open source modelos
Papers with Code|paperswithcode.com|TI|Inteligencia artificial|INT|en|Referencias de trabajos de IA y código asociado.|machine learning
Product Hunt|producthunt.com|TI|Descubrimiento de software|US|en|Descubrimiento de nuevos productos tecnológicos.|herramientas apps
AlternativeTo|alternativeto.net|DD|Sitios similares|SE|en|Directorio de alternativas de software y servicios.|alternativas similares aplicaciones
F-Droid|f-droid.org|TI|Aplicaciones Android|INT|multi|Catálogo de aplicaciones Android de código abierto.|software libre
XDA Developers|xda-developers.com|TI|Aplicaciones Android|US|en|Noticias y comunidad de desarrollo Android.|celulares aplicaciones
Vercel|vercel.com|TI|Hosting y despliegue|US|en|Hospedaje y herramientas para aplicaciones web.|hosting web desarrollo
Netlify|netlify.com|TI|Hosting y despliegue|US|en|Plataforma de despliegue de proyectos web.|hosting
Cloudflare|cloudflare.com|TI|Infraestructura|US|multi|Servicios de redes, infraestructura y seguridad web.|hosting internet seguridad
OWASP|owasp.org|CS|Seguridad de aplicaciones|INT|en|Proyecto abierto de seguridad de aplicaciones.|ciberseguridad hacking ético
PortSwigger Web Security Academy|portswigger.net/web-security|CS|Laboratorios|GB|en|Material y laboratorios de seguridad web.|hacking ético formación
TryHackMe|tryhackme.com|CS|Laboratorios|GB|en|Laboratorios interactivos de ciberseguridad.|hacking ético prácticas
Hack The Box|hackthebox.com|CS|Laboratorios|GB|en|Plataforma de entrenamiento en seguridad informática.|ciberseguridad hacking
CISA|cisa.gov|CS|Alertas y defensa|US|en|Agencia estadounidense de ciberseguridad e infraestructura.|vulnerabilidades alertas
NIST NVD|nvd.nist.gov|CS|Vulnerabilidades|US|en|Base de datos de vulnerabilidades informáticas.|cve seguridad
VirusTotal|virustotal.com|CS|Análisis de seguridad|ES|multi|Servicio de análisis de archivos y direcciones web.|malware antivirus
Have I Been Pwned|haveibeenpwned.com|CS|Privacidad|AU|en|Consulta de cuentas presentes en filtraciones conocidas.|seguridad contraseñas
KrebsOnSecurity|krebsonsecurity.com|CS|Noticias de seguridad|US|en|Periodismo especializado en seguridad informática.|ciber crimen noticias
Proton|proton.me|CS|Privacidad|CH|multi|Herramientas digitales centradas en privacidad.|vpn correo seguridad
Privacy Guides|privacyguides.org|CS|Privacidad|INT|en|Recomendaciones de herramientas de privacidad digital.|navegadores vpn
FotMob|fotmob.com|DE|Resultados y estadísticas|NO|multi|Resultados y estadísticas de fútbol.|fútbol partidos ligas
Flashscore|flashscore.com|DE|Resultados y estadísticas|CZ|multi|Resultados deportivos y estadísticas.|fútbol tenis nba
Sofascore|sofascore.com|DE|Resultados y estadísticas|HR|multi|Resultados en directo y estadísticas deportivas.|fútbol tenis baloncesto
FBref|fbref.com|DE|Estadísticas de fútbol|US|multi|Estadísticas históricas de equipos y jugadores.|fútbol datos
Transfermarkt|transfermarkt.com|DE|Fichajes|DE|multi|Información de jugadores, clubes y mercado de fichajes.|fútbol valores
Football-Data|football-data.co.uk|DE|Estadísticas de fútbol|GB|en|Datos históricos de resultados y cuotas de fútbol.|csv estadísticas
FootyStats|footystats.org|DE|Estadísticas de fútbol|GB|multi|Estadísticas de equipos, ligas y mercados de fútbol.|fútbol goles corners btts
Betinum|betinum.com|DE|Estadísticas de fútbol|INT|en|Información y estadísticas para el análisis de partidos.|fútbol goles corners
WorldFootball|worldfootball.net|DE|Fútbol|DE|en|Información de competiciones y jugadores de fútbol.|ligas resultados
FIFA|fifa.com|DE|Federaciones|CH|multi|Federación internacional de fútbol.|mundial fútbol
UEFA|uefa.com|DE|Federaciones|CH|multi|Competiciones europeas de fútbol.|champions league
DIMAYOR|dimayor.com.co|DE|Ligas|CO|es|Organización de campeonatos profesionales colombianos.|fútbol Colombia
ESPN|espn.com|DE|Noticias deportivas|US|multi|Noticias, resultados y cobertura deportiva.|fútbol nba nfl
Marca|marca.com|DE|Noticias deportivas|ES|es|Diario deportivo de España.|fútbol fichajes
AS|as.com|DE|Noticias deportivas|ES|es|Noticias de fútbol y otros deportes.|fútbol fichajes
NBA|nba.com|DE|Baloncesto|US|en|Liga profesional de baloncesto estadounidense.|nba estadísticas
ATP Tour|atptour.com|DE|Tenis|INT|multi|Información oficial del circuito ATP.|tenis ranking
Baseball Reference|baseball-reference.com|DE|Béisbol|US|en|Estadísticas históricas de béisbol.|mlb estadísticas
Spotify|spotify.com|MR|Streaming musical|SE|multi|Servicio de música y pódcasts.|canciones artistas
Deezer|deezer.com|MR|Streaming musical|FR|multi|Servicio de música en línea.|canciones artistas
Qobuz|qobuz.com|MR|Streaming musical|FR|multi|Streaming y descargas musicales.|música audio
Bandcamp|bandcamp.com|MR|Descubrimiento musical|US|en|Descubrimiento y apoyo de artistas independientes.|música álbumes
Discogs|discogs.com|MR|Discografías|US|multi|Base de datos de publicaciones musicales y discos.|salsa vinilos artistas
MusicBrainz|musicbrainz.org|MR|Discografías|INT|en|Enciclopedia musical abierta de artistas y obras.|música datos artistas
AllMusic|allmusic.com|MR|Descubrimiento musical|US|en|Guías de música, artistas, géneros y álbumes.|salsa música
Last.fm|last.fm|MR|Descubrimiento musical|GB|multi|Recomendaciones y estadísticas de escucha musical.|artistas similares canciones
Radio Garden|radio.garden|MR|Directorios de radio|NL|multi|Explorador de emisoras mediante un mapa mundial.|emisoras radios música salsa
myTuner Radio|mytuner-radio.com|MR|Directorios de radio|PT|multi|Catálogo internacional de emisoras de radio.|emisoras radio online
TuneIn|tunein.com|MR|Directorios de radio|US|multi|Radios en vivo y contenido de audio.|emisoras
Radio Browser|radio-browser.info|MR|Directorios de radio|INT|en|Base abierta y comunitaria de emisoras de radio.|emisoras datos api
Internet Archive|archive.org|CH|Archivos digitales|US|en|Archivo digital de libros, páginas y otros materiales.|historia biblioteca documentos
Europeana|europeana.eu|CH|Patrimonio digital|INT|multi|Colecciones digitales de patrimonio cultural europeo.|museos historia arte
Library of Congress|loc.gov|CH|Bibliotecas|US|en|Biblioteca nacional estadounidense y colecciones digitales.|documentos historia
Biblioteca Nacional de Colombia|bibliotecanacional.gov.co|CH|Bibliotecas|CO|es|Patrimonio bibliográfico y documental colombiano.|historia cultura
Biblioteca Virtual Miguel de Cervantes|cervantesvirtual.com|CH|Bibliotecas|ES|es|Biblioteca digital de literatura y cultura hispánica.|libros historia
British Museum|britishmuseum.org|CH|Museos|GB|en|Colecciones de culturas y civilizaciones del mundo.|arqueología historia
Met Museum|metmuseum.org|CH|Museos|US|en|Museo y colecciones de arte.|arte cultura historia
Museo del Oro|banrepcultural.org|CH|Museos|CO|es|Red cultural del Banco de la República y colecciones históricas.|arqueología cultura
World History Encyclopedia|worldhistory.org|CH|Historia|GB|multi|Enciclopedia digital de historia mundial.|civilizaciones arqueología
Pleiades|pleiades.stoa.org|CH|Historia|INT|en|Diccionario geográfico de lugares antiguos.|arqueología datos
DIAN|dian.gov.co|GD|Impuestos|CO|es|Dirección de Impuestos y Aduanas Nacionales.|renta iva estatuto aduanas
Función Pública|funcionpublica.gov.co|GD|Legislación|CO|es|Información sobre administración pública y normas colombianas.|empleo público leyes
SUIN Juriscol|suin-juriscol.gov.co|GD|Legislación|CO|es|Sistema de información normativa colombiana.|leyes decretos normativa
Corte Constitucional|corteconstitucional.gov.co|GD|Jurisprudencia|CO|es|Jurisprudencia y decisiones constitucionales de Colombia.|sentencias derecho
Rama Judicial|ramajudicial.gov.co|GD|Justicia|CO|es|Servicios e información de la justicia colombiana.|procesos consultas
SECOP|colombiacompra.gov.co|GD|Contratación pública|CO|es|Información y herramientas de compra pública colombiana.|contratos licitaciones
CNSC|cnsc.gov.co|GD|Empleo público|CO|es|Comisión Nacional del Servicio Civil.|convocatorias empleo concurso
BOE|boe.es|GD|Legislación|ES|es|Boletín Oficial del Estado español.|leyes normativa
EUR-Lex|eur-lex.europa.eu|GD|Legislación|INT|multi|Acceso al derecho de la Unión Europea.|legislación normativa
IRS|irs.gov|GD|Impuestos|US|multi|Servicio de impuestos internos de Estados Unidos.|tax impuestos contabilidad
OMS|who.int|SB|Organizaciones sanitarias|INT|multi|Información y recursos internacionales de salud pública.|salud medicina
MedlinePlus|medlineplus.gov|SB|Información médica|US|multi|Información médica para pacientes y familias.|enfermedades salud
Mayo Clinic|mayoclinic.org|SB|Información médica|US|multi|Información de salud y enfermedades.|medicina
CDC|cdc.gov|SB|Salud pública|US|en|Información sanitaria y prevención de enfermedades.|salud pública
Ministerio de Salud Colombia|minsalud.gov.co|SB|Salud pública|CO|es|Información oficial del sistema sanitario colombiano.|salud colombia
Cochrane|cochrane.org|SB|Investigación médica|INT|multi|Revisiones de evidencia en salud.|medicina investigación
NHS|nhs.uk|SB|Información médica|GB|en|Servicios e información sanitaria británicos.|salud
OpenStreetMap|openstreetmap.org|VG|Mapas|INT|multi|Mapa mundial abierto y colaborativo.|geografía cartografía
Google Maps|maps.google.com|VG|Mapas|US|multi|Mapas, rutas, lugares y navegación.|geografía turismo
GeoNames|geonames.org|VG|Datos geográficos|CH|en|Base de datos de lugares y nombres geográficos.|geografía países ciudades
Wikivoyage|wikivoyage.org|VG|Guías de viaje|INT|multi|Guía colaborativa de viajes.|turismo países ciudades
Skyscanner|skyscanner.net|VG|Vuelos|GB|multi|Comparación de opciones de vuelos.|viaje transporte
Rome2Rio|rome2rio.com|VG|Transporte|AU|multi|Planificación de desplazamientos entre lugares.|rutas viajes
Booking.com|booking.com|VG|Alojamientos|NL|multi|Búsqueda de alojamientos y servicios de viaje.|hoteles turismo
Colombia Travel|colombia.travel|VG|Turismo|CO|multi|Portal turístico oficial de Colombia.|viajes destinos
Mercado Libre|mercadolibre.com|CC|Marketplace|AR|es|Mercado electrónico de productos en América Latina.|compras ventas comercio
Amazon|amazon.com|CC|Marketplace|US|multi|Comercio electrónico de productos.|compras marketplace
eBay|ebay.com|CC|Marketplace|US|multi|Marketplace y subastas de productos.|compras venta
Etsy|etsy.com|CC|Artesanías|US|multi|Productos artesanales, creativos y vintage.|compras diseño
Alibaba|alibaba.com|CC|Comercio mayorista|CN|multi|Marketplace internacional entre empresas.|mayoristas proveedores
AliExpress|aliexpress.com|CC|Marketplace|CN|multi|Mercado internacional de comercio electrónico.|compras
Falabella|falabella.com|CC|Comercio minorista|CL|es|Portal de productos de comercio minorista.|compras
Éxito|exito.com|CC|Comercio minorista|CO|es|Comercio electrónico de productos y supermercado.|compras colombia
Behance|behance.net|DC|Portafolios|US|multi|Portafolios de profesionales creativos.|diseño arte fotografía
Dribbble|dribbble.com|DC|Portafolios|US|en|Comunidad y portafolios de diseño.|diseño ui
Unsplash|unsplash.com|DC|Fotografía|CA|multi|Biblioteca de imágenes fotográficas.|fotos diseño
Pexels|pexels.com|DC|Fotografía|DE|multi|Biblioteca de fotos y vídeos.|recursos imágenes
Pixabay|pixabay.com|DC|Fotografía|DE|multi|Recursos visuales y multimedia.|imágenes diseño
Canva|canva.com|DC|Diseño|AU|multi|Herramienta de creación y diseño gráfico.|presentaciones diseño
Figma|figma.com|DC|Diseño|US|en|Herramienta de diseño colaborativo de interfaces.|ui prototipos
Font Squirrel|fontsquirrel.com|DC|Tipografía|US|en|Directorio de tipografías y fuentes.|diseño fuentes
FAO|fao.org|AM|Agricultura|INT|multi|Información sobre agricultura, alimentación y nutrición.|alimentos agricultura
AGROSAVIA|agrosavia.co|AM|Agricultura|CO|es|Investigación agropecuaria en Colombia.|agricultura campo
ICA|ica.gov.co|AM|Agricultura|CO|es|Información sobre sanidad agropecuaria colombiana.|agricultura ganadería
IDEAM|ideam.gov.co|AM|Clima y medioambiente|CO|es|Datos de hidrología, meteorología y estudios ambientales.|clima agua
Global Forest Watch|globalforestwatch.org|AM|Conservación|INT|multi|Monitoreo de bosques y cobertura forestal.|medio ambiente mapas
iNaturalist|inaturalist.org|AM|Biodiversidad|INT|multi|Observaciones colaborativas de biodiversidad.|naturaleza especies
GBIF|gbif.org|AM|Biodiversidad|DK|multi|Datos abiertos de biodiversidad.|especies investigación
Our World in Data|ourworldindata.org|DD|Estadísticas|GB|en|Datos y gráficos sobre tendencias globales.|estadísticas indicadores
Wikidata|wikidata.org|DD|Datos abiertos|INT|multi|Base de conocimiento estructurado y colaborativo.|datos entidades
Wikipedia|wikipedia.org|DD|Enciclopedias|INT|multi|Enciclopedia colaborativa en múltiples idiomas.|conocimiento búsqueda
Similarweb|similarweb.com|DD|Sitios similares|IL|multi|Análisis de tráfico web y comparación de sitios.|competidores páginas similares
Curlie|curlie.org|DD|Directorios web|INT|multi|Directorio de sitios web organizado por temas.|buscador directorio páginas
DANE|dane.gov.co|DD|Estadísticas|CO|es|Departamento Administrativo Nacional de Estadística.|datos censos población
Datos Abiertos Colombia|datos.gov.co|DD|Datos abiertos|CO|es|Catálogo colombiano de datos abiertos gubernamentales.|dataset datos
Data.gov|data.gov|DD|Datos abiertos|US|en|Catálogo de datos públicos estadounidenses.|dataset estadística
Eurostat|ec.europa.eu/eurostat|DD|Estadísticas|INT|multi|Estadísticas oficiales europeas.|datos economía
IMDb|imdb.com|EN|Cine y series|US|multi|Información sobre películas, series y profesionales del cine.|películas televisión
Letterboxd|letterboxd.com|EN|Cine y series|NZ|en|Comunidad de descubrimiento y reseñas de películas.|cine
YouTube|youtube.com|EN|Vídeos|US|multi|Plataforma de publicación y descubrimiento de vídeos.|música video
Vimeo|vimeo.com|EN|Vídeos|US|multi|Plataforma de vídeo para creadores.|video
Goodreads|goodreads.com|EN|Libros|US|en|Reseñas, listas y descubrimiento de libros.|lectura literatura
Project Gutenberg|gutenberg.org|EN|Libros|US|multi|Biblioteca de libros de acceso libre.|ebooks clásicos
Reddit|reddit.com|RC|Foros|US|multi|Comunidades de discusión por intereses.|foros temas
Stack Exchange|stackexchange.com|RC|Preguntas y respuestas|US|en|Red de comunidades especializadas de preguntas y respuestas.|foros aprendizaje
Quora|quora.com|RC|Preguntas y respuestas|US|multi|Comunidad de preguntas y respuestas.|foros conocimiento
Mastodon|joinmastodon.org|RC|Redes sociales|DE|multi|Red social federada y descentralizada.|comunidades
Bluesky|bsky.app|RC|Redes sociales|US|multi|Red social de publicaciones y comunidades.|noticias cuentas
X|x.com|RC|Redes sociales|US|multi|Red social de publicaciones y conversaciones.|hilos cuentas
Notion|notion.so|PR|Organización|US|multi|Herramienta de notas, bases de datos y colaboración.|productividad proyectos
Trello|trello.com|PR|Organización|US|multi|Gestión visual de tareas y proyectos.|kanban productividad
Todoist|todoist.com|PR|Organización|INT|multi|Gestión de tareas y recordatorios.|productividad
Obsidian|obsidian.md|PR|Notas|CA|en|Aplicación de notas y gestión de conocimiento personal.|productividad markdown
LibreOffice|libreoffice.org|PR|Oficina|DE|multi|Suite ofimática de código abierto.|documentos hojas cálculo
Google Workspace|workspace.google.com|PR|Oficina|US|multi|Herramientas colaborativas de oficina y correo.|documentos hojas cálculo
Zoho|zoho.com|PR|Oficina|IN|multi|Suite de productividad y herramientas empresariales.|correo crm oficina
`.trim();
window.COUNTRIES.CZ="Chequia";window.COUNTRIES.HR="Croacia";
