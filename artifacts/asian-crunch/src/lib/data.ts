const BASE = import.meta.env.BASE_URL;
const IMG = (file: string) => `${BASE}products/${file}`;

export const PRODUCT_DATA = [
  // === JAPÓN - Snacks ===
  {
    id: 1, name: "Pocky Matcha Green Tea", price: 65, country: "Japón", category: "Snacks",
    img: IMG("pocky-matcha-green-tea.png"), emoji: "🍵", isFeatured: true,
    description: "El clásico galleta bañada en chocolate de té verde matcha de Glico. Crujiente por fuera, con el sabor terroso y delicado del matcha japonés auténtico.",
  },
  {
    id: 6, name: "Nori Seaweed Potato Chips", price: 55, country: "Japón", category: "Snacks",
    img: IMG("nori-seaweed-potato-chips.png"), emoji: "🌊", isFeatured: false,
    description: "Papas fritas crocantes con sabor a alga marina nori. Un snack uniquamente japonés con el umami profundo del mar. Bolsa de 60g.",
  },
  {
    id: 12, name: "Glico Pretz Strawberry", price: 45, country: "Japón", category: "Snacks",
    img: IMG("glico-pretz-strawberry.png"), emoji: "🍓", isFeatured: false,
    description: "Palitos de galleta salada con recubrimiento de fresa de Glico. Perfectos para compartir, con ese balance dulce-salado que los hace irresistibles.",
  },
  {
    id: 13, name: "Calbee Shrimp Crackers", price: 70, country: "Japón", category: "Snacks",
    img: IMG("calbee-shrimp-crackers.png"), emoji: "🦐", isFeatured: true,
    description: "Las famosas galletas de camarón de Calbee, crujientes y ligeras con intenso sabor a mariscos. Un ícono de los snacks japoneses desde 1964.",
  },
  {
    id: 14, name: "Umaibo Corn Puff Takoyaki", price: 35, country: "Japón", category: "Snacks",
    img: IMG("umaibo-corn-puff-takoyaki.png"), emoji: "🐙", isFeatured: false,
    description: "El snack más popular de Japón en sabor takoyaki (pulpo). Palito de maíz inflado, crujiente y adictivo. ¡Solo L.35!",
  },
  {
    id: 15, name: "Rice Crackers Mix Assorted", price: 90, country: "Japón", category: "Snacks",
    img: IMG("rice-crackers-mix-assorted.png"), emoji: "🍚", isFeatured: false,
    description: "Surtido de galletas de arroz japonesas en distintos sabores: soya, wasabi, sésamo y nori. Bolsa de 200g, perfecta para compartir.",
  },
  {
    id: 16, name: "Karamucho Hot Chili Chips", price: 60, country: "Japón", category: "Snacks",
    img: IMG("karambucho-hot-chilli-chips.png"), emoji: "🌶️", isFeatured: false,
    description: "Papas fritas ultra picantes sabor chile rojo de Koikeya. Para los valientes amantes del picante. Advertencia: ¡son serias!",
  },

  // === COREA DEL SUR - Snacks ===
  {
    id: 2, name: "Shin Ramyun Spicy Cup", price: 45, country: "Corea del Sur", category: "Snacks",
    img: IMG("shin-ramyun-spicy-cup.png"), emoji: "🍜", isFeatured: true,
    description: "El ramen instantáneo más famoso de Corea. Caldito picante de res con hongos shiitake y fideos de trigo gruesos. Referencia mundial del ramyun coreano.",
  },
  {
    id: 5, name: "Spicy Tteokbokki Cup", price: 95, country: "Corea del Sur", category: "Snacks",
    img: IMG("spicy-tteokbokki-cup.png"), emoji: "🥢", isFeatured: false,
    description: "Pasteles de arroz (tteok) en salsa gochujang picante lista para calentar. El street food coreano más querido, ahora en versión instant cup.",
  },
  {
    id: 17, name: "Buldak 2x Spicy Noodles", price: 75, country: "Corea del Sur", category: "Snacks",
    img: IMG("buldak-2x-spicy-noodles.png"), emoji: "🔥", isFeatured: true,
    description: "El famoso ramen de pollo diabólico de Samyang al doble de picante. El reto viral de TikTok que todo foodie debe intentar. Solo para valientes.",
  },
  {
    id: 18, name: "Pepero Original Chocolate", price: 55, country: "Corea del Sur", category: "Snacks",
    img: IMG("pepero-original-chocolate.png"), emoji: "🍫", isFeatured: false,
    description: "La versión coreana del Pocky de Lotte. Palitos de galleta bañados en chocolate con leche. Celebrados cada 11 de noviembre en el Día del Pepero.",
  },
  {
    id: 19, name: "Crunky Chocolate Bar", price: 50, country: "Corea del Sur", category: "Snacks",
    img: IMG("crunky-chocolate-bar.png"), emoji: "🍬", isFeatured: false,
    description: "Barra de chocolate con arroz inflado crocante. El clásico de Lotte que mezcla lo cremoso del chocolate con la textura crujiente en cada mordida.",
  },
  {
    id: 20, name: "Honey Butter Chips", price: 80, country: "Corea del Sur", category: "Snacks",
    img: IMG("honey-butter-chips.png"), emoji: "🍯", isFeatured: true,
    description: "Las papas fritas de mantequilla y miel que causaron furor en toda Asia. El balance perfecto entre dulce y salado. De Haitai, 60g.",
  },

  // === CHINA - Snacks ===
  {
    id: 10, name: "Baked Shrimp Crackers", price: 60, country: "China", category: "Snacks",
    img: IMG("baked-shrimp-crackers.png"), emoji: "🦞", isFeatured: false,
    description: "Galletas de camarón horneadas al estilo chino. Ligeras, crujientes y llenas de sabor a marisco. Sin aceite añadido, una opción más saludable.",
  },
  {
    id: 21, name: "Want Want Rice Crackers", price: 50, country: "China", category: "Snacks",
    img: IMG("want-want-rice-crackers.png"), emoji: "🌾", isFeatured: false,
    description: "Las famosas galletas de arroz de Want Want, suaves y esponjosas con sabor dulce. El snack favorito de los niños en toda Asia durante décadas.",
  },
  {
    id: 22, name: "Spicy Latiao Noodle Snack", price: 40, country: "China", category: "Snacks",
    img: IMG("spicy-latiao-noodle-snack.png"), emoji: "🌋", isFeatured: false,
    description: "Tiras de gluten picantes y sabrosas al estilo Latiao. El snack viral chino que se hizo famoso en internet. Sabor intenso a chile y especias.",
  },
  {
    id: 23, name: "Orion Choco Pie Original", price: 65, country: "China", category: "Snacks",
    img: IMG("orion-choco-pie-original.png"), emoji: "🥮", isFeatured: false,
    description: "El icónico Choco Pie de Orion: dos galletas suaves con relleno de malvavisco bañadas en chocolate. Un clásico atemporal de toda Asia.",
  },

  // === TAILANDIA - Snacks ===
  {
    id: 24, name: "Lay's Basil Paprika Thailand", price: 55, country: "Tailandia", category: "Snacks",
    img: IMG("lays-basil-paprika-thailand.png"), emoji: "🌿", isFeatured: false,
    description: "Papas fritas Lay's en sabor exclusivo tailandés: albahaca con paprika ahumada. Una combinación aromática e inesperada que enamora al primer chip.",
  },
  {
    id: 25, name: "Prawn Tom Yum Crackers", price: 70, country: "Tailandia", category: "Snacks",
    img: IMG("prawn-tom-yum-crackers.png"), emoji: "🍋", isFeatured: true,
    description: "Galletas de camarón sabor Tom Yum — la sopa picante tailandesa en formato snack. Agridulce, picante y adictivo. Imposible comer solo uno.",
  },

  // === JAPÓN - Dulces ===
  {
    id: 7, name: "Assorted Mochi Box", price: 120, country: "Japón", category: "Dulces",
    img: IMG("asorted-mochi-box.png"), emoji: "🌸", isFeatured: true,
    description: "Caja surtida de mochi japonés con rellenos de fresa, matcha, chocolate y durazno. Masa de arroz glutinosa suave y elástica. 8 piezas por caja.",
  },
  {
    id: 8, name: "Hello Panda Chocolate", price: 50, country: "Japón", category: "Dulces",
    img: IMG("hello-panda-chocolate.png"), emoji: "🐼", isFeatured: false,
    description: "Galletas de panda de Meiji con relleno de crema de chocolate. Cada galleta tiene impreso un panda diferente. El favorito de los niños en Japón.",
  },
  {
    id: 26, name: "Milky Candy Original", price: 55, country: "Japón", category: "Dulces",
    img: IMG("milky-candy-original.png"), emoji: "🥛", isFeatured: false,
    description: "Los famosos caramelos de leche suave de Fujiya. Cremosos, con sabor a leche fresca pura. El dulce más nostálgico del Japón de los 60's.",
  },
  {
    id: 27, name: "Kasugai Gummy Lychee", price: 75, country: "Japón", category: "Dulces",
    img: IMG("kasugai-gummy-lychee.png"), emoji: "🍈", isFeatured: false,
    description: "Gomitas de lychee ultra aromáticas y jugosas de Kasugai. Con jugo de fruta real. Cada gomita explota con el sabor tropical de la lychee japonesa.",
  },
  {
    id: 28, name: "Kit Kat Matcha Sakura", price: 95, country: "Japón", category: "Dulces",
    img: IMG("kit-kat-matcha-sakura.jpg"), emoji: "🌺", isFeatured: true,
    description: "Edición especial japonesa de Kit Kat en sabor matcha-sakura. Dulce floral con el amargor del té verde. Solo disponible en Japón — ¡ahora en Honduras!",
  },

  // === CHINA - Dulces ===
  {
    id: 3, name: "White Rabbit Cream Candy", price: 85, country: "China", category: "Dulces",
    img: IMG("white-rabbit-cream-candy.png"), emoji: "🐇", isFeatured: true,
    description: "El caramelo de leche más famoso de China desde 1959. Envuelto en una capa comestible de arroz, suave y cremoso. 7 White Rabbits equivalen a un vaso de leche.",
  },
  {
    id: 29, name: "Haw Flakes Candy Rolls", price: 35, country: "China", category: "Dulces",
    img: IMG("haw-fakes-candy-rolls.png"), emoji: "🔴", isFeatured: false,
    description: "Discos de fruta espino (haw) prensados en rollito. Dulce-ácido y naturalmente frutal. El snack retro chino que generaciones han amado.",
  },

  // === COREA - Dulces ===
  {
    id: 30, name: "Lotte Chewing Candy Mix", price: 60, country: "Corea del Sur", category: "Dulces",
    img: IMG("lotte-chewing-candy-mix.png"), emoji: "🍇", isFeatured: false,
    description: "Mezcla de caramelos masticables de Lotte en sabores fresa, uva y manzana. Suaves, jugosos y con relleno de jarabe de fruta. 100g.",
  },

  // === JAPÓN - Bebidas ===
  {
    id: 9, name: "Ramune Original Soda", price: 70, country: "Japón", category: "Bebidas",
    img: IMG("ramune-original-soda.png"), emoji: "💎", isFeatured: true,
    description: "La famosa soda japonesa en botella con sistema de tapón de canica. Sabor original limonada suave y burbujeante. Una experiencia visual y gustativa única.",
  },
  {
    id: 31, name: "Calpico Strawberry Drink", price: 65, country: "Japón", category: "Bebidas",
    img: IMG("calpico-strawberry-drink.png"), emoji: "🍓", isFeatured: false,
    description: "Bebida láctea fermentada de Calpico con sabor fresa. Refrescante, suave y con un toque ácido natural. El sabor del verano japonés en lata.",
  },
  {
    id: 32, name: "Pocari Sweat Sports Drink", price: 55, country: "Japón", category: "Bebidas",
    img: IMG("pocar-sweet-sports-drink.png"), emoji: "💧", isFeatured: false,
    description: "La bebida isotónica más popular de Asia hecha por Otsuka. Repone electrolitos con sabor suave y levemente salado. 500ml.",
  },
  {
    id: 33, name: "Matcha Latte RTD Can", price: 80, country: "Japón", category: "Bebidas",
    img: IMG("matcha-latte-rtd-can.png"), emoji: "🍵", isFeatured: true,
    description: "Latte de matcha listo para tomar en lata. Mezcla de leche cremosa con té verde premium de Uji. Perfectamente equilibrado, sin amargos.",
  },

  // === COREA - Bebidas ===
  {
    id: 11, name: "Soju Peach Flavor", price: 110, country: "Corea del Sur", category: "Bebidas",
    img: IMG("soju-peach-flavor.png"), emoji: "🍑", isFeatured: false,
    description: "Soju coreano sabor durazno de Jinro. La bebida alcohólica más vendida del mundo con 13% de alcohol. Suave, afrutado y refrescante.",
  },
  {
    id: 34, name: "Chilsung Cider Korean Soda", price: 50, country: "Corea del Sur", category: "Bebidas",
    img: IMG("chilsung-cider-korean-soda.png"), emoji: "🫧", isFeatured: false,
    description: "La soda coreana equivalente a la Sprite pero con burbujas más finas y un sabor cítrico más fresco. La bebida de mesa más popular en Corea.",
  },

  // === TAILANDIA - Bebidas ===
  {
    id: 4, name: "Brown Sugar Boba Tea Can", price: 75, country: "Tailandia", category: "Bebidas",
    img: IMG("brown-sugar-boba-tea-can.png"), emoji: "🧋", isFeatured: true,
    description: "Té de burbuja con perlas de tapioca y jarabe de azúcar morena en lata lista para tomar. El boom gastronómico asiático en tu mano. 330ml.",
  },
  {
    id: 35, name: "Cha Tra Mue Thai Milk Tea", price: 70, country: "Tailandia", category: "Bebidas",
    img: IMG("cha-tra-mue-thai-milk-tea.png"), emoji: "🍊", isFeatured: true,
    description: "El auténtico té de leche tailandés de la marca más famosa de Tailandia. Color naranja intenso, cremoso y ligeramente especiado. La receta original desde 1945.",
  },
  {
    id: 36, name: "Carabao Energy Drink", price: 60, country: "Tailandia", category: "Bebidas",
    img: IMG("crabao-energy-drink.png"), emoji: "⚡", isFeatured: false,
    description: "Bebida energizante tailandesa con taurina, vitaminas B y cafeína. Sabor más suave que el Red Bull con menos azúcar. Favorita en el sudeste asiático.",
  },
];

export const formatLempiras = (amount: number) => `L. ${amount.toFixed(2)}`;

export const COUNTRY_STYLES: Record<string, { from: string; to: string; border: string }> = {
  "Japón":         { from: "from-rose-900/60",    to: "to-red-950/80",    border: "border-rose-500/30" },
  "Corea del Sur": { from: "from-orange-900/60",  to: "to-amber-950/80",  border: "border-orange-500/30" },
  "China":         { from: "from-yellow-900/60",  to: "to-red-900/80",    border: "border-yellow-500/30" },
  "Tailandia":     { from: "from-emerald-900/60", to: "to-teal-950/80",   border: "border-emerald-500/30" },
};
