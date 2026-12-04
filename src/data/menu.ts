import type { Dish } from '../types/menu'

export const dishes: Dish[] = [
  {
    "id": "filet",
    "name": "Filet Mignon",
    "category": "Main Courses",
    "price": 4600,
    "description": "Rosemary-crusted beef filet with a deep, glossy shallot jus.",
    "ingredients": "Beef filet, rosemary, shallot, butter, beef jus",
    "allergens": "Milk",
    "photo": "images/dishes/filet.webp",
    "alt": "A seared filet with rosemary on a dark ceramic plate"
  },
  {
    "id": "risotto",
    "name": "Truffle Risotto",
    "category": "Main Courses",
    "price": 3000,
    "description": "Slow-stirred Carnaroli rice finished with shaved black truffle.",
    "ingredients": "Carnaroli rice, black truffle, Parmigiano Reggiano, butter, vegetable stock",
    "allergens": "Milk, celery",
    "photo": "images/dishes/risotto.webp",
    "alt": "Black truffle shaved over creamy risotto"
  },
  {
    "id": "ravioli",
    "name": "Lobster Ravioli",
    "category": "Seafood",
    "price": 3400,
    "description": "Hand-folded pasta in a silky butter sauce made from lobster shells.",
    "ingredients": "Lobster, egg pasta, fennel, shellfish butter",
    "allergens": "Crustaceans, wheat, egg, milk",
    "photo": "images/dishes/ravioli.webp",
    "alt": "Golden lobster ravioli in a warm shellfish butter sauce"
  },
  {
    "id": "burrata",
    "name": "Burrata Salad",
    "category": "Starters",
    "price": 1700,
    "description": "Creamy burrata, bright tomatoes, and basil oil.",
    "ingredients": "Burrata, heirloom tomatoes, basil, olive oil",
    "allergens": "Milk",
    "vegetarian": true,
    "photo": "images/dishes/burrata.webp",
    "alt": "Burrata with tomatoes and fresh basil"
  },
  {
    "id": "mushroom",
    "name": "Wild Mushroom Pasta",
    "category": "Pasta",
    "price": 2700,
    "description": "Wide ribbons of pappardelle with a ragù of woodland mushrooms and thyme.",
    "ingredients": "Egg pappardelle, porcini, chanterelles, thyme, aged Italian hard cheese",
    "allergens": "Wheat, egg, milk",
    "photo": "images/dishes/mushroom.webp",
    "alt": "Pappardelle ribbons with wild mushrooms"
  },
  {
    "id": "tiramisu",
    "name": "Tiramisu",
    "category": "Desserts",
    "price": 1200,
    "description": "Layers of espresso-soaked savoiardi, mascarpone, and bitter cocoa.",
    "ingredients": "Savoiardi, mascarpone, espresso, cocoa, eggs",
    "allergens": "Wheat, milk, egg",
    "vegetarian": true,
    "photo": "images/dishes/tiramisu.webp",
    "alt": "A layered slice of tiramisu dusted with cocoa"
  },
  {
    "id": "arancini",
    "name": "Porcini Arancini",
    "category": "Starters",
    "price": 1400,
    "description": "Crisp rice croquettes with a soft center of porcini and smoked scamorza.",
    "ingredients": "Rice, porcini, scamorza, breadcrumbs, eggs",
    "allergens": "Wheat, milk, egg",
    "vegetarian": true
  },
  {
    "id": "carpaccio",
    "name": "Beef Carpaccio",
    "category": "Starters",
    "price": 1900,
    "description": "Thinly sliced beef with fried capers, rocket, and lemon.",
    "ingredients": "Beef, capers, rocket, lemon, Parmigiano Reggiano",
    "allergens": "Milk"
  },
  {
    "id": "artichokes",
    "name": "Roman Artichokes",
    "category": "Starters",
    "price": 1500,
    "description": "Tender artichoke hearts braised with garlic and fresh mint.",
    "ingredients": "Artichokes, garlic, olive oil, mint, lemon",
    "allergens": "None listed",
    "vegetarian": true
  },
  {
    "id": "scallops",
    "name": "Seared Scallops",
    "category": "Seafood",
    "price": 3300,
    "description": "Golden scallops over cauliflower purée with brown butter.",
    "ingredients": "Scallops, cauliflower, butter, hazelnuts",
    "allergens": "Molluscs, milk, hazelnuts"
  },
  {
    "id": "branzino",
    "name": "Sea Bass",
    "category": "Seafood",
    "price": 3600,
    "description": "Crisp-skinned sea bass, fennel, and preserved lemon.",
    "ingredients": "Sea bass, fennel, lemon, olives",
    "allergens": "Fish"
  },
  {
    "id": "octopus",
    "name": "Grilled Octopus",
    "category": "Seafood",
    "price": 2800,
    "description": "Charred octopus with white beans and parsley salsa verde.",
    "ingredients": "Octopus, cannellini beans, parsley, anchovy, capers",
    "allergens": "Molluscs, fish"
  },
  {
    "id": "osso",
    "name": "Osso Buco",
    "category": "Main Courses",
    "price": 3900,
    "description": "Slow-braised veal shank with saffron polenta and fresh gremolata.",
    "ingredients": "Veal, polenta, saffron, celery, lemon, parsley, butter",
    "allergens": "Celery, milk"
  },
  {
    "id": "eggplant",
    "name": "Melanzane alla Parmigiana",
    "category": "Main Courses",
    "price": 2400,
    "description": "Roasted aubergine layered with tomato, mozzarella, and fresh basil.",
    "ingredients": "Aubergine, tomatoes, mozzarella, basil, vegetarian hard cheese",
    "allergens": "Milk",
    "vegetarian": true
  },
  {
    "id": "chicken",
    "name": "Pollo al Limone",
    "category": "Main Courses",
    "price": 2900,
    "description": "Lemon-roasted chicken with crisp potatoes and rosemary.",
    "ingredients": "Chicken, lemon, potatoes, rosemary, butter",
    "allergens": "Milk"
  },
  {
    "id": "cacio",
    "name": "Cacio e Pepe",
    "category": "Pasta",
    "price": 2200,
    "description": "Tonnarelli dressed with aged pecorino and freshly cracked black pepper.",
    "ingredients": "Tonnarelli, Pecorino Romano, black pepper",
    "allergens": "Wheat, egg, milk"
  },
  {
    "id": "tagliatelle",
    "name": "Tagliatelle al Ragù",
    "category": "Pasta",
    "price": 2600,
    "description": "Fresh egg tagliatelle folded through a long-cooked beef ragù.",
    "ingredients": "Egg tagliatelle, beef, tomato, onion, celery, carrot",
    "allergens": "Wheat, egg, celery"
  },
  {
    "id": "gnocchi",
    "name": "Ricotta Gnocchi",
    "category": "Pasta",
    "price": 2500,
    "description": "Soft ricotta dumplings with sage, brown butter, and a little lemon zest.",
    "ingredients": "Ricotta, wheat flour, sage, butter, eggs, lemon",
    "allergens": "Wheat, milk, egg",
    "vegetarian": true
  },
  {
    "id": "panna",
    "name": "Vanilla Panna Cotta",
    "category": "Desserts",
    "price": 1100,
    "description": "Vanilla custard set just enough to cradle a spoonful of berries.",
    "ingredients": "Cream, vanilla, gelatin, forest berries",
    "allergens": "Milk"
  },
  {
    "id": "affogato",
    "name": "Hazelnut Affogato",
    "category": "Desserts",
    "price": 1000,
    "description": "Hazelnut gelato served with a shot of hot Italian espresso.",
    "ingredients": "Hazelnut gelato, espresso",
    "allergens": "Milk, hazelnuts",
    "vegetarian": true
  },
  {
    "id": "torta",
    "name": "Torta Caprese",
    "category": "Desserts",
    "price": 1300,
    "description": "A dense almond and dark chocolate cake with orange zest.",
    "ingredients": "Almonds, dark chocolate, eggs, butter, orange",
    "allergens": "Almonds, egg, milk",
    "vegetarian": true
  },
  {
    "id": "spritz",
    "name": "Blood Orange Spritz",
    "category": "Beverages",
    "price": 900,
    "description": "A zero-proof blood orange aperitivo brightened with sparkling water.",
    "ingredients": "Blood orange, rosemary, sparkling water",
    "allergens": "None listed",
    "vegetarian": true
  },
  {
    "id": "pear",
    "name": "Pear & Sage Soda",
    "category": "Beverages",
    "price": 800,
    "description": "Fresh pear cordial, garden sage, and a squeeze of lemon.",
    "ingredients": "Pear, sage, lemon, sparkling water",
    "allergens": "None listed",
    "vegetarian": true
  },
  {
    "id": "espresso",
    "name": "Espresso",
    "category": "Beverages",
    "price": 400,
    "description": "A short pull of a dark Italian roast with a cocoa finish.",
    "ingredients": "Arabica coffee, water",
    "allergens": "None listed",
    "vegetarian": true
  }
]

export const signatures = dishes.filter((dish) => dish.photo)
