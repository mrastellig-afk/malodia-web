// Datos editables de Malodia. Para cambiar un precio, editá el número en "precio".
var WHATSAPP = "5491144141242";
var ENVIO_GRATIS_DESDE = 85000;
var RECARGO_LINK = 0.10;

var CATEGORIAS = [
  { id: "frutas", img: "frutas-4", nombre: "Frutas", color: "#E3202F" },
  { id: "mix", img: "mix-3", nombre: "Mix de frutas", color: "#B01890" },
  { id: "pulpas", img: "pulpas-5", nombre: "Pulpas", color: "#D0262E" },
  { id: "verduras", img: "verduras-9", nombre: "Verduras", color: "#2E7D1E" },
  { id: "caserito", img: "caserito-4", nombre: "Caserito", color: "#E8641B" },
  { id: "tentaciones", img: "tentaciones-4", nombre: "Tentaciones", color: "#6E2A7C" }
];

// destacado: true muestra el producto en "Productos destacados".
// unidad: lo que trae cada unidad que se suma al carrito
var PRODUCTOS = [
  { id: "arandanos", destacado: true, cat: "frutas", nombre: "Arándanos", unidad: "1 kg", precio: 10600, img: "frutas-1" },
  { id: "arandanos-xxl", cat: "frutas", nombre: "Arándanos XXL", unidad: "1 kg", precio: 10800, img: "frutas-2" },
  { id: "frutilla", cat: "frutas", nombre: "Frutilla", unidad: "1 kg", precio: 6800, img: "frutas-3" },
  { id: "frambuesas-enteras", destacado: true, cat: "frutas", nombre: "Frambuesas enteras", unidad: "500 g", precio: 11900, img: "frutas-4" },
  { id: "frambuesas-partidas", cat: "frutas", nombre: "Frambuesas partidas", unidad: "1 kg", precio: 13900, img: "frutas-5" },
  { id: "mango", destacado: true, cat: "frutas", nombre: "Mango en cubos", unidad: "1 kg", precio: 8600, img: "frutas-6" },
  { id: "arilos-granada", cat: "frutas", nombre: "Arilos de granada", unidad: "1 kg", precio: 7200, img: "frutas-7" },
  { id: "moras", cat: "frutas", nombre: "Moras", unidad: "1 kg", precio: 11000, img: "frutas-8" },
  { id: "anana", cat: "frutas", nombre: "Ananá en cubos", unidad: "1 kg", precio: 14500, img: "frutas-9" },
  { id: "lima", cat: "frutas", nombre: "Lima en rodajas", unidad: "1 kg", precio: 3100, img: "frutas-10" },
  { id: "limon", cat: "frutas", nombre: "Limón en rodajas", unidad: "1 kg", precio: 2400, img: "frutas-11" },
  { id: "durazno-cubos", cat: "frutas", nombre: "Durazno en cubos", unidad: "1 kg", precio: 7000, img: "frutas-12" },
  { id: "durazno-rodajas", cat: "frutas", nombre: "Durazno en rodajas", unidad: "1 kg", precio: 8000, img: "frutas-13" },
  { id: "melon", cat: "frutas", nombre: "Melón", unidad: "1 kg", precio: 10300, img: "frutas-14" },
  { id: "kiwi", cat: "frutas", nombre: "Kiwi", unidad: "1 kg", precio: 13500, img: "frutas-15" },
  { id: "cerezas", cat: "frutas", nombre: "Cerezas", unidad: "1 kg", precio: 11300, img: "frutas-16" },
  { id: "palta-mitades", destacado: true, cat: "frutas", nombre: "Palta Hass en mitades", unidad: "500 g", precio: 6700, img: "frutas-17", desc: "10 a 12 mitades, sin carozo ni cáscara" },
  { id: "tuna", cat: "frutas", nombre: "Tuna en rodajas", unidad: "1 kg", precio: 2200, img: "frutas-18" },
  { id: "pitaya", cat: "frutas", nombre: "Pitaya", unidad: "500 g", precio: 10000, img: "frutas-19" },

  { id: "mix-bosque", cat: "mix", nombre: "Mix del bosque", unidad: "1 kg", precio: 15400, img: "mix-1", desc: "Frambuesas, arándanos y moras" },
  { id: "mix-premium", destacado: true, cat: "mix", nombre: "Mix premium", unidad: "1 kg", precio: 13600, img: "mix-2", desc: "Frambuesas, arándanos, moras y frutillas" },
  { id: "mix-berries", cat: "mix", nombre: "Mix berries", unidad: "1 kg", precio: 9900, img: "mix-3", desc: "Frutillas, moras y arándanos" },
  { id: "ecomix", cat: "mix", nombre: "Ecomix", unidad: "1 kg", precio: 7200, img: "mix-4", desc: "Frutillas, moras y arándanos" },

  { id: "pulpa-granada", cat: "pulpas", nombre: "Pulpa de granada", unidad: "1 kg", precio: 3800, img: "pulpas-1" },
  { id: "maracuya-sin", cat: "pulpas", nombre: "Maracuyá sin semillas", unidad: "1 kg", precio: 11400, img: "pulpas-2" },
  { id: "maracuya-con", cat: "pulpas", nombre: "Maracuyá con semillas", unidad: "1 kg", precio: 10400, img: "pulpas-3" },
  { id: "pulpa-palta", cat: "pulpas", nombre: "Pulpa de palta", unidad: "500 g", precio: 6500, img: "pulpas-4" },
  { id: "acai", destacado: true, cat: "pulpas", nombre: "Açaí", unidad: "500 g", precio: 9200, img: "pulpas-5" },

  { id: "arvejas", cat: "verduras", nombre: "Arvejas", unidad: "1 kg", precio: 8200, img: "verduras-1" },
  { id: "brocoli", cat: "verduras", nombre: "Brócoli", unidad: "1 kg", precio: 7800, img: "verduras-2" },
  { id: "cebolla", cat: "verduras", nombre: "Cebolla en cubos", unidad: "1 kg", precio: 5800, img: "verduras-3" },
  { id: "choclo", cat: "verduras", nombre: "Choclo en granos", unidad: "1 kg", precio: 7900, img: "verduras-4" },
  { id: "espinaca", cat: "verduras", nombre: "Espinaca", unidad: "1 kg", precio: 7400, img: "verduras-5" },
  { id: "morron", cat: "verduras", nombre: "Morrón en cubos", unidad: "1 kg", precio: 8000, img: "verduras-6" },
  { id: "zanahoria", cat: "verduras", nombre: "Zanahoria en cubos chiquitos", unidad: "1 kg", precio: 6700, img: "verduras-7" },
  { id: "zapallo", cat: "verduras", nombre: "Zapallo en cubos", unidad: "1 kg", precio: 6700, img: "verduras-8" },
  { id: "mix-primavera", destacado: true, cat: "verduras", nombre: "Mix primavera", unidad: "1 kg", precio: 8600, img: "verduras-9", desc: "Choclo, zanahoria y arvejas" },

  { id: "pancake-banana", cat: "caserito", nombre: "Pancake de banana", unidad: "pack x 6", precio: 8000, img: "caserito-1" },
  { id: "pancake-manzana", cat: "caserito", nombre: "Pancake de manzana y canela", unidad: "pack x 6", precio: 8200, img: "caserito-2" },
  { id: "scon-queso", cat: "caserito", nombre: "Scon de queso", unidad: "12 unidades", precio: 9900, img: "caserito-3" },
  { id: "chipa", cat: "caserito", nombre: "Chipá", unidad: "12 unidades", precio: 13500, img: "caserito-4" },
  { id: "pizza-espinaca", cat: "caserito", nombre: "Pizza individual, masa de espinaca", unidad: "unidad", precio: 7700, img: "caserito-5" },
  { id: "pizza-zanahoria", cat: "caserito", nombre: "Pizza individual, masa de zanahoria", unidad: "unidad", precio: 7700, img: "caserito-6" },
  { id: "pizza-remolacha", cat: "caserito", nombre: "Pizza individual, masa de remolacha", unidad: "unidad", precio: 7700, img: "caserito-7" },
  { id: "tarta-zapallito", cat: "caserito", nombre: "Tarta integral de zapallito", unidad: "unidad", precio: 7800, img: "caserito-8" },
  { id: "tarta-calabaza", cat: "caserito", nombre: "Tarta integral de calabaza", unidad: "unidad", precio: 8500, img: "caserito-9" },
  { id: "tarta-vegetales", cat: "caserito", nombre: "Tarta integral de vegetales", unidad: "unidad", precio: 8500, img: "caserito-10" },

  { id: "t-frambuesas", destacado: true, cat: "tentaciones", nombre: "Frambuesas bañadas", unidad: "120 g", precio: 6500, img: "tentaciones-1", desc: "Chocolate blanco y con leche" },
  { id: "t-arandanos", cat: "tentaciones", nombre: "Arándanos bañados", unidad: "120 g", precio: 6500, img: "tentaciones-2", desc: "Chocolate blanco y con leche" },
  { id: "t-cerezas", cat: "tentaciones", nombre: "Cerezas bañadas", unidad: "120 g", precio: 6500, img: "tentaciones-3", desc: "Chocolate blanco y semiamargo" },
  { id: "t-berries", cat: "tentaciones", nombre: "Mix de berries bañados", unidad: "150 g", precio: 6500, img: "tentaciones-4", desc: "Chocolate blanco, con leche y semiamargo" }
];

