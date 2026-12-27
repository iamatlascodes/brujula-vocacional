/* Cuestionarios. Intereses: marcadores RIASEC de dominio público (Liao, Armstrong y Rounds, 2008).
   Personalidad: Mini-IPIP de dominio público (Donnellan et al., 2006). Traducción propia al español.
   Áreas, habilidades, condiciones y vida: preguntas propias sobre las variables de O*NET 31.1. */
const TYPES = [
  { k:'R', n:'Práctico', v:'construir', f:'construir y arreglar', d:'Te atrae lo tangible: herramientas, máquinas, materiales, naturaleza. Prefieres hacer a hablar de hacer.' },
  { k:'I', n:'Investigador', v:'investigar', f:'investigar y entender', d:'Necesitas saber por qué ocurren las cosas. Te motivan los problemas difíciles y las respuestas bien probadas.' },
  { k:'A', n:'Artístico', v:'crear', f:'crear y expresar', d:'Buscas dar forma a ideas propias. Te ahoga lo repetido y te impulsa tener margen para imaginar.' },
  { k:'S', n:'Social', v:'ayudar', f:'ayudar y enseñar', d:'Las personas son el centro. Disfrutas cuando alguien mejora, aprende o se siente acompañado gracias a ti.' },
  { k:'E', n:'Emprendedor', v:'liderar', f:'liderar y convencer', d:'Te mueve poner cosas en marcha, convencer y asumir riesgos. Llevas bien decidir y dar la cara.' },
  { k:'C', n:'Organizador', v:'organizar', f:'organizar y dar orden', d:'Te da tranquilidad lo claro y bien hecho. Eres quien consigue que todo cuadre y no se pierda nada.' },
];
const INTERESTS = [
  ['Comprobar la calidad de unas piezas antes de enviarlas','Colocar ladrillos o azulejos','Trabajar en una plataforma petrolífera en el mar','Montar componentes electrónicos','Manejar una máquina de pulir en una fábrica','Arreglar un grifo roto','Montar productos en una fábrica','Instalar suelos en casas'],
  ['Estudiar la estructura del cuerpo humano','Estudiar el comportamiento de los animales','Investigar sobre plantas o animales','Desarrollar un nuevo tratamiento médico','Hacer investigación biológica','Estudiar ballenas y otras especies marinas','Trabajar en un laboratorio de biología','Hacer un mapa del fondo del océano'],
  ['Dirigir un coro','Dirigir una obra de teatro','Diseñar ilustraciones para revistas','Escribir una canción','Escribir libros u obras de teatro','Tocar un instrumento musical','Hacer escenas de acción en cine o televisión','Diseñar decorados de teatro'],
  ['Orientar a personas sobre su futuro profesional','Hacer voluntariado en una ONG','Ayudar a personas con problemas de drogas o alcohol','Enseñar a alguien una rutina de ejercicios','Ayudar a personas con problemas familiares','Cuidar de las actividades de niños en un campamento','Enseñar a leer a niños','Ayudar a personas mayores en su día a día'],
  ['Vender franquicias de restaurantes','Vender en unos grandes almacenes','Gestionar un hotel','Llevar un salón de belleza o una peluquería','Dirigir un departamento de una gran empresa','Gestionar una tienda de ropa','Vender casas','Llevar una juguetería'],
  ['Preparar las nóminas de una oficina','Hacer inventario con un dispositivo portátil','Usar un programa para generar facturas','Mantener al día los expedientes del personal','Calcular y registrar datos numéricos','Hacer cuentas con una calculadora','Gestionar operaciones bancarias de clientes','Llevar el registro de envíos y recepciones'],
];
/* nombre en O*NET, etiqueta corta, texto */
const AREAS = [
  ['Mechanics/Electronics','Mecánica y electrónica','Montar, reparar o entender máquinas y aparatos'],
  ['Construction/Woodwork','Construcción y madera','Construir casas, muebles o estructuras'],
  ['Transportation/Machine Operation','Conducción y maquinaria','Conducir vehículos, barcos, aviones o maquinaria'],
  ['Physical/Manual Labor','Trabajo manual','Trabajar con el cuerpo y las manos'],
  ['Protective Service','Protección','Proteger a la gente: policía, bomberos, rescate'],
  ['Agriculture','Agricultura','Cultivar o criar ganado'],
  ['Nature/Outdoors','Naturaleza','Trabajar en montes, mares o parques'],
  ['Animal Service','Animales','Cuidar o adiestrar animales'],
  ['Athletics','Deporte','Practicar, entrenar o enseñar deporte'],
  ['Engineering','Ingeniería','Diseñar soluciones técnicas, puentes o motores'],
  ['Physical Science','Física, química y Tierra','Entender la materia, el universo o el clima'],
  ['Life Science','Biología','Investigar los seres vivos'],
  ['Medical Science','Medicina','Diagnosticar y tratar enfermedades'],
  ['Social Science','Sociedad y mente','Estudiar cómo piensa y se comporta la gente'],
  ['Humanities','Humanidades','Historia, filosofía, lenguas y culturas'],
  ['Mathematics/Statistics','Matemáticas y datos','Resolver problemas con números y datos'],
  ['Information Technology','Informática','Programar, administrar sistemas o crear tecnología'],
  ['Visual Arts','Artes visuales','Dibujar, pintar, esculpir o fotografiar'],
  ['Applied Arts and Design','Diseño','Diseñar objetos, espacios, ropa o pantallas'],
  ['Performing Arts','Artes escénicas','Actuar, bailar o dirigir un espectáculo'],
  ['Music','Música','Tocar, cantar, componer o producir'],
  ['Creative Writing','Escritura','Escribir historias, guiones o artículos'],
  ['Media','Medios','Hacer vídeos, radio, prensa o pódcast'],
  ['Culinary Art','Cocina','Cocinar y crear platos'],
  ['Teaching/Education','Enseñanza','Enseñar y ver progresar a otras personas'],
  ['Social Service','Acción social','Apoyar a personas en situaciones difíciles'],
  ['Health Care Service','Cuidados de salud','Cuidar directamente de pacientes'],
  ['Religious Activities','Vida espiritual','Acompañar la vida religiosa o espiritual'],
  ['Personal Service','Atención personal','Peinar, atender, servir o acompañar a clientes'],
  ['Professional Advising','Asesoramiento','Aconsejar a otros como especialista'],
  ['Business Initiatives','Emprender','Crear y hacer crecer un negocio'],
  ['Sales','Ventas','Vender y tratar con clientes'],
  ['Marketing/Advertising','Marketing y publicidad','Dar a conocer productos o ideas'],
  ['Finance','Finanzas','Invertir y manejar dinero'],
  ['Accounting','Contabilidad','Llevar cuentas y revisar que cuadren'],
  ['Human Resources','Recursos humanos','Seleccionar y cuidar a los equipos'],
  ['Office Work','Administración','Gestionar documentos, citas y trámites'],
  ['Management/Administration','Dirección','Dirigir equipos y organizaciones'],
  ['Public Speaking','Hablar en público','Dar charlas, presentar o debatir'],
  ['Politics','Política','Influir en decisiones públicas'],
  ['Law','Derecho','Defender, juzgar o interpretar leyes'],
];
const BIG = ['Extraversión','Amabilidad','Responsabilidad','Estabilidad emocional','Apertura e imaginación'];
/* [rasgo, signo, texto] */
const PERSONALITY = [
  [0,1,'Soy el alma de la fiesta'],[1,1,'Comprendo y comparto lo que sienten los demás'],[2,1,'Hago enseguida las tareas pendientes'],[3,-1,'Cambio de humor con frecuencia'],[4,1,'Tengo mucha imaginación'],
  [0,-1,'Hablo poco'],[1,-1,'La gente no me interesa demasiado'],[2,-1,'A menudo olvido dejar las cosas en su sitio'],[3,1,'Me siento en calma casi siempre'],[4,-1,'No me interesan las ideas abstractas'],
  [0,1,'En las fiestas hablo con mucha gente distinta'],[1,1,'Noto las emociones de los demás como si fueran mías'],[2,1,'Me gusta el orden'],[3,-1,'Me disgusto con facilidad'],[4,-1,'Me cuesta entender ideas abstractas'],
  [0,-1,'Prefiero quedarme en segundo plano'],[1,-1,'Los problemas de los demás no me interesan'],[2,-1,'Suelo dejarlo todo desordenado'],[3,1,'Rara vez me siento triste'],[4,-1,'No tengo buena imaginación'],
];
const SKILLS = [
  ['Números','Trabajar con números y resolver problemas matemáticos'],['Análisis','Descomponer un problema complejo y encontrarle solución'],['Ciencia','Entender física, química o biología'],['Tecnología','Programar o aprender rápido herramientas informáticas'],['Escritura','Escribir textos claros y comprender los difíciles'],
  ['Expresión oral','Explicarme bien hablando'],['Empatía','Darme cuenta de cómo está alguien y saber escucharle'],['Enseñar','Enseñar algo hasta que la otra persona lo entiende'],['Persuasión','Convencer y negociar'],['Liderazgo','Coordinar a un grupo y repartir tareas'],
  ['Dinero','Administrar un presupuesto'],['Planificación','Organizar mi tiempo y decidir qué va primero'],['Atención al detalle','Detectar errores pequeños y ordenar información'],['Creatividad','Tener ideas originales'],['Visión espacial','Imaginar objetos en 3D, leer planos o dibujar'],
  ['Reparar','Averiguar por qué falla algo y arreglarlo'],['Manos precisas','Hacer trabajos finos con las manos'],['Forma física','Aguantar esfuerzo físico'],['Reflejos','Reaccionar rápido y con sangre fría'],['Idiomas','Aprender y usar otros idiomas'],
];
/* [nombre, polo negativo, polo positivo] sobre las 12 condiciones de data.js */
const CONDITIONS = [
  ['Lugar','En interior','Al aire libre'],['Movimiento','Trabajo sentado','De pie y en movimiento'],['Público','Poco trato con público','Mucho trato con público'],['Equipo','Sobre todo por mi cuenta','Siempre en equipo'],
  ['Repetición','Cada día distinto','Tareas conocidas y repetidas'],['Presión','Ritmo tranquilo','Decisiones urgentes e importantes'],['Responsabilidad','Responder solo de mi trabajo','Responder del trabajo de otros'],['Libertad','Instrucciones claras','Libertad para decidir'],
  ['Conflicto','Lejos de los conflictos','Con conflictos que resolver'],['Exposición','No hablar ante grupos','Hablar ante grupos a menudo'],['Competencia','Ambiente cooperativo','Ambiente competitivo'],['Entorno','Limpio y sin riesgos','Con máquinas, suciedad o algo de riesgo'],
];
const LIFE = [
  ['inc','Ganar mucho dinero'],['sta','Tener un empleo estable'],['reg','Horario regular, sin noches ni fines de semana'],['fre','Tener tiempo libre y jornadas moderadas'],['rem','Trabajar desde casa o desde donde quiera'],['aut','Ser mi propio jefe'],
  ['tra','Viajar por trabajo'],['hel','Ayudar directamente a otras personas'],['cre','Crear cosas propias'],['lea','Seguir aprendiendo siempre'],['lid','Tener influencia y reconocimiento'],['nat','Estar cerca de la naturaleza o los animales'],
];
const RED = [
  ['nig','Noches o turnos'],['trv','Viajar a menudo'],['dis','Contacto con enfermedades o sangre'],['hei','Trabajar en alturas'],['phy','Mucho esfuerzo físico'],['wea','Estar a la intemperie'],['sit','Estar sentado todo el día'],['spk','Hablar en público'],['sel','Tener que vender'],['agg','Personas violentas o agresivas'],['dan','Máquinas o sustancias peligrosas'],['uns','Ingresos inestables'],
];
const LEVELS = ['Empezar a trabajar con poca formación','FP de grado medio o cursos (hasta 2 años)','FP de grado superior (unos 2 a 4 años)','Un grado universitario (4 años)','Grado y máster u oposición (5 a 7 años)','Lo que haga falta, incluidos doctorado o residencia'];
