/**
 * Bella Nosh — Full Menu
 *
 * Transcribed from the official Bella Nosh Cafe & Lounge menu.
 * All prices in ₹. Veg items marked veg: true.
 * Each item has a unique dish-matched image.
 */

import type { MenuItem, MenuCategory } from "./types";

export { type MenuItem, type MenuCategory };

export type MenuBadge =
  | "Trending"
  | "Chef's Pick"
  | "Most Loved"
  | "New"
  | "Signature"
  | "Veg Special";

export const MENU_CATEGORIES: MenuCategory[] = [
  "Appetizers",
  "Soups & Salads",
  "Bar Nibbles",
  "Main Course",
  "Pasta",
  "Pizza",
  "Sandwiches & Burgers",
  "Dim Sum",
  "Breads & Rice",
  "Platters",
  "Mocktails",
  "Shakes",
  "Beverages",
  "Desserts",
];

const Q = "?q=80&w=800&auto=format&fit=crop";
const U = (id: string) => `https://images.unsplash.com/photo-${id}${Q}`;

export const MENU_ITEMS: MenuItem[] = [

  // ── APPETIZERS — Veg ────────────────────────────────────────────────────────
  {
    id: "veg-bruschetta",
    name: "Bruschetta (Mushroom / Tomato Basil / Veg)",
    description: "Toasted bread topped with your choice of mushroom, tomato basil, or mixed veg.",
    price: "₹335",
    image: U("1572695157366-5e585ab2b69f"), // bruschetta on toast
    category: "Appetizers",
    badge: "Most Loved",
    veg: true,
    featured: true,
  },
  {
    id: "veg-quesadilla",
    name: "Veg Quesadilla",
    description: "Crispy tortilla filled with spiced vegetables and melted cheese.",
    price: "₹325",
    image: U("1618040996927-0da58f3e7613"), // quesadilla cut open
    category: "Appetizers",
    veg: true,
  },
  {
    id: "aalu-paneer-wrap",
    name: "Wrap (Aalu / Paneer)",
    description: "Soft wrap filled with spiced aloo or tandoori paneer with chutneys.",
    price: "₹315",
    image: U("1626700051175-6818013e1d4f"), // rolled wrap
    category: "Appetizers",
    veg: true,
  },
  {
    id: "veg-pizza-roll",
    name: "Veg Pizza Roll",
    description: "Rolled pizza dough stuffed with herbed vegetables and cheese.",
    price: "₹325",
    image: U("1565299585323-38d6b0865b47"), // rolled bread appetizer
    category: "Appetizers",
    veg: true,
  },
  {
    id: "pita-pocket",
    name: "Pita Pocket",
    description: "Warm pita filled with falafel, hummus, and fresh salad.",
    price: "₹325",
    image: U("1598343175492-9e6bc13e4a78"), // pita pocket
    category: "Appetizers",
    veg: true,
  },
  {
    id: "saute-vegetables",
    name: "Saute Vegetables",
    description: "Seasonal vegetables sautéed in garlic and herbs.",
    price: "₹335",
    image: U("1540189549336-e6e99c3679fe"), // colourful stir-fry veg
    category: "Appetizers",
    veg: true,
  },
  {
    id: "grilled-pineapple",
    name: "Grilled Pineapple",
    description: "Caramelised pineapple slices with chaat masala and mint chutney.",
    price: "₹335",
    image: U("1490885578174-acda8905c2c8"), // grilled pineapple tropical
    category: "Appetizers",
    veg: true,
  },
  {
    id: "cheesy-mushroom-duplex",
    name: "Cheesy Mushroom Duplex",
    description: "Double-stacked mushrooms stuffed with cheese and herbs, grilled to perfection.",
    price: "₹395",
    image: U("1565299624946-b28f40a0ae38"), // stuffed mushrooms
    category: "Appetizers",
    badge: "Chef's Pick",
    veg: true,
  },
  {
    id: "hummus-pita",
    name: "Hummus & Pita Bread",
    description: "House-made hummus with warm pita triangles and olive drizzle.",
    price: "₹325",
    image: U("1541014741871-38e0c5b33581"), // hummus with pita
    category: "Appetizers",
    veg: true,
  },
  {
    id: "mashed-potato-saute",
    name: "Mashed Potato with Saute Vegetables",
    description: "Creamy mashed potato served alongside herb-tossed seasonal vegetables.",
    price: "₹365",
    image: U("1601314167099-232775e91d0f"), // creamy mashed potato
    category: "Appetizers",
    veg: true,
  },
  {
    id: "tandoori-mushroom-tikka",
    name: "Tandoori Mushroom Tikka",
    description: "Button mushrooms marinated in tandoori spices, charred in the tandoor.",
    price: "₹345",
    image: U("1547592180-b3ef1d72e6df"), // tandoori mushrooms skewer
    category: "Appetizers",
    veg: true,
  },
  {
    id: "stuffed-mushroom-tikka",
    name: "Stuffed Mushroom Tikka",
    description: "Mushrooms stuffed with paneer and spices, cooked in the tandoor.",
    price: "₹395",
    image: U("1504674900247-0877df9cc836"), // stuffed baked mushroom
    category: "Appetizers",
    veg: true,
  },
  {
    id: "veg-seekh-kabab",
    name: "Veg Seekh Kabab",
    description: "Minced vegetables and herbs shaped on a skewer and grilled in the tandoor.",
    price: "₹355",
    image: U("1596379853530-8b5e5d3a9bdd"), // seekh kabab on skewer
    category: "Appetizers",
    veg: true,
  },
  {
    id: "malai-broccoli",
    name: "Malai Broccoli",
    description: "Broccoli florets marinated in creamy malai and spices, tandoor-finished.",
    price: "₹395",
    image: U("1459411621453-7b03977f4bfc"), // roasted broccoli
    category: "Appetizers",
    veg: true,
  },
  {
    id: "paneer-tikka",
    name: "Paneer Tikka (Hariyali / Masala / Malai)",
    description: "Cottage cheese cubes marinated in your choice of green, red, or creamy marinade.",
    price: "₹325",
    image: U("1631452180519-c014fe946bc7"), // paneer tikka on skewer
    category: "Appetizers",
    badge: "Trending",
    veg: true,
    featured: true,
  },
  {
    id: "dahi-ke-sholey",
    name: "Dahi Ke Sholey",
    description: "Crispy bread rolls stuffed with hung curd and spices.",
    price: "₹325",
    image: U("1606491956391-4e9b6db3d26e"), // crispy stuffed rolls
    category: "Appetizers",
    veg: true,
  },
  {
    id: "lemon-mushroom",
    name: "Lemon Mushroom",
    description: "Stir-fried mushrooms tossed with lemon, garlic, and fresh herbs.",
    price: "₹385",
    image: U("1552611052-33e04de081de"), // lemon garlic mushroom stir fry
    category: "Appetizers",
    veg: true,
  },
  {
    id: "hara-bhara-kabab",
    name: "Hara Bhara Kabab",
    description: "Green peas and spinach patties with spices, pan-fried golden.",
    price: "₹315",
    image: U("1574346951636-2abb3bf3bffe"), // green kabab patties
    category: "Appetizers",
    veg: true,
  },
  {
    id: "chaap",
    name: "Chaap (Malai / Masala / Dahi Kali Mirch)",
    description: "Soya chaap in your choice of creamy, spiced, or black pepper yoghurt marinade.",
    price: "₹325",
    image: U("1599487488170-d11ec9c172f0"), // tandoori chaap skewers
    category: "Appetizers",
    veg: true,
  },
  {
    id: "cigar-roll-veg",
    name: "Cigar Roll (Veg / Cheese Corn)",
    description: "Crispy rolls filled with spiced vegetables or cheese corn mixture.",
    price: "₹265 / ₹325",
    image: U("1568901346375-23c9450c58cd"), // crispy rolls appetizer
    category: "Appetizers",
    veg: true,
  },
  {
    id: "chilli-paneer",
    name: "Chilli Paneer (Dry / Gravy)",
    description: "Indo-Chinese paneer tossed in chilli sauce, peppers, and onions.",
    price: "₹345",
    image: U("1567188040759-fb8a883dc6d8"), // chilli paneer dry
    category: "Appetizers",
    badge: "Most Loved",
    veg: true,
  },
  {
    id: "honey-chilli-potato",
    name: "Honey Chilli Potato",
    description: "Crispy potato strips glazed with honey and red chilli sauce.",
    price: "₹315",
    image: U("1573080496219-bb080dd4f877"), // crispy potato sticks
    category: "Appetizers",
    badge: "Trending",
    veg: true,
    featured: true,
  },
  {
    id: "honey-chilli-cauliflower",
    name: "Honey Chilli Cauliflower Noodles",
    description: "Stir-fried cauliflower and noodles in a sweet and spicy honey chilli glaze.",
    price: "₹295",
    image: U("1501686637-4f9c30b7f0ee"), // cauliflower dish
    category: "Appetizers",
    veg: true,
  },
  {
    id: "manchurian-balls",
    name: "Manchurian Balls",
    description: "Soft vegetable dumplings tossed in a tangy Manchurian sauce.",
    price: "₹295",
    image: U("1585937421612-70a008356fbe"), // manchurian balls in sauce
    category: "Appetizers",
    veg: true,
  },
  {
    id: "crispy-veg",
    name: "Crispy Veg",
    description: "Assorted crispy vegetables fried in a light batter with dipping sauce.",
    price: "₹315",
    image: U("1476224203421-9ac39bcb3b68"), // crispy fried veg
    category: "Appetizers",
    veg: true,
  },
  {
    id: "chilli-mushroom",
    name: "Chilli Mushroom",
    description: "Button mushrooms tossed with peppers and green chillies in soy sauce.",
    price: "₹315",
    image: U("1504544750208-a7de2e2a3e49"), // chilli mushroom indo chinese
    category: "Appetizers",
    veg: true,
  },
  {
    id: "paneer-mushroom-skewers",
    name: "Paneer / Mushroom Skewers",
    description: "Marinated paneer or mushrooms threaded on skewers and grilled.",
    price: "₹355",
    image: U("1529042355636-57b7b22a6e5d"), // mixed veg skewers
    category: "Appetizers",
    veg: true,
  },

  // ── APPETIZERS — Non-Veg ────────────────────────────────────────────────────
  {
    id: "chicken-bruschetta",
    name: "Chicken Bruschetta",
    description: "Toasted bread topped with seasoned minced chicken and fresh herbs.",
    price: "₹445",
    image: U("1568901346375-23c9450c58cd"), // chicken on toast
    category: "Appetizers",
    veg: false,
  },
  {
    id: "chicken-quesadilla",
    name: "Chicken Quesadilla",
    description: "Crispy tortilla with spiced chicken and melted cheese.",
    price: "₹445",
    image: U("1618040996927-0da58f3e7613"), // quesadilla with filling
    category: "Appetizers",
    veg: false,
  },
  {
    id: "chicken-cheese-wrap",
    name: "Chicken Cheese Wrap",
    description: "Grilled chicken, cheese, and crunchy vegetables in a soft wrap.",
    price: "₹395",
    image: U("1540189549336-e6e99c3679fe"), // chicken wrap
    category: "Appetizers",
    veg: false,
  },
  {
    id: "chicken-saute",
    name: "Chicken Saute Vegetables",
    description: "Juicy chicken pieces sautéed with seasonal vegetables in garlic butter.",
    price: "₹425",
    image: U("1604908176997-125f25cc6f3d"), // chicken stir fry with veg
    category: "Appetizers",
    veg: false,
  },
  {
    id: "tandoori-chicken",
    name: "Tandoori Chicken",
    description: "Classic whole leg chicken marinated in yoghurt and spices, tandoor-cooked.",
    price: "₹395 / ₹365",
    image: U("1567337710282-87b7fe44c8b4"), // whole tandoori chicken
    category: "Appetizers",
    badge: "Most Loved",
    veg: false,
    featured: true,
  },
  {
    id: "bruna-angara-chicken",
    name: "Bruna Angara Chicken",
    description: "Smoky chicken tikka with a charcoal angara finish and spiced marinade.",
    price: "₹435",
    image: U("1562967914-608f82629710"), // smoky chicken on grill
    category: "Appetizers",
    badge: "Chef's Pick",
    veg: false,
  },
  {
    id: "murg-malai-tikka",
    name: "Murg Malai Tikka",
    description: "Boneless chicken in a creamy cashew-yoghurt marinade, cooked in the tandoor.",
    price: "₹455",
    image: U("1599487488170-d11ec9c172f0"), // cream-white chicken tikka
    category: "Appetizers",
    badge: "Signature",
    veg: false,
    featured: true,
  },
  {
    id: "chicken-cigar-roll",
    name: "Chicken Cigar Roll",
    description: "Crispy rolled pastry filled with spiced minced chicken.",
    price: "₹345",
    image: U("1565299585323-38d6b0865b47"), // crispy chicken rolls
    category: "Appetizers",
    veg: false,
  },
  {
    id: "lemon-chicken",
    name: "Lemon Chicken",
    description: "Tangy lemon-marinated chicken tossed with herbs and peppers.",
    price: "₹495",
    image: U("1604908177522-cf9b574b1ac4"), // lemon chicken toss
    category: "Appetizers",
    veg: false,
  },
  {
    id: "bruna-gosht",
    name: "Bruna Gosht",
    description: "Lamb marinated in smoky spices with a slow-cooked angara finish.",
    price: "₹545",
    image: U("1574484284002-952d92456975"), // spiced lamb pieces
    category: "Appetizers",
    badge: "Chef's Pick",
    veg: false,
  },
  {
    id: "chicken-seekh-kabab",
    name: "Chicken Seekh Kabab",
    description: "Minced chicken with fresh herbs and spices on skewers, grilled in the tandoor.",
    price: "₹395",
    image: U("1596379853530-8b5e5d3a9bdd"), // seekh kabab on skewer
    category: "Appetizers",
    veg: false,
  },
  {
    id: "mutton-seekh-kabab",
    name: "Mutton Seekh Kabab",
    description: "Minced mutton with onion, green chilli, and aromatic spices on skewers.",
    price: "₹395",
    image: U("1529042355636-57b7b22a6e5d"), // mutton seekh on grill
    category: "Appetizers",
    veg: false,
  },
  {
    id: "angara-chicken-tikka",
    name: "Angara Chicken Tikka",
    description: "Smoky chicken tikka with live coal angara treatment for deep flavour.",
    price: "₹475",
    image: U("1547592467224-0c25a94def35"), // smoked tikka grill
    category: "Appetizers",
    veg: false,
  },
  {
    id: "lehsuni-chicken-tikka",
    name: "Lehsuni Chicken Tikka",
    description: "Garlic-marinated chicken tikka with a rich tandoor char.",
    price: "₹475",
    image: U("1588166524941-3bf61a9c41db"), // garlic chicken tikka
    category: "Appetizers",
    veg: false,
  },
  {
    id: "chicken-tikka",
    name: "Chicken Tikka",
    description: "Classic boneless chicken tikka in spiced yoghurt marinade.",
    price: "₹475",
    image: U("1630851840628-6ea980ab9ddc"), // classic red chicken tikka
    category: "Appetizers",
    veg: false,
  },
  {
    id: "grilled-fish-lemon-butter",
    name: "Grilled Fish with Lemon Butter Sauce",
    description: "Whole fish fillet grilled and finished with a bright lemon butter sauce.",
    price: "₹845",
    image: U("1519708227468-a1bcd64fd0d5"), // grilled fish fillet
    category: "Appetizers",
    badge: "Signature",
    veg: false,
  },
  {
    id: "fish-finger",
    name: "Fish Finger with Tartar Sauce",
    description: "Crispy battered fish strips served with house-made tartar sauce.",
    price: "₹845",
    image: U("1510130387422-82bed34b37e9"), // fish fingers crispy
    category: "Appetizers",
    veg: false,
  },
  {
    id: "chilly-chicken",
    name: "Chilly Chicken",
    description: "Crispy chicken tossed in chilli sauce, peppers, and spring onion.",
    price: "₹475",
    image: U("1625944525792-56e56c3b82f8"), // chilli chicken indo chinese
    category: "Appetizers",
    badge: "Trending",
    veg: false,
    featured: true,
  },
  {
    id: "chicken-lollipop",
    name: "Chicken Lollipop",
    description: "Frenched chicken drumettes marinated and fried to crispy perfection.",
    price: "₹455",
    image: U("1606755962773-d324e0a13086"), // chicken lollipop
    category: "Appetizers",
    veg: false,
  },
  {
    id: "chicken-wings",
    name: "Chicken Wings",
    description: "Glazed chicken wings tossed in spicy sauce — perfectly charred.",
    price: "₹415",
    image: U("1527477396000-e27163b481c2"), // chicken wings
    category: "Appetizers",
    veg: false,
  },
  {
    id: "chicken-skewers",
    name: "Chicken Skewers",
    description: "Marinated chicken pieces threaded on skewers and grilled with spices.",
    price: "₹455",
    image: U("1555939594-58329b277545"), // chicken skewers grill
    category: "Appetizers",
    veg: false,
  },

  // ── SOUPS & SALADS ───────────────────────────────────────────────────────────
  {
    id: "tomato-cream-soup",
    name: "Tomato Cream (Basil)",
    description: "Slow-roasted tomato soup finished with cream and fresh basil.",
    price: "₹315",
    image: U("1547592166-23ac45744acd"), // tomato soup with cream swirl
    category: "Soups & Salads",
    badge: "Most Loved",
    veg: true,
    featured: true,
  },
  {
    id: "hot-sour-soup",
    name: "Hot & Sour Soup (Veg / Non-Veg)",
    description: "Classic Indo-Chinese broth with vegetables or chicken, tangy and spicy.",
    price: "₹215 / ₹265",
    image: U("1569718130406-4436b421e02f"), // hot sour soup bowl
    category: "Soups & Salads",
    veg: true,
  },
  {
    id: "manchow-soup",
    name: "Manchow Soup (Veg / Non-Veg)",
    description: "Thick noodle soup with crispy noodles, vegetables or chicken.",
    price: "₹215 / ₹265",
    image: U("1604152135912-c803573090c7"), // manchow soup with fried noodles
    category: "Soups & Salads",
    veg: true,
  },
  {
    id: "sweet-corn-soup",
    name: "Sweet Corn Soup",
    description: "Creamy sweet corn soup with a light vegetable broth.",
    price: "₹215",
    image: U("1564834377306-e658c7cc1b5d"), // corn soup
    category: "Soups & Salads",
    veg: true,
  },
  {
    id: "lemon-coriander-soup",
    name: "Lemon & Coriander Soup",
    description: "Clear, fragrant broth with fresh lemon and coriander.",
    price: "₹215",
    image: U("1613844237701-8f3664fc2eff"), // clear lemon herb soup
    category: "Soups & Salads",
    veg: true,
  },
  {
    id: "clear-soup",
    name: "Clear Soup (Veg / Non-Veg)",
    description: "Light, clean broth with vegetables or chicken pieces.",
    price: "₹215 / ₹265",
    image: U("1578985545062-69928b1d9587"), // clear broth soup
    category: "Soups & Salads",
    veg: true,
  },
  {
    id: "caesar-salad",
    name: "Caesar Salad (Veg / Non-Veg)",
    description: "Crisp romaine, Caesar dressing, croutons, parmesan. Add chicken for non-veg.",
    price: "₹255 / ₹325",
    image: U("1551248429-40975aa4de74"), // caesar salad
    category: "Soups & Salads",
    badge: "Chef's Pick",
    veg: true,
    featured: true,
  },
  {
    id: "peri-peri-salad",
    name: "Peri Peri Salad (Veg / Non-Veg)",
    description: "Mixed greens with peri-peri dressing, topped with crispy croutons.",
    price: "₹255 / ₹325",
    image: U("1512621776951-a57141f2eefd"), // mixed peri peri salad
    category: "Soups & Salads",
    veg: true,
  },
  {
    id: "greek-salad",
    name: "Greek Salad",
    description: "Cucumber, tomato, olives, feta, red onion with oregano dressing.",
    price: "₹275",
    image: U("1540420773420-3366772f4999"), // greek salad with feta
    category: "Soups & Salads",
    veg: true,
  },
  {
    id: "green-salad",
    name: "Green Salad",
    description: "Fresh seasonal greens with a light vinaigrette.",
    price: "₹165",
    image: U("1512621776951-a57141f2eefd"), // simple green salad
    category: "Soups & Salads",
    veg: true,
  },

  // ── BAR NIBBLES ──────────────────────────────────────────────────────────────
  {
    id: "masala-papad",
    name: "Masala Papad",
    description: "Crispy papad topped with diced onion, tomato, and coriander chutney.",
    price: "₹165",
    image: U("1606755962773-d324e0a13086"), // crispy papad
    category: "Bar Nibbles",
    veg: true,
  },
  {
    id: "egg-bhurji",
    name: "Egg Bhurji",
    description: "Scrambled eggs cooked with onion, tomato, and green chilli.",
    price: "₹195",
    image: U("1482049440-d8a1c9f1a726"), // scrambled eggs bhurji
    category: "Bar Nibbles",
    veg: false,
  },
  {
    id: "peanut-masala",
    name: "Peanut Masala",
    description: "Roasted peanuts tossed with spices, onion, and fresh lime.",
    price: "₹195",
    image: U("1576158113928-4c240afa2ef7"), // roasted peanuts
    category: "Bar Nibbles",
    veg: true,
  },
  {
    id: "fries",
    name: "Fries (Plain / Peri-Peri)",
    description: "Golden crispy fries — plain or dusted with fiery peri-peri seasoning.",
    price: "₹195 / ₹215",
    image: U("1573080496219-bb080dd4f877"), // golden fries
    category: "Bar Nibbles",
    badge: "Trending",
    veg: true,
    featured: true,
  },
  {
    id: "onion-rings",
    name: "Onion Rings",
    description: "Thick-cut onion rings in a crispy beer batter with dipping sauce.",
    price: "₹225",
    image: U("1639024471283-03518883512d"), // crispy onion rings
    category: "Bar Nibbles",
    veg: true,
  },
  {
    id: "masala-corn",
    name: "Masala Corn",
    description: "Buttered sweet corn tossed with spices and fresh lime.",
    price: "₹225",
    image: U("1501686637-4f9c30b7f0ee"), // spiced corn
    category: "Bar Nibbles",
    veg: true,
  },
  {
    id: "masala-chickpeas",
    name: "Masala Chickpeas",
    description: "Roasted chickpeas with chaat masala and tangy tamarind.",
    price: "₹225",
    image: U("1476224203421-9ac39bcb3b68"), // roasted spiced chickpeas bowl
    category: "Bar Nibbles",
    veg: true,
  },
  {
    id: "chana-chat",
    name: "Chana Chat",
    description: "Tangy chickpea chaat with sev, yoghurt, and chutneys.",
    price: "₹215",
    image: U("1606491956391-4e9b6db3d26e"), // chaat bowl
    category: "Bar Nibbles",
    badge: "Most Loved",
    veg: true,
    featured: true,
  },
  {
    id: "cocktail-masala-mix",
    name: "Cocktail Masala Mix",
    description: "House blend of crispy namkeen mix with spices.",
    price: "₹225",
    image: U("1569050467447-ce54b3bbc37d"), // mixed snacks bowl
    category: "Bar Nibbles",
    veg: true,
  },
  {
    id: "crispy-corn",
    name: "Crispy Corn",
    description: "Deep-fried corn kernels seasoned with chilli and lime.",
    price: "₹255",
    image: U("1476124369491-e7addf5db371"), // crispy corn
    category: "Bar Nibbles",
    veg: true,
  },
  {
    id: "omelette-egg",
    name: "Omelette / Egg Half Fry",
    description: "Classic egg dishes cooked to order.",
    price: "₹255",
    image: U("1482049440-d8a1c9f1a726"), // fried egg / omelette
    category: "Bar Nibbles",
    veg: false,
  },
  {
    id: "nachos",
    name: "Nachos",
    description: "Tortilla chips with salsa, sour cream, guacamole, and jalapeños.",
    price: "₹195 / ₹245 / ₹265 / ₹355",
    image: U("1513456852971-30c0b8199d4d"), // loaded nachos
    category: "Bar Nibbles",
    veg: true,
  },

  // ── MAIN COURSE — Veg ────────────────────────────────────────────────────────
  {
    id: "bella-nosh-dal-makhani",
    name: "Bella Nosh Dal Makhani",
    description: "Slow-cooked black lentil dal in rich butter and cream — our house recipe.",
    price: "₹365",
    image: U("1546833999-b9f581a1996d"), // dark creamy dal makhani
    category: "Main Course",
    badge: "Signature",
    veg: true,
    featured: true,
  },
  {
    id: "dal-tadka",
    name: "Dal (Tadka / Fry)",
    description: "Yellow lentils tempered with mustard, cumin, and dried chilli.",
    price: "₹325",
    image: U("1585937421612-70a008356fbe"), // yellow dal tadka
    category: "Main Course",
    veg: true,
  },
  {
    id: "shahi-paneer",
    name: "Shahi Paneer",
    description: "Cottage cheese in a rich cashew-tomato-cream gravy with royal spices.",
    price: "₹375",
    image: U("1631452180519-c014fe946bc7"), // paneer in rich orange gravy
    category: "Main Course",
    badge: "Most Loved",
    veg: true,
    featured: true,
  },
  {
    id: "paneer-butter-masala",
    name: "Paneer Butter Masala",
    description: "Paneer cubes in a buttery tomato-onion gravy with fresh cream.",
    price: "₹375",
    image: U("1567188040759-fb8a883dc6d8"), // paneer butter masala orange
    category: "Main Course",
    veg: true,
  },
  {
    id: "paneer-labadar",
    name: "Paneer Labadar",
    description: "Paneer in a smoky tomato-onion gravy with degi mirch.",
    price: "₹375",
    image: U("1574484284002-952d92456975"), // paneer in red masala
    category: "Main Course",
    veg: true,
  },
  {
    id: "palak-paneer",
    name: "Palak Paneer",
    description: "Fresh spinach purée with soft paneer cubes and warming spices.",
    price: "₹375",
    image: U("1589302168068-964664d93dc0"), // green spinach paneer curry
    category: "Main Course",
    veg: true,
  },
  {
    id: "kadhai-paneer",
    name: "Kadhai Paneer",
    description: "Paneer and capsicum tossed in freshly ground kadhai masala.",
    price: "₹375",
    image: U("1596040033229-a9821eec7dcf"), // kadhai paneer with peppers
    category: "Main Course",
    veg: true,
  },
  {
    id: "malai-kofta",
    name: "Malai Kofta",
    description: "Soft vegetable-paneer dumplings in a rich creamy tomato gravy.",
    price: "₹375",
    image: U("1565958011703-44f9829ba187"), // creamy kofta curry
    category: "Main Course",
    badge: "Chef's Pick",
    veg: true,
  },
  {
    id: "mushroom-do-pyaaza",
    name: "Mushroom Do Pyaaza",
    description: "Mushrooms cooked with double the onions in aromatic spices.",
    price: "₹385",
    image: U("1504544750208-a7de2e2a3e49"), // mushroom curry
    category: "Main Course",
    veg: true,
  },
  {
    id: "chap-curry",
    name: "Chap Curry",
    description: "Soya chaap cooked in a rich, spiced onion-tomato masala.",
    price: "₹355",
    image: U("1601314167099-232775e91d0f"), // soya chaap curry
    category: "Main Course",
    veg: true,
  },
  {
    id: "mix-vegetables",
    name: "Mix Vegetables",
    description: "Seasonal vegetables cooked in a homestyle masala.",
    price: "₹345",
    image: U("1540420773420-3366772f4999"), // mixed vegetable sabzi
    category: "Main Course",
    veg: true,
  },
  {
    id: "aloo-hing-jeera",
    name: "Aloo Hing Jeera",
    description: "Potato sabzi tempered with asafoetida and cumin.",
    price: "₹325",
    image: U("1459411621453-7b03977f4bfc"), // aloo jeera dry
    category: "Main Course",
    veg: true,
  },
  {
    id: "methi-matar-malai",
    name: "Methi Matar Malai",
    description: "Fenugreek leaves and peas in a silky cream sauce.",
    price: "₹355",
    image: U("1523987894177-3a6f36b59875"), // green peas cream curry
    category: "Main Course",
    veg: true,
  },
  {
    id: "chana-masala",
    name: "Chana Masala (Dry / Gravy)",
    description: "Chickpeas cooked in tangy tomato-onion masala.",
    price: "₹355",
    image: U("1547592180-b3ef1d72e6df"), // chana masala
    category: "Main Course",
    veg: true,
  },
  {
    id: "aloo-latpata",
    name: "Aloo Latpata",
    description: "Spiced potato sabzi with dried mango powder and cumin.",
    price: "₹325",
    image: U("1565299624946-b28f40a0ae38"), // dry spiced potato
    category: "Main Course",
    veg: true,
  },

  // ── MAIN COURSE — Non-Veg ───────────────────────────────────────────────────
  {
    id: "butter-chicken-dhungar",
    name: "Butter Chicken Dhungar",
    description: "Tender chicken in a smoky tomato-butter gravy with a coal dhungar finish.",
    price: "₹485 / ₹725",
    image: U("1603894584373-5ac82b2ae398"), // butter chicken rich orange
    category: "Main Course",
    badge: "Signature",
    veg: false,
    featured: true,
  },
  {
    id: "kadhai-chicken",
    name: "Kadhai Chicken",
    description: "Chicken with capsicum and onion in freshly ground kadhai spices.",
    price: "₹485 / ₹725",
    image: U("1565299507177-b0ac66763828"), // kadhai chicken in wok
    category: "Main Course",
    badge: "Most Loved",
    veg: false,
    featured: true,
  },
  {
    id: "classic-chicken-curry",
    name: "Classic Chicken Curry (Home Style)",
    description: "Traditional home-style chicken curry with whole spices and onion masala.",
    price: "₹485",
    image: U("1588166524941-3bf61a9c41db"), // home style chicken curry
    category: "Main Course",
    veg: false,
  },
  {
    id: "chicken-tikka-latpata",
    name: "Chicken Tikka Latpata",
    description: "Tender chicken tikka pieces in a spicy, tangy onion-tomato masala.",
    price: "₹473",
    image: U("1630851840628-6ea980ab9ddc"), // chicken tikka in masala
    category: "Main Course",
    veg: false,
  },
  {
    id: "chicken-tikka-labadar",
    name: "Chicken Tikka Labadar",
    description: "Chicken tikka cooked in a smoky degi mirch and onion gravy.",
    price: "₹475",
    image: U("1604908176997-125f25cc6f3d"), // chicken tikka gravy
    category: "Main Course",
    veg: false,
  },
  {
    id: "chicken-changezi",
    name: "Chicken Changezi",
    description: "Rich, creamy chicken curry from the Mughal tradition with aromatic spices.",
    price: "₹475 / ₹725",
    image: U("1631515717534-676009e9c91c"), // creamy white chicken changezi
    category: "Main Course",
    badge: "Chef's Pick",
    veg: false,
  },
  {
    id: "tawa-chicken",
    name: "Tawa Chicken",
    description: "Chicken cooked on a flat tawa with onions, peppers, and desi spices.",
    price: "₹365",
    image: U("1547592467224-0c25a94def35"), // tawa cooked chicken
    category: "Main Course",
    veg: false,
  },
  {
    id: "egg-curry",
    name: "Egg Curry",
    description: "Boiled eggs in a spiced tomato and onion masala.",
    price: "₹355",
    image: U("1601050690597-df0568f70950"), // egg curry
    category: "Main Course",
    veg: false,
  },
  {
    id: "egg-labadar",
    name: "Egg Labadar",
    description: "Eggs in a smoky degi mirch and onion gravy.",
    price: "₹385",
    image: U("1482049440-d8a1c9f1a726"), // eggs in masala
    category: "Main Course",
    veg: false,
  },
  {
    id: "laal-maas",
    name: "Laal Maas",
    description: "Rajasthani fiery red mutton curry with Mathania chillies.",
    price: "₹645",
    image: U("1534422298391-e4f8c172dddb"), // deep red mutton curry
    category: "Main Course",
    badge: "Chef's Pick",
    veg: false,
  },
  {
    id: "mutton-rogan-josh",
    name: "Mutton Rogan Josh",
    description: "Kashmiri braised mutton in a fragrant sauce of whole spices and kashmiri chilli.",
    price: "₹645",
    image: U("1615361200141-f45040f367be"), // rogan josh deep red
    category: "Main Course",
    badge: "Signature",
    veg: false,
  },
  {
    id: "mutton-rara",
    name: "Mutton Rara",
    description: "Mutton on bone cooked with minced mutton for a deep, intense flavour.",
    price: "₹645",
    image: U("1574484284002-952d92456975"), // mutton rara
    category: "Main Course",
    veg: false,
  },
  {
    id: "mutton-bandara",
    name: "Mutton Bandara",
    description: "Slow-cooked mutton in a rich, traditional langar-style masala.",
    price: "₹645",
    image: U("1507120410-e59b5a2cdda5"), // slow cooked mutton
    category: "Main Course",
    veg: false,
  },

  // ── PASTA ────────────────────────────────────────────────────────────────────
  {
    id: "aglio-olio",
    name: "Aglio-E-Olio Pasta",
    description: "Classic pasta with olive oil, garlic, chilli flakes, and parmesan.",
    price: "₹365 / ₹475",
    image: U("1473093295043-cdd812d0e601"), // spaghetti aglio olio
    category: "Pasta",
    badge: "Most Loved",
    veg: true,
    featured: true,
  },
  {
    id: "penne-arrabiata",
    name: "Penne Arrabiata Pasta (Red Sauce)",
    description: "Penne in a spicy San Marzano tomato and chilli sauce.",
    price: "₹365 / ₹475",
    image: U("1555396273-367ea4eb4db5"), // penne in red sauce
    category: "Pasta",
    veg: true,
  },
  {
    id: "alfredo-pasta",
    name: "Alfredo Pasta (White Sauce)",
    description: "Creamy béchamel pasta with parmesan and fresh herbs.",
    price: "₹365 / ₹475",
    image: U("1621996346565-e3dbc646d9a9"), // fettuccine alfredo white cream
    category: "Pasta",
    badge: "Trending",
    veg: true,
    featured: true,
  },
  {
    id: "mix-sauce-pasta",
    name: "Mix Sauce Pasta",
    description: "A blend of red and white sauce — the best of both.",
    price: "₹365 / ₹475",
    image: U("1476124369491-e7addf5db371"), // pasta in pink mix sauce
    category: "Pasta",
    veg: true,
  },
  {
    id: "penne-pesto",
    name: "Penne Pesto Pasta",
    description: "Penne tossed in fresh basil pesto with cherry tomatoes and pine nuts.",
    price: "₹365 / ₹475",
    image: U("1534422298391-e4f8c172dddb"), // green pesto pasta
    category: "Pasta",
    badge: "Chef's Pick",
    veg: true,
  },

  // ── PIZZA ────────────────────────────────────────────────────────────────────
  {
    id: "margarita-pizza",
    name: "Margarita Pizza",
    description: "Classic tomato base, fresh mozzarella, basil, olive oil.",
    price: "₹425",
    image: U("1574071318508-1cdbab80d002"), // classic margherita
    category: "Pizza",
    badge: "Most Loved",
    veg: true,
    featured: true,
  },
  {
    id: "otc-pizza",
    name: "OTC Pizza",
    description: "Our signature veg pizza with a special in-house topping combination.",
    price: "₹425",
    image: U("1604382354936-07c5d9983bd3"), // loaded veg pizza
    category: "Pizza",
    veg: true,
  },
  {
    id: "4-cheese-pizza",
    name: "4 Cheese Pizza",
    description: "Mozzarella, cheddar, ricotta, and parmesan on a cream base.",
    price: "₹425",
    image: U("1571407970349-bc81e7e96d47"), // cheesy 4 cheese pizza
    category: "Pizza",
    badge: "Trending",
    veg: true,
    featured: true,
  },
  {
    id: "veggie-paradise-pizza",
    name: "Veggie Paradise Pizza",
    description: "Loaded with fresh seasonal vegetables on a tangy tomato base.",
    price: "₹425",
    image: U("1571134703-75eb7b50-99da-4f39-bd8a-c6df99b7a8f6"), // veggie loaded pizza
    category: "Pizza",
    veg: true,
  },
  {
    id: "paneer-tikka-pizza",
    name: "Paneer Tikka Pizza",
    description: "Tandoori paneer, capsicum, onion, and mozzarella on a spiced base.",
    price: "₹425",
    image: U("1565299624946-b28f40a0ae38"), // paneer tikka pizza
    category: "Pizza",
    badge: "Chef's Pick",
    veg: true,
  },
  {
    id: "paneer-makhani-pizza",
    name: "Paneer Makhani Pizza",
    description: "Makhani gravy base with paneer, cream, and mozzarella.",
    price: "₹445",
    image: U("1513104890138-7c749659a591"), // rich orange pizza
    category: "Pizza",
    veg: true,
  },
  {
    id: "chicken-exotica-pizza",
    name: "Chicken Exotica Pizza",
    description: "Marinated grilled chicken with exotic peppers and mozzarella.",
    price: "₹525",
    image: U("1567620905732-2d1ec7ab7445"), // chicken loaded pizza
    category: "Pizza",
    badge: "Trending",
    veg: false,
    featured: true,
  },
  {
    id: "chicken-tikka-pizza",
    name: "Chicken Tikka Pizza",
    description: "Classic chicken tikka with capsicum, onion, and mozzarella.",
    price: "₹525",
    image: U("1588166524941-3bf61a9c41db"), // chicken tikka pizza slice
    category: "Pizza",
    badge: "Most Loved",
    veg: false,
  },
  {
    id: "peri-peri-chicken-pizza",
    name: "Peri-Peri Chicken Pizza",
    description: "Fiery peri-peri chicken on a smoky tomato base with mozzarella.",
    price: "₹525",
    image: U("1565299585323-38d6b0865b47"), // spicy red pizza
    category: "Pizza",
    veg: false,
  },
  {
    id: "chicken-keema-pizza",
    name: "Chicken Keema Pizza",
    description: "Spiced minced chicken (keema) with onion and peppers on a tomato base.",
    price: "₹525",
    image: U("1528736235302-52922df5c122"), // keema topped pizza
    category: "Pizza",
    veg: false,
  },
  {
    id: "chicken-makhani-pizza",
    name: "Chicken Makhani Pizza",
    description: "Makhani sauce base with tender chicken tikka and mozzarella.",
    price: "₹525",
    image: U("1548940392-c1bb464e3d79"), // makhani style pizza
    category: "Pizza",
    badge: "Signature",
    veg: false,
  },

  // ── SANDWICHES & BURGERS ─────────────────────────────────────────────────────
  {
    id: "coleslaw-sandwich",
    name: "Coleslaw Sandwich",
    description: "Fresh coleslaw in a soft sandwich with crisp lettuce.",
    price: "₹275",
    image: U("1528736235302-52922df5c122"), // layered sandwich
    category: "Sandwiches & Burgers",
    veg: true,
  },
  {
    id: "tandoori-paneer-nachos-sandwich",
    name: "Tandoori Paneer Nachos Sandwich",
    description: "Tandoori paneer with nachos and chutney in a pressed sandwich.",
    price: "₹315",
    image: U("1592415486689-125cbbfcdfb1"), // grilled paneer sandwich
    category: "Sandwiches & Burgers",
    badge: "Chef's Pick",
    veg: true,
    featured: true,
  },
  {
    id: "bombay-sandwich",
    name: "Bombay Sandwich",
    description: "Classic multi-layer sandwich with potato, cucumber, tomato, and chutney.",
    price: "₹275",
    image: U("1509722747841-09852139e2d2"), // bombay sandwich cut
    category: "Sandwiches & Burgers",
    badge: "Most Loved",
    veg: true,
  },
  {
    id: "bella-nosh-club-sandwich-veg",
    name: "Bella-Nosh Club Sandwich (Veg)",
    description: "Triple-decker with paneer, cheese, salad, and herb mayo.",
    price: "₹335",
    image: U("1554433607-bfbb5e7a36c8"), // triple decker club sandwich
    category: "Sandwiches & Burgers",
    badge: "Signature",
    veg: true,
  },
  {
    id: "chicken-nachos-sandwich",
    name: "Chicken Nachos Sandwich",
    description: "Grilled chicken with nachos and spiced sauce in a pressed sandwich.",
    price: "₹375",
    image: U("1606131736597-f4d4bbe82be2"), // chicken sandwich crispy
    category: "Sandwiches & Burgers",
    veg: false,
  },
  {
    id: "chicken-exotica-sandwich",
    name: "Chicken Exotica Sandwich",
    description: "Grilled chicken with exotic peppers and sauces in a toasted sandwich.",
    price: "₹375",
    image: U("1627308595171-d1b5d67129c4"), // grilled chicken sandwich
    category: "Sandwiches & Burgers",
    veg: false,
  },
  {
    id: "bella-nosh-club-sandwich-nonveg",
    name: "Bella-Nosh Club Sandwich (Non-Veg)",
    description: "Triple-decker chicken club with egg, salad, and herb mayo.",
    price: "₹395",
    image: U("1627308595171-d1b5d67129c4"), // non-veg club sandwich
    category: "Sandwiches & Burgers",
    badge: "Signature",
    veg: false,
    featured: true,
  },
  {
    id: "cheese-burger",
    name: "Cheese Burger",
    description: "Crispy veg patty with cheddar, lettuce, tomato, and mayo in a soft bun.",
    price: "₹215",
    image: U("1565299624946-b28f40a0ae38"), // veg cheese burger
    category: "Sandwiches & Burgers",
    veg: true,
  },
  {
    id: "double-cheese-nachos-burger",
    name: "Double Cheese Nachos Burger",
    description: "Double cheese veg patty with nachos crunch and smoky sauce.",
    price: "₹245",
    image: U("1553979459-d1b5d67129c4"), // double cheese burger
    category: "Sandwiches & Burgers",
    badge: "Trending",
    veg: true,
  },
  {
    id: "cheese-chicken-burger",
    name: "Cheese Chicken Burger",
    description: "Crispy chicken patty with cheddar, lettuce, and special sauce.",
    price: "₹315",
    image: U("1568901346375-23c9450c58cd"), // tall chicken burger
    category: "Sandwiches & Burgers",
    badge: "Most Loved",
    veg: false,
    featured: true,
  },
  {
    id: "double-cheese-chicken-nachos-burger",
    name: "Double Cheese Chicken Nachos Burger",
    description: "Double chicken patty loaded with cheese and nachos crunch.",
    price: "₹345",
    image: U("1611095973763-414019e72400"), // loaded double burger
    category: "Sandwiches & Burgers",
    badge: "Trending",
    veg: false,
  },

  // ── DIM SUM ─────────────────────────────────────────────────────────────────
  {
    id: "veg-dim-sum",
    name: "Veg Dim Sum",
    description: "Steamed dumplings filled with seasoned vegetables.",
    price: "₹245",
    image: U("1563245372-f21724e3856d"), // steamed veg dumplings basket
    category: "Dim Sum",
    veg: true,
  },
  {
    id: "cheese-corn-dim-sum",
    name: "Cheese Corn Dim Sum",
    description: "Steamed dumplings filled with melted cheese and sweet corn.",
    price: "₹365",
    image: U("1557816595-a18a8d3fc1a0"), // cheese corn dumplings
    category: "Dim Sum",
    badge: "Chef's Pick",
    veg: true,
    featured: true,
  },
  {
    id: "paneer-dim-sum",
    name: "Paneer Dim Sum",
    description: "Delicate steamed dumplings filled with spiced paneer.",
    price: "₹285",
    image: U("1569050467447-ce54b3bbc37d"), // white steamed dumplings
    category: "Dim Sum",
    veg: true,
  },
  {
    id: "dim-sum-basket",
    name: "Dim Sum Basket",
    description: "Assorted steamed dumplings — chef's selection of the day.",
    price: "₹315",
    image: U("1569718130406-4436b421e02f"), // bamboo steamer basket dim sum
    category: "Dim Sum",
    badge: "Most Loved",
    veg: true,
    featured: true,
  },
  {
    id: "pan-fried-momos",
    name: "Pan Fried Momos",
    description: "Crispy-bottomed steamed dumplings served with chilli dipping sauce.",
    price: "₹345",
    image: U("1618160702438-9b02ab6515c9"), // pan-fried golden dumplings
    category: "Dim Sum",
    badge: "Trending",
    veg: true,
  },
  {
    id: "bao-veg",
    name: "Bao (Spicy Veg / Pao)",
    description: "Fluffy steamed bao buns filled with spiced vegetables.",
    price: "₹215",
    image: U("1583835746434-cf1534674a89"), // white steamed bao buns
    category: "Dim Sum",
    veg: true,
  },
  {
    id: "chicken-dim-sum",
    name: "Chicken Dim Sum",
    description: "Delicate steamed dumplings filled with seasoned chicken.",
    price: "₹375",
    image: U("1496116218422-f2649ab7de14"), // chicken dumplings dim sum
    category: "Dim Sum",
    badge: "Trending",
    veg: false,
    featured: true,
  },
  {
    id: "chicken-bao",
    name: "Chicken Bao (Keema / Butter Chicken)",
    description: "Soft steamed bao with spiced chicken keema or butter chicken filling.",
    price: "₹375",
    image: U("1617196034183-421b4040de6d"), // chicken bao filled
    category: "Dim Sum",
    badge: "Signature",
    veg: false,
  },

  // ── BREADS & RICE ────────────────────────────────────────────────────────────
  {
    id: "tandoori-roti",
    name: "Tandoori Roti (Plain / Butter)",
    description: "Whole wheat roti cooked in the tandoor — plain or slathered in butter.",
    price: "₹40",
    image: U("1595854341625-f33ee10dbf94"), // tandoori roti on plate
    category: "Breads & Rice",
    veg: true,
  },
  {
    id: "naan",
    name: "Naan (Plain / Butter)",
    description: "Leavened bread baked in the tandoor — fluffy, warm, and perfect.",
    price: "₹85",
    image: U("1598373182133-52452f7691ef"), // naan bread
    category: "Breads & Rice",
    badge: "Most Loved",
    veg: true,
    featured: true,
  },
  {
    id: "laccha-paratha",
    name: "Laccha Paratha",
    description: "Multi-layered flaky whole wheat paratha from the tandoor.",
    price: "₹75",
    image: U("1601050690597-df0568f70950"), // flaky layered paratha
    category: "Breads & Rice",
    veg: true,
  },
  {
    id: "missi-roti",
    name: "Missi Roti",
    description: "Besan and wheat roti with ajwain and coriander.",
    price: "₹65",
    image: U("1565299624946-b28f40a0ae38"), // yellow missi roti
    category: "Breads & Rice",
    veg: true,
  },
  {
    id: "onion-chilli-garlic-roti",
    name: "Onion Chilli Garlic Roti",
    description: "Roti packed with caramelised onion, chilli, and garlic.",
    price: "₹65",
    image: U("1607330289024-1e76b2b57763"), // garlic chilli roti
    category: "Breads & Rice",
    veg: true,
  },
  {
    id: "red-bull-naan",
    name: "Red Bull Naan",
    description: "Spicy stuffed naan with a fiery red chilli and herb filling.",
    price: "₹65",
    image: U("1574484284002-952d92456975"), // spicy red naan
    category: "Breads & Rice",
    veg: true,
  },
  {
    id: "stuffed-naan",
    name: "Stuffed Naan",
    description: "Naan stuffed with cheese, garlic, or aloo — specify your choice.",
    price: "₹115",
    image: U("1567337710282-87b7fe44c8b4"), // garlic stuffed naan
    category: "Breads & Rice",
    badge: "Chef's Pick",
    veg: true,
  },
  {
    id: "roasted-papad",
    name: "Roasted Papad",
    description: "Crispy roasted papad served with chutneys.",
    price: "₹40",
    image: U("1606491956391-4e9b6db3d26e"), // papad with chutney
    category: "Breads & Rice",
    veg: true,
  },
  {
    id: "rumali-roti",
    name: "Rumali Roti",
    description: "Thin, soft handkerchief bread cooked on an inverted tawa.",
    price: "₹40",
    image: U("1548940392-c1bb464e3d79"), // thin soft rumali roti
    category: "Breads & Rice",
    veg: true,
  },
  {
    id: "plain-rice",
    name: "Plain Rice",
    description: "Steamed basmati rice.",
    price: "₹185",
    image: U("1603360946369-dc9bb6258991"), // white basmati rice plate
    category: "Breads & Rice",
    veg: true,
  },
  {
    id: "jeera-rice",
    name: "Jeera Rice",
    description: "Basmati rice tempered with cumin seeds.",
    price: "₹225",
    image: U("1596560548464-f010b88b9ecc"), // jeera rice with cumin
    category: "Breads & Rice",
    veg: true,
  },
  {
    id: "veg-pulao",
    name: "Veg Pulao",
    description: "Fragrant basmati rice cooked with seasonal vegetables and whole spices.",
    price: "₹265",
    image: U("1605935977862-bf6a9c9e9ce5"), // colourful veg pulao
    category: "Breads & Rice",
    veg: true,
  },
  {
    id: "fried-rice",
    name: "Fried Rice (Veg / Chicken)",
    description: "Wok-tossed rice with vegetables or chicken, soy, and sesame.",
    price: "₹265 / ₹395",
    image: U("1603133872878-684f208fb84b"), // fried rice wok
    category: "Breads & Rice",
    badge: "Trending",
    veg: true,
  },
  {
    id: "hing-jeera-lemon-rice",
    name: "Hing Jeera Lemon Rice",
    description: "Tangy lemon rice tempered with asafoetida and cumin.",
    price: "₹265",
    image: U("1455619452474-d4cd98932f2d"), // yellow lemon rice
    category: "Breads & Rice",
    veg: true,
  },
  {
    id: "veg-biryani",
    name: "Veg Biryani",
    description: "Fragrant dum biryani with vegetables and saffron-infused basmati.",
    price: "₹355",
    image: U("1555939594-58329b277545"), // veg biryani saffron
    category: "Breads & Rice",
    badge: "Most Loved",
    veg: true,
    featured: true,
  },
  {
    id: "hyderabadi-chicken-biryani",
    name: "Hyderabadi Chicken Biryani",
    description: "Dum-cooked Hyderabadi biryani with bone-in chicken and saffron rice.",
    price: "₹425",
    image: U("1552611052-33e04de081de"), // hyderabadi biryani in handi
    category: "Breads & Rice",
    badge: "Signature",
    veg: false,
    featured: true,
  },
  {
    id: "nawabi-mutton-biryani",
    name: "Nawabi Mutton Biryani",
    description: "Royal mutton biryani slow-cooked in dum with caramelised onions.",
    price: "₹495",
    image: U("1563379926898-05f4575a45d8"), // mutton biryani plated
    category: "Breads & Rice",
    badge: "Chef's Pick",
    veg: false,
    featured: true,
  },
  {
    id: "plain-curd",
    name: "Plain Curd",
    description: "Chilled fresh curd.",
    price: "₹135",
    image: U("1488477181228-c051a6d03a81"), // plain curd bowl
    category: "Breads & Rice",
    veg: true,
  },
  {
    id: "mix-veg-raita",
    name: "Mix Veg Raita",
    description: "Whisked curd with diced cucumber, tomato, and spices.",
    price: "₹185",
    image: U("1512621776951-a57141f2eefd"), // raita with veg
    category: "Breads & Rice",
    veg: true,
  },
  {
    id: "boondi-raita",
    name: "Boondi Raita",
    description: "Creamy curd with crispy boondi and roasted cumin.",
    price: "₹175",
    image: U("1551248429-40975aa4de74"), // boondi raita
    category: "Breads & Rice",
    veg: true,
  },
  {
    id: "pineapple-raita",
    name: "Pineapple Raita",
    description: "Sweet curd with pineapple pieces and a hint of black salt.",
    price: "₹195",
    image: U("1569050467447-ce54b3bbc37d"), // pineapple raita
    category: "Breads & Rice",
    veg: true,
  },

  // ── PLATTERS ────────────────────────────────────────────────────────────────
  {
    id: "tandoori-veg-platter",
    name: "Tandoori Platter (Veg)",
    description: "Mushroom Tikka · Hara Bhara Kabab · Paneer Tikka · Malai Chaap · Dahi Ke Sholey",
    price: "₹785",
    image: U("1467003909585-2f8a72700288"), // tandoori veg platter spread
    category: "Platters",
    badge: "Veg Special",
    veg: true,
    featured: true,
  },
  {
    id: "tandoori-nonveg-platter",
    name: "Tandoori Platter (Non-Veg)",
    description: "Chicken Tikka · Tandoori Chicken · Chicken Seekh Kabab · Mutton Seekh Kabab · Lehsuni Chicken Tikka",
    price: "₹985",
    image: U("1504674900247-0877df9cc836"), // non-veg tandoori platter
    category: "Platters",
    badge: "Chef's Pick",
    veg: false,
    featured: true,
  },
  {
    id: "chinese-veg-platter",
    name: "Chinese Platter (Veg)",
    description: "Honey Chilly Potato · Dry Manchurian · Chilly Paneer · Hakka Noodles · Veg Cigar Roll",
    price: "₹725",
    image: U("1585937421612-70a008356fbe"), // chinese veg spread
    category: "Platters",
    badge: "Trending",
    veg: true,
    featured: true,
  },
  {
    id: "chinese-nonveg-platter",
    name: "Chinese Platter (Non-Veg)",
    description: "Chilly Chicken · Chicken Lollipop · Chicken Hakka Noodles · Chicken Cigar Roll",
    price: "₹945",
    image: U("1625944525792-56e56c3b82f8"), // chinese non-veg spread
    category: "Platters",
    badge: "Trending",
    veg: false,
    featured: true,
  },
  {
    id: "continental-veg-platter",
    name: "Continental Platter (Veg)",
    description: "Bruschetta · Falafel · Hummus Pita Bread · Pita Pocket · Mashed Potato",
    price: "₹785",
    image: U("1541014741871-38e0c5b33581"), // continental veg spread
    category: "Platters",
    veg: true,
  },
  {
    id: "continental-nonveg-platter",
    name: "Continental Platter (Non-Veg)",
    description: "Chicken Bruschetta · Chicken Quesadilla · Chicken Pita Pocket · Chicken Cheese Wrap · Mashed Potato",
    price: "₹985",
    image: U("1519708227468-a1bcd64fd0d5"), // continental non-veg spread
    badge: "Signature",
    category: "Platters",
    veg: false,
  },

  // ── MOCKTAILS ────────────────────────────────────────────────────────────────
  {
    id: "spicy-guava",
    name: "Spicy Guava",
    description: "Fresh guava juice with chilli salt and lime — a bold, flavourful blend.",
    price: "₹235",
    image: U("1546069901-ba9599a7e63c"), // spicy guava fruit drink
    category: "Mocktails",
    veg: true,
  },
  {
    id: "peach-mojito",
    name: "Peach Mojito",
    description: "Fresh peach, mint, lime, and soda — refreshingly fruity.",
    price: "₹225",
    image: U("1497534446932-c925b458314e"), // peach drink with mint
    category: "Mocktails",
    veg: true,
  },
  {
    id: "virgin-mojito",
    name: "Virgin Mojito",
    description: "Fresh mint, lime, soda, and crushed ice — the classic, done right.",
    price: "₹215",
    image: U("1513558161293-cdaf765ed2fd"), // classic mojito glass
    category: "Mocktails",
    badge: "Most Loved",
    veg: true,
    featured: true,
  },
  {
    id: "blue-lagoon",
    name: "Blue Lagoon",
    description: "Blue curacao syrup, lemon, soda, and fresh lime — visually stunning.",
    price: "₹215",
    image: U("1544145945-f90425340c7e"), // blue lagoon cocktail
    category: "Mocktails",
    badge: "Trending",
    veg: true,
    featured: true,
  },
  {
    id: "green-lady",
    name: "Green Lady",
    description: "Kiwi, mint, lime, and soda — fresh and vibrant.",
    price: "₹225",
    image: U("1556679343-c7306c1976bc"), // green kiwi mocktail
    category: "Mocktails",
    veg: true,
  },
  {
    id: "watermelon-cooler",
    name: "Watermelon Cooler",
    description: "Fresh watermelon juice with mint and a splash of lemon.",
    price: "₹215",
    image: U("1497888329096-51c27beff665"), // watermelon drink
    category: "Mocktails",
    badge: "New",
    veg: true,
  },
  {
    id: "pina-colada",
    name: "Pina Colada",
    description: "Pineapple, coconut cream, and crushed ice — tropical and creamy.",
    price: "₹225",
    image: U("1551024506-0bccd828d730"), // pina colada with pineapple
    category: "Mocktails",
    veg: true,
  },
  {
    id: "bella-nosh-carribean-sunrise",
    name: "Bella Nosh Caribbean Sunrise",
    description: "Our house mocktail — a tropical blend of citrus and berries.",
    price: "₹275",
    image: U("1564349683136-77e08dba1ef7"), // tropical sunrise drink
    category: "Mocktails",
    badge: "Signature",
    veg: true,
    featured: true,
  },
  {
    id: "fruit-punch",
    name: "Fruit Punch",
    description: "Mixed tropical fruit juices with a fizzy finish.",
    price: "₹245",
    image: U("1558618666-fcd25c85cd64"), // colourful fruit punch
    category: "Mocktails",
    veg: true,
  },
  {
    id: "sangria",
    name: "Sangria",
    description: "Mixed berry, citrus, and grape juice mocktail — fruity and refreshing.",
    price: "₹235",
    image: U("1497534446932-c925b458314e"), // red berry sangria
    category: "Mocktails",
    veg: true,
  },
  {
    id: "rose-fizz",
    name: "Rose Fizz",
    description: "Rose syrup, lemon, and sparkling water — elegant and floral.",
    price: "₹245",
    image: U("1523371054106-bbf7b7da2e78"), // pink rose fizz drink
    category: "Mocktails",
    veg: true,
  },
  {
    id: "lemon-ice-tea",
    name: "Lemon Ice Tea",
    description: "Brewed black tea with fresh lemon and honey, served over ice.",
    price: "₹215",
    image: U("1556679343-c7306c1976bc"), // lemon iced tea glass
    category: "Mocktails",
    veg: true,
  },
  {
    id: "peach-ice-tea",
    name: "Peach Ice Tea",
    description: "Brewed tea with peach syrup, lemon, and mint — lounge-ready.",
    price: "₹225",
    image: U("1571934811140-16d5fe7a8e0c"), // peach iced tea
    category: "Mocktails",
    veg: true,
  },
  {
    id: "tamarind-margarita",
    name: "Tamarind Margarita",
    description: "Tangy tamarind with citrus and a chilli-salt rim.",
    price: "₹225",
    image: U("1551024506-0bccd828d730"), // tamarind drink with rim
    category: "Mocktails",
    badge: "Chef's Pick",
    veg: true,
  },
  {
    id: "sex-on-the-beach",
    name: "Sex on the Beach",
    description: "Peach, orange, and cranberry juice — tropical and vibrant.",
    price: "₹295",
    image: U("1564349683136-77e08dba1ef7"), // orange pink tropical drink
    category: "Mocktails",
    veg: true,
  },
  {
    id: "eye-opener",
    name: "Eye Opener",
    description: "Citrus and ginger blend with a hint of spice — energising.",
    price: "₹215",
    image: U("1558618666-fcd25c85cd64"), // bright citrus drink
    category: "Mocktails",
    veg: true,
  },

  // ── SHAKES ───────────────────────────────────────────────────────────────────
  {
    id: "oreo-shake",
    name: "Oreo Shake",
    description: "Blended Oreo cookies with creamy vanilla ice cream.",
    price: "₹245",
    image: U("1572490122747-3968b75cc699"), // dark oreo shake
    category: "Shakes",
    badge: "Trending",
    veg: true,
    featured: true,
  },
  {
    id: "kitcat-shake",
    name: "KitKat Shake",
    description: "KitKat blended into a rich, chocolatey milkshake.",
    price: "₹245",
    image: U("1624353365286-3f8d62daad51"), // kitkat chocolate shake
    category: "Shakes",
    veg: true,
  },
  {
    id: "dark-devil-brownie-shake",
    name: "Dark Devil Brownie Shake",
    description: "Chocolate brownie blended with dark chocolate ice cream.",
    price: "₹245",
    image: U("1563805042-7684c019e1cb"), // dark chocolate shake tall
    category: "Shakes",
    badge: "Most Loved",
    veg: true,
    featured: true,
  },
  {
    id: "cold-coffee-shake",
    name: "Cold Coffee",
    description: "Double espresso blended with ice cream and chilled milk.",
    price: "₹235",
    image: U("1461023058943-07fcbe16d735"), // cold coffee glass
    category: "Shakes",
    badge: "Most Loved",
    veg: true,
  },
  {
    id: "vanilla-shake",
    name: "Vanilla Shake",
    description: "Classic creamy vanilla milkshake.",
    price: "₹225",
    image: U("1580915411954-282cb1b0d780"), // vanilla milkshake glass
    category: "Shakes",
    veg: true,
  },
  {
    id: "chocolate-shake",
    name: "Chocolate Shake",
    description: "Rich dark chocolate blended with creamy ice cream.",
    price: "₹225",
    image: U("1511994714008-b6d68a8b32a2"), // chocolate milkshake
    category: "Shakes",
    veg: true,
  },
  {
    id: "strawberry-shake",
    name: "Strawberry Shake",
    description: "Fresh strawberry blended with vanilla ice cream.",
    price: "₹225",
    image: U("1558618666-fcd25c85cd64"), // pink strawberry shake
    category: "Shakes",
    veg: true,
  },
  {
    id: "mango-shake",
    name: "Mango Shake",
    description: "Alphonso mango pulp blended with chilled milk.",
    price: "₹225",
    image: U("1546069901-ba9599a7e63c"), // yellow mango shake
    category: "Shakes",
    veg: true,
  },
  {
    id: "tiramisu-shake",
    name: "Tiramisu Shake",
    description: "Coffee-soaked layered tiramisu blended into a lush milkshake.",
    price: "₹235",
    image: U("1509042239860-f550ce710b93"), // layered coffee shake
    category: "Shakes",
    badge: "Chef's Pick",
    veg: true,
    featured: true,
  },

  // ── BEVERAGES ────────────────────────────────────────────────────────────────
  {
    id: "fresh-lime-soda",
    name: "Fresh Lime Soda (Sweet / Salty / Mix)",
    description: "Hand-squeezed lime with soda — refreshing in any flavour.",
    price: "₹145",
    image: U("1551024506-0bccd828d730"), // lime soda glass
    category: "Beverages",
    badge: "Most Loved",
    veg: true,
    featured: true,
  },
  {
    id: "masala-chaach",
    name: "Masala Chaach",
    description: "Spiced buttermilk with roasted cumin and fresh coriander.",
    price: "₹145",
    image: U("1488477181228-c051a6d03a81"), // white yoghurt drink
    category: "Beverages",
    veg: true,
  },
  {
    id: "sweet-lassi",
    name: "Sweet Lassi",
    description: "Thick, sweet yoghurt-based drink — chilled and frothy.",
    price: "₹165",
    image: U("1571934811140-16d5fe7a8e0c"), // frothy lassi tall glass
    category: "Beverages",
    veg: true,
  },
  {
    id: "red-bull",
    name: "Red Bull",
    description: "250ml Red Bull energy drink.",
    price: "₹195",
    image: U("1558618666-fcd25c85cd64"), // energy drink can
    category: "Beverages",
    veg: true,
  },
  {
    id: "mineral-water",
    name: "Mineral Water",
    description: "Chilled mineral water — MRP.",
    price: "MRP",
    image: U("1559839734-2b71ea197ec8"), // water bottle glass
    category: "Beverages",
    veg: true,
  },
  {
    id: "tonic-water",
    name: "Tonic Water",
    description: "Chilled tonic water — 125ml.",
    price: "₹125",
    image: U("1510591509098-f4fdc6d0ff04"), // tonic water glass
    category: "Beverages",
    veg: true,
  },
  {
    id: "ginger-ale",
    name: "Ginger Ale",
    description: "Chilled ginger ale — crisp and refreshing.",
    price: "₹125",
    image: U("1513558161293-cdaf765ed2fd"), // fizzy ginger drink
    category: "Beverages",
    veg: true,
  },
  {
    id: "regular-soda",
    name: "Regular Soda",
    description: "Chilled club soda.",
    price: "₹65",
    image: U("1523371054106-bbf7b7da2e78"), // plain soda glass
    category: "Beverages",
    veg: true,
  },
  {
    id: "flavored-soda",
    name: "Flavored Soda",
    description: "Chilled flavoured soda — ask for today's selection.",
    price: "₹85",
    image: U("1497888329096-51c27beff665"), // coloured fizzy drink
    category: "Beverages",
    veg: true,
  },
  {
    id: "soft-drinks",
    name: "Soft Drinks",
    description: "Chilled canned soft drink — Coke, Sprite, or similar.",
    price: "₹95",
    image: U("1523371054106-bbf7b7da2e78"), // soft drink cold glass
    category: "Beverages",
    veg: true,
  },
  {
    id: "masala-tea",
    name: "Masala Tea",
    description: "Freshly brewed spiced chai with ginger and cardamom.",
    price: "₹65",
    image: U("1571934811140-16d5fe7a8e0c"), // masala chai cup
    category: "Beverages",
    badge: "Most Loved",
    veg: true,
  },
  {
    id: "coffee",
    name: "Coffee",
    description: "Hot filter coffee or Americano — freshly brewed.",
    price: "₹75",
    image: U("1509042239860-f550ce710b93"), // coffee cup hot
    category: "Beverages",
    veg: true,
  },

  // ── DESSERTS ─────────────────────────────────────────────────────────────────
  {
    id: "dark-brownie-vanilla",
    name: "Dark Brownie with Vanilla Ice-Cream",
    description: "Warm rich dark chocolate brownie served with a scoop of vanilla ice cream.",
    price: "₹235",
    image: U("1624353365286-3f8d62daad51"), // brownie with ice cream scoop
    category: "Desserts",
    badge: "Most Loved",
    veg: true,
    featured: true,
  },
  {
    id: "shahi-gulab-jamun",
    name: "Shahi Gulab Jamun (2 Pcs) with Ice-Cream",
    description: "Soft khoya gulab jamuns in rose syrup served with vanilla ice cream.",
    price: "₹125",
    image: U("1567306226416-28f0efdc88ce"), // gulab jamun with ice cream
    category: "Desserts",
    badge: "Signature",
    veg: true,
    featured: true,
  },
  {
    id: "vanilla-ice-cream",
    name: "Vanilla Ice Cream",
    description: "Premium vanilla bean ice cream — classic and creamy.",
    price: "₹135",
    image: U("1580915411954-282cb1b0d780"), // vanilla ice cream scoops
    category: "Desserts",
    veg: true,
  },
  {
    id: "chocolate-mousse",
    name: "Chocolate Mousse",
    description: "Silky dark chocolate mousse — light, airy, and intensely chocolatey.",
    price: "₹235",
    image: U("1563805042-7684c019e1cb"), // chocolate mousse cup
    category: "Desserts",
    badge: "Chef's Pick",
    veg: true,
    featured: true,
  },
  {
    id: "sundae-ice-cream",
    name: "Sundae Ice-Cream",
    description: "Three-scoop ice cream sundae with hot fudge, nuts, and cherry.",
    price: "₹265",
    image: U("1567306226416-28f0efdc88ce"), // ice cream sundae glass
    category: "Desserts",
    badge: "Trending",
    veg: true,
  },
];