var ZONAS_CABA = {
  "Agronomía": 4300, "Almagro": 4600, "Balvanera": 4800, "Barracas": 5000, "Belgrano": 4600, "Boedo": 4800,
  "Caballito": 4500, "Chacarita": 4500, "Coghlan": 4500, "Colegiales": 4500, "Constitución": 5000, "Flores": 4300,
  "Floresta": 4300, "La Boca": 5000, "Liniers": 4500, "Lugano": 4800, "Mataderos": 4600, "Monserrat": 4800,
  "Monte Castro": 4300, "Nueva Pompeya": 5000, "Núñez": 4800, "Palermo": 4500, "Parque Avellaneda": 4800,
  "Parque Chacabuco": 4800, "Parque Chas": 4500, "Parque Patricios": 5000, "Paternal": 4300, "Puerto Madero": 5000,
  "Recoleta": 4800, "Retiro": 5000, "Saavedra": 4600, "San Cristóbal": 4800, "San Nicolás": 4800, "San Telmo": 5000,
  "Vélez Sarsfield": 4300, "Versalles": 4300, "Villa Crespo": 4300, "Villa del Parque": 4500, "Villa Devoto": 4300,
  "Villa General Mitre": 4300, "Villa Lugano": 4800, "Villa Luro": 4800, "Villa Ortúzar": 4500, "Villa Pueyrredón": 4300,
  "Villa Real": 4300, "Villa Riachuelo": 5000, "Villa Santa Rita": 4300, "Villa Soldati": 4800, "Villa Urquiza": 4500
};

