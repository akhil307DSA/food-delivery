// Mock restaurant and menu data
export const restaurants = [
  {
    id: "burger-palace",
    name: "Burger Palace",
    cuisine: "American · Burgers · Fast Food",
    rating: 4.5,
    reviews: 1240,
    deliveryTime: "25-35 min",
    deliveryFee: 2.99,
    minOrder: 10,
    image: "🍔",
    gradient: "linear-gradient(135deg, #ff6b35, #ff8f61)",
    featured: true,
    tags: ["Popular", "Top Rated"],
    menu: [
      { id: "bp-1", name: "Classic Smash Burger", description: "Double patty, American cheese, pickles, special sauce on a brioche bun", price: 12.99, image: "🍔", category: "Burgers", popular: true },
      { id: "bp-2", name: "BBQ Bacon Burger", description: "Angus beef, crispy bacon, cheddar, onion rings, smoky BBQ sauce", price: 14.99, image: "🥓", category: "Burgers", popular: true },
      { id: "bp-3", name: "Mushroom Swiss Burger", description: "Sautéed mushrooms, Swiss cheese, garlic aioli on toasted sourdough", price: 13.99, image: "🍄", category: "Burgers" },
      { id: "bp-4", name: "Loaded Fries", description: "Crispy fries topped with cheese sauce, bacon bits, jalapeños", price: 8.99, image: "🍟", category: "Sides", popular: true },
      { id: "bp-5", name: "Onion Rings", description: "Beer-battered thick-cut onion rings with ranch dip", price: 6.99, image: "🧅", category: "Sides" },
      { id: "bp-6", name: "Milkshake", description: "Thick creamy shake — choose Vanilla, Chocolate, or Strawberry", price: 5.99, image: "🥤", category: "Drinks" },
      { id: "bp-7", name: "Craft Root Beer", description: "Artisanal root beer, ice cold", price: 3.99, image: "🍺", category: "Drinks" },
    ],
  },
  {
    id: "sushi-master",
    name: "Sushi Master",
    cuisine: "Japanese · Sushi · Asian",
    rating: 4.8,
    reviews: 890,
    deliveryTime: "30-45 min",
    deliveryFee: 3.99,
    minOrder: 15,
    image: "🍣",
    gradient: "linear-gradient(135deg, #2979ff, #448aff)",
    featured: true,
    tags: ["Premium", "Top Rated"],
    menu: [
      { id: "sm-1", name: "Salmon Nigiri (4 pcs)", description: "Fresh Atlantic salmon over seasoned rice", price: 10.99, image: "🍣", category: "Nigiri", popular: true },
      { id: "sm-2", name: "Tuna Sashimi (6 pcs)", description: "Premium bluefin tuna, thinly sliced", price: 14.99, image: "🐟", category: "Sashimi", popular: true },
      { id: "sm-3", name: "Dragon Roll", description: "Shrimp tempura, avocado, eel sauce, sesame seeds", price: 16.99, image: "🐉", category: "Specialty Rolls", popular: true },
      { id: "sm-4", name: "Rainbow Roll", description: "California roll topped with assorted sashimi", price: 15.99, image: "🌈", category: "Specialty Rolls" },
      { id: "sm-5", name: "Miso Soup", description: "Traditional miso with tofu, seaweed, and scallions", price: 4.99, image: "🍜", category: "Soups" },
      { id: "sm-6", name: "Edamame", description: "Steamed and salted soybean pods", price: 5.99, image: "🫛", category: "Starters" },
      { id: "sm-7", name: "Green Tea Ice Cream", description: "Creamy matcha-flavored ice cream", price: 6.99, image: "🍵", category: "Desserts" },
    ],
  },
  {
    id: "pizza-artisan",
    name: "Pizza Artisan",
    cuisine: "Italian · Pizza · Pasta",
    rating: 4.6,
    reviews: 2100,
    deliveryTime: "20-30 min",
    deliveryFee: 1.99,
    minOrder: 12,
    image: "🍕",
    gradient: "linear-gradient(135deg, #e53935, #ef5350)",
    featured: true,
    tags: ["Best Seller", "Fast Delivery"],
    menu: [
      { id: "pa-1", name: "Margherita Pizza", description: "San Marzano tomatoes, fresh mozzarella, basil, EVOO", price: 13.99, image: "🍕", category: "Pizzas", popular: true },
      { id: "pa-2", name: "Pepperoni Supreme", description: "Double pepperoni, mozzarella, oregano on hand-tossed dough", price: 15.99, image: "🍕", category: "Pizzas", popular: true },
      { id: "pa-3", name: "Truffle Mushroom Pizza", description: "Wild mushrooms, truffle oil, fontina, arugula", price: 18.99, image: "🍄", category: "Pizzas" },
      { id: "pa-4", name: "Spaghetti Bolognese", description: "Slow-cooked ragù, parmesan, fresh herbs", price: 14.99, image: "🍝", category: "Pasta", popular: true },
      { id: "pa-5", name: "Garlic Bread", description: "Toasted ciabatta with roasted garlic butter and herbs", price: 5.99, image: "🥖", category: "Sides" },
      { id: "pa-6", name: "Tiramisu", description: "Classic Italian dessert with mascarpone and espresso", price: 8.99, image: "🍰", category: "Desserts" },
      { id: "pa-7", name: "Italian Soda", description: "Sparkling water with your choice of fruit syrup", price: 3.99, image: "🥤", category: "Drinks" },
    ],
  },
  {
    id: "taco-fiesta",
    name: "Taco Fiesta",
    cuisine: "Mexican · Tacos · Burritos",
    rating: 4.4,
    reviews: 760,
    deliveryTime: "20-30 min",
    deliveryFee: 2.49,
    minOrder: 10,
    image: "🌮",
    gradient: "linear-gradient(135deg, #00c853, #69f0ae)",
    featured: false,
    tags: ["Value Pick"],
    menu: [
      { id: "tf-1", name: "Street Tacos (3 pcs)", description: "Corn tortillas, carne asada, onion, cilantro, lime", price: 10.99, image: "🌮", category: "Tacos", popular: true },
      { id: "tf-2", name: "Al Pastor Tacos (3 pcs)", description: "Marinated pork, pineapple, salsa verde", price: 11.99, image: "🌮", category: "Tacos" },
      { id: "tf-3", name: "Loaded Burrito", description: "Rice, beans, cheese, pico de gallo, sour cream, guac", price: 13.99, image: "🌯", category: "Burritos", popular: true },
      { id: "tf-4", name: "Quesadilla", description: "Flour tortilla, melted cheese, grilled chicken, peppers", price: 11.99, image: "🧀", category: "Quesadillas" },
      { id: "tf-5", name: "Chips & Guacamole", description: "Fresh-made guacamole with warm tortilla chips", price: 7.99, image: "🥑", category: "Sides", popular: true },
      { id: "tf-6", name: "Churros", description: "Cinnamon-sugar churros with chocolate dipping sauce", price: 6.99, image: "🍩", category: "Desserts" },
      { id: "tf-7", name: "Horchata", description: "Traditional rice drink with cinnamon and vanilla", price: 4.99, image: "🥛", category: "Drinks" },
    ],
  },
  {
    id: "thai-orchid",
    name: "Thai Orchid",
    cuisine: "Thai · Curry · Noodles",
    rating: 4.7,
    reviews: 580,
    deliveryTime: "30-40 min",
    deliveryFee: 3.49,
    minOrder: 12,
    image: "🍜",
    gradient: "linear-gradient(135deg, #ab47bc, #ce93d8)",
    featured: false,
    tags: ["Authentic"],
    menu: [
      { id: "to-1", name: "Pad Thai", description: "Stir-fried rice noodles, shrimp, peanuts, bean sprouts, lime", price: 14.99, image: "🍜", category: "Noodles", popular: true },
      { id: "to-2", name: "Green Curry", description: "Coconut milk, Thai basil, bamboo shoots, your choice of protein", price: 15.99, image: "🍛", category: "Curries", popular: true },
      { id: "to-3", name: "Massaman Curry", description: "Rich curry with potatoes, peanuts, and slow-braised beef", price: 16.99, image: "🍛", category: "Curries" },
      { id: "to-4", name: "Tom Yum Soup", description: "Hot and sour soup with shrimp, mushrooms, lemongrass", price: 9.99, image: "🍲", category: "Soups", popular: true },
      { id: "to-5", name: "Spring Rolls (4 pcs)", description: "Crispy rolls with vegetables and sweet chili dip", price: 7.99, image: "🥟", category: "Starters" },
      { id: "to-6", name: "Mango Sticky Rice", description: "Sweet coconut sticky rice with fresh mango slices", price: 8.99, image: "🥭", category: "Desserts" },
      { id: "to-7", name: "Thai Iced Tea", description: "Creamy, sweet black tea with condensed milk", price: 4.99, image: "🧋", category: "Drinks" },
    ],
  },
  {
    id: "wok-express",
    name: "Wok Express",
    cuisine: "Chinese · Stir Fry · Dim Sum",
    rating: 4.3,
    reviews: 430,
    deliveryTime: "25-35 min",
    deliveryFee: 2.99,
    minOrder: 10,
    image: "🥡",
    gradient: "linear-gradient(135deg, #ffc107, #ffca28)",
    featured: false,
    tags: ["Quick Bites"],
    menu: [
      { id: "we-1", name: "Kung Pao Chicken", description: "Spicy diced chicken with peanuts, chili peppers, Sichuan peppercorn", price: 13.99, image: "🍗", category: "Mains", popular: true },
      { id: "we-2", name: "Sweet & Sour Pork", description: "Crispy pork, bell peppers, pineapple in tangy sauce", price: 14.99, image: "🐷", category: "Mains" },
      { id: "we-3", name: "Dim Sum Platter", description: "Assorted steamed dumplings — har gow, siu mai, and more", price: 16.99, image: "🥟", category: "Dim Sum", popular: true },
      { id: "we-4", name: "Fried Rice", description: "Wok-tossed jasmine rice with egg, vegetables, and soy", price: 10.99, image: "🍚", category: "Rice" },
      { id: "we-5", name: "Chow Mein", description: "Stir-fried egg noodles with vegetables and your choice of protein", price: 12.99, image: "🍜", category: "Noodles" },
      { id: "we-6", name: "Egg Drop Soup", description: "Silky egg ribbons in savory chicken broth", price: 5.99, image: "🍲", category: "Soups" },
      { id: "we-7", name: "Fortune Cookies", description: "Crispy cookies with a surprise message inside", price: 2.99, image: "🥠", category: "Desserts" },
    ],
  },
];

export function getRestaurant(id) {
  return restaurants.find((r) => r.id === id) || null;
}

export function getFeaturedRestaurants() {
  return restaurants.filter((r) => r.featured);
}

export function searchRestaurants(query) {
  const q = query.toLowerCase();
  return restaurants.filter(
    (r) =>
      r.name.toLowerCase().includes(q) ||
      r.cuisine.toLowerCase().includes(q) ||
      r.tags.some((t) => t.toLowerCase().includes(q))
  );
}