var ZONAS_PROV = {
  "Acassuso": 5600, "Avellaneda": 5300, "Banfield": 6200, "Boulogne": 6200, "Caseros": 4900, "Carapachay": 5900,
  "Ciudad Jardín": 5300, "Ciudadela": 4600, "El Palomar": 5300, "Florida": 5100, "Gerli": 5900, "Haedo": 5300,
  "José Ingenieros": 4600, "La Lucila": 5300, "La Tablada": 5300, "Lanús": 5900, "Lomas del Mirador": 5100,
  "Martínez": 5600, "Munro": 5600, "Olivos": 5300, "Ramos Mejía": 4900, "Sáenz Peña": 4600, "San Andrés": 4900,
  "San Isidro": 5600, "San Justo": 5400, "San Martín": 4900, "Santos Lugares": 4900, "Sarandí": 5900, "Tapiales": 5400,
  "Valentín Alsina": 5900, "Vicente López": 5100, "Villa Adelina": 5900, "Villa Ballester": 5300, "Villa Bosch": 5100,
  "Villa Celina": 5500, "Villa Luzuriaga": 5300, "Villa Lynch": 4600, "Villa Madero": 5300, "Villa Martelli": 4900,
  "Villa Raffo": 4600, "Villa Sarmiento": 5300, "Lomas de Zamora": 6200, "Loma Hermosa": 5300
};

var RECETAS = [
  { titulo: "Hielos frutales para las fiestas", tiempo: "10 min + freezer", origen: "malodia", img: "mix-2",
    ing: ["Las frutas que más te gusten (nosotros usamos el Mix premium)", "Una cubetera", "Agua", "Opcional: pétalos de rosa, romero o pimienta rosa"],
    pasos: ["Poné unas frutitas en cada hueco de la cubetera.", "Sumá el detalle extra si querés y completá con agua.", "Al freezer y listo. Quedan geniales en gin tonic, limonadas, jugos o agua. Para los más chicos, solo con agua y frutitas."] },
  { titulo: "Chipá recién horneado", tiempo: "20 min", origen: "malodia", img: "caserito-4",
    ing: ["Chipá Malodia congelado (fécula de mandioca, leche, huevos, manteca, sal y quesos)"],
    pasos: ["Precalentá el horno a 180° (horno medio).", "Engrasá una placa y distribuí los chipá separados entre sí, unos 15 cm.", "Hornealos hasta que doren. También salen en Essen o en freidora de aire."] },
  { titulo: "Bowl de açaí", tiempo: "5 min", origen: "idea", img: "pulpas-5",
    ing: ["200 g de pulpa de açaí", "1 banana", "Un puñado de Mix berries", "Granola a gusto"],
    pasos: ["Procesá el açaí con media banana hasta lograr una crema espesa.", "Serví en un bowl.", "Decorá con la otra media banana en rodajas, berries y granola."] },
  { titulo: "Licuado tropical", tiempo: "5 min", origen: "idea", img: "frutas-9",
    ing: ["1 taza de ananá en cubos", "1/2 taza de mango en cubos", "1 vaso de agua o leche", "Unas gotas de pulpa de maracuyá"],
    pasos: ["Poné todo en la licuadora, directo del freezer.", "Licuá hasta que quede cremoso.", "Serví bien frío."] },
  { titulo: "Tostada de palta", tiempo: "10 min", origen: "idea", img: "pulpas-4",
    ing: ["2 mitades de palta Hass", "Pan de masa madre", "Limón, sal y semillas"],
    pasos: ["Dejá la palta unos minutos a temperatura ambiente.", "Pisala con limón y sal.", "Untá el pan tostado y terminá con semillas."] },
  { titulo: "Salteado de verduras en 10 minutos", tiempo: "10 min", origen: "idea", img: "verduras-9",
    ing: ["Cebolla en cubos", "Mix primavera", "Brócoli", "Aceite, sal y salsa de soja"],
    pasos: ["Dorá la cebolla en cubos directo del freezer.", "Sumá el mix primavera y el brócoli y saltealos a fuego fuerte.", "Condimentá con sal y un chorrito de soja."] }
];

var FAQ = [
  ["¿Cómo hago mi pedido?", "Armá tu carrito en esta web, elegí envío o retiro y tocá \"Enviar pedido por WhatsApp\". Te respondemos para confirmar stock, pago y entrega."],
  ["¿Cuánto cuesta el envío?", "Depende de tu barrio o localidad en CABA y Provincia de Buenos Aires; podés consultarlo en la sección Envíos. Con compras desde $85.000 el envío es gratis."],
  ["¿Dónde puedo retirar?", "En Villa del Parque (Lascano 2504) martes y viernes de 15 a 19 hs, y en Palermo (French 3660, 5° C) los miércoles de 10 a 13 y de 14 a 17 hs."],
  ["¿Puedo ir sin pedido previo?", "A Villa del Parque sí, pero queda sujeto al stock disponible en ese momento. En Palermo el pedido se hace antes para tenerlo listo."],
  ["¿Qué medios de pago aceptan?", "Transferencia, Mercado Pago y link de pago (con 10% de recargo). Efectivo solo al retirar en Villa del Parque. No se realizan reservas sin pago previo."],
  ["¿Los productos tienen azúcar o conservantes?", "No. Nuestras frutas y verduras no llevan azúcar ni conservantes. La palta lleva un pequeño agregado de limón para su conservación."],
  ["¿Qué es el método IQF?", "Es un congelado rápido, pieza por pieza, que conserva el sabor, la textura y los nutrientes, y hace que la fruta no se pegue: usás solo lo que necesitás."],
  ["¿Cómo vienen las paltas?", "Son paltas Hass de producción tucumana, en bolsas de 500 g con 10 a 12 mitades aproximadamente, sin carozo y sin cáscara. También tenemos pulpa."]
];
