const dishesList = [
  {
    "id": 1,
    "name": "Kadhai Paneer",
    "description": "Paneer cubes in spicy onion gravy with onions and capsicum cubes.",
    "image":"https://placehold.co/300x200/F4BFBF/422402?text=Kadhai+Paneer",
    "mealType": "MAIN COURSE",
    "type": "VEG",
    "ingredients": [
      { "name": "Paneer", "quantity": "200g" },
      { "name": "Onion", "quantity": "2 large" },
      { "name": "Capsicum", "quantity": "1 large" },
      { "name": "Tomato Puree", "quantity": "1 cup" }
    ]
  },
  {
    "id": 2,
    "name": "Butter Chicken",
    "description": "Tender chicken cooked in creamy tomato gravy.",
    "image": "https://placehold.co/300x200/F4BFBF/422402?text=Butter+Chicken",
    "mealType": "MAIN COURSE",
    "type": "NON-VEG",
    "ingredients": [
      { "name": "Chicken", "quantity": "300g" },
      { "name": "Butter", "quantity": "50g" },
      { "name": "Tomato Puree", "quantity": "1.5 cups" },
      { "name": "Cream", "quantity": "3 tbsp" }
    ]
  },
  {
    "id": 3,
    "name": "Dal Tadka",
    "description": "Yellow lentils tempered with ghee, garlic, and spices.",
    "image": "https://placehold.co/300x200/F7E8B3/422402?text=Dal+Tadka",
    "mealType": "MAIN COURSE",
    "type": "VEG",
    "ingredients": [
      { "name": "Toor Dal", "quantity": "1 cup" },
      { "name": "Ghee", "quantity": "2 tbsp" },
      { "name": "Garlic", "quantity": "4 cloves" },
      { "name": "Cumin Seeds", "quantity": "1 tsp" }
    ]
  },
  {
    "id": 4,
    "name": "Chicken Biryani",
    "description": "Fragrant basmati rice cooked with chicken and spices.",
    "image": "https://placehold.co/300x200/F7D8B3/422402?text=Chicken+Biryani",
    "mealType": "MAIN COURSE",
    "type": "NON-VEG",
    "ingredients": [
      { "name": "Basmati Rice", "quantity": "1.5 cups" },
      { "name": "Chicken", "quantity": "300g" },
      { "name": "Biryani Masala", "quantity": "2 tbsp" },
      { "name": "Onion", "quantity": "2 sliced" }
    ]
  },
  {
    "id": 5,
    "name": "Mutton Rogan Josh",
    "description": "Slow-cooked mutton curry with Kashmiri spices.",
    "image": "https://placehold.co/300x200/F7C3B3/422402?text=Rogan+Josh",
    "mealType": "MAIN COURSE",
    "type": "NON-VEG",
    "ingredients": [
      { "name": "Mutton", "quantity": "300g" },
      { "name": "Onion", "quantity": "2 medium" },
      { "name": "Ghee", "quantity": "2 tbsp" }
    ]
  },
  {
    "id": 6,
    "name": "Malai Kofta",
    "description": "Fried paneer balls in creamy gravy.",
    "image": "https://placehold.co/300x200/F7E4B3/422402?text=Malai+Kofta",
    "mealType": "MAIN COURSE",
    "type": "VEG",
    "ingredients": [
      { "name": "Paneer", "quantity": "150g" },
      { "name": "Potato", "quantity": "1 medium" },
      { "name": "Cream", "quantity": "2 tbsp" }
    ]
  },
  {
    "id": 7,
    "name": "Paneer Tikka",
    "description": "Paneer cubes marinated and grilled with capsicum and onions.",
    "image": "https://placehold.co/300x200/F7E2B3/422402?text=Paneer+Tikka",
    "mealType": "STARTER",
    "type": "VEG",
    "ingredients": [
      { "name": "Paneer", "quantity": "200g" },
      { "name": "Capsicum", "quantity": "1 medium" },
      { "name": "Onion", "quantity": "1 medium" },
      { "name": "Yogurt", "quantity": "1/4 cup" }
    ]
  },
  {
    "id": 8,
    "name": "Chicken Tikka",
    "description": "Chicken pieces marinated in yogurt and grilled to perfection.",
    "image": "https://placehold.co/300x200/F7B3B3/422402?text=Chicken+Tikka",
    "mealType": "STARTER",
    "type": "NON-VEG",
    "ingredients": [
      { "name": "Chicken", "quantity": "250g" },
      { "name": "Yogurt", "quantity": "1/2 cup" },
      { "name": "Spices", "quantity": "2 tbsp" }
    ]
  },
  {
    "id": 9,
    "name": "Hara Bhara Kabab",
    "description": "Spinach and peas patties served with mint chutney.",
    "image": "https://placehold.co/300x200/C8F7B3/422402?text=Hara+Bhara+Kabab",
    "mealType": "STARTER",
    "type": "VEG",
    "ingredients": [
      { "name": "Spinach", "quantity": "1 cup" },
      { "name": "Green Peas", "quantity": "1/2 cup" },
      { "name": "Potato", "quantity": "1 medium" },
      { "name": "Bread Crumbs", "quantity": "1/4 cup" }
    ]
  },
  {
    "id": 10,
    "name": "Fish Fry",
    "description": "Crispy fried fish with spices.",
    "image": "https://placehold.co/300x200/B3D7F7/422402?text=Fish+Fry",
    "mealType": "STARTER",
    "type": "NON-VEG",
    "ingredients": [
      { "name": "Fish", "quantity": "250g" },
      { "name": "Lemon Juice", "quantity": "1 tbsp" },
      { "name": "Spices", "quantity": "2 tbsp" }
    ]
  },
  {
    "id": 11,
    "name": "Spring Rolls",
    "description": "Crispy fried rolls stuffed with vegetables.",
    "image": "https://placehold.co/300x200/F7F7B3/422402?text=Spring+Rolls",
    "mealType": "STARTER",
    "type": "VEG",
    "ingredients": [
      { "name": "Cabbage", "quantity": "1 cup shredded" },
      { "name": "Carrot", "quantity": "1 medium" },
      { "name": "Spring Roll Sheets", "quantity": "6 pcs" }
    ]
  },
  {
    "id": 12,
    "name": "Tandoori Chicken",
    "description": "Chicken marinated with yogurt and spices, cooked in tandoor.",
    "image": "https://placehold.co/300x200/F7C3E3/422402?text=Tandoori+Chicken",
    "mealType": "STARTER",
    "type": "NON-VEG",
    "ingredients": [
      { "name": "Chicken Leg", "quantity": "2 pcs" },
      { "name": "Yogurt", "quantity": "1/2 cup" },
      { "name": "Spices", "quantity": "3 tbsp" }
    ]
  },
  {
    "id": 13,
    "name": "Veg Pulao",
    "description": "Fragrant rice cooked with vegetables.",
    "image": "https://placehold.co/300x200/C8F7E3/422402?text=Veg+Pulao",
    "mealType": "SIDES",
    "type": "VEG",
    "ingredients": [
      { "name": "Basmati Rice", "quantity": "1 cup" },
      { "name": "Mixed Vegetables", "quantity": "1 cup" },
      { "name": "Spices", "quantity": "1 tbsp" }
    ]
  },
  {
    "id": 14,
    "name": "Jeera Rice",
    "description": "Basmati rice cooked with cumin seeds and ghee.",
    "image": "https://placehold.co/300x200/F7F7B3/422402?text=Jeera+Rice",
    "mealType": "SIDES",
    "type": "VEG",
    "ingredients": [
      { "name": "Basmati Rice", "quantity": "1 cup" },
      { "name": "Ghee", "quantity": "1 tbsp" },
      { "name": "Cumin Seeds", "quantity": "1 tsp" }
    ]
  },
  {
    "id": 15,
    "name": "Raita",
    "description": "Curd mixed with cucumber and spices.",
    "image": "https://placehold.co/300x200/F7B3D7/422402?text=Raita",
    "mealType": "SIDES",
    "type": "VEG",
    "ingredients": [
      { "name": "Curd", "quantity": "1 cup" },
      { "name": "Cucumber", "quantity": "1 small" },
      { "name": "Spices", "quantity": "1 tsp" }
    ]
  },
  {
    "id": 16,
    "name": "Garlic Naan",
    "description": "Soft tandoori naan topped with garlic and butter.",
    "image": "https://placehold.co/300x200/F7E3D7/422402?text=Garlic+Naan",
    "mealType": "SIDES",
    "type": "VEG",
    "ingredients": [
      { "name": "Wheat Flour", "quantity": "2 cups" },
      { "name": "Garlic", "quantity": "3 cloves" },
      { "name": "Butter", "quantity": "2 tbsp" }
    ]
  },
  {
    "id": 17,
    "name": "Papad",
    "description": "Crispy fried or roasted papad served as accompaniment.",
    "image": "https://placehold.co/300x200/F7E7B3/422402?text=Papad",
    "mealType": "SIDES",
    "type": "VEG",
    "ingredients": [
      { "name": "Urad Dal Papad", "quantity": "4 pcs" },
      { "name": "Oil", "quantity": "for frying" }
    ]
  },
  {
    "id": 18,
    "name": "Masala Fries",
    "description": "French fries tossed with Indian spices.",
    "image": "https://placehold.co/300x200/F7D7B3/422402?text=Masala+Fries",
    "mealType": "SIDES",
    "type": "VEG",
    "ingredients": [
      { "name": "Potato", "quantity": "3 medium" },
      { "name": "Chaat Masala", "quantity": "1 tsp" },
      { "name": "Salt", "quantity": "to taste" }
    ]
  },
  {
    "id": 19,
    "name": "Gulab Jamun",
    "description": "Soft fried milk balls soaked in sugar syrup.",
    "image": "https://placehold.co/300x200/F7B3E2/422402?text=Gulab+Jamun",
    "mealType": "DESSERT",
    "type": "VEG",
    "ingredients": [
      { "name": "Khoya", "quantity": "200g" },
      { "name": "Sugar Syrup", "quantity": "1 cup" }
    ]
  },
  {
    "id": 20,
    "name": "Rasgulla",
    "description": "Soft spongy cheese balls soaked in sugar syrup.",
    "image": "https://placehold.co/300x200/F7B3FF/422402?text=Rasgulla",
    "mealType": "DESSERT",
    "type": "VEG",
    "ingredients": [
      { "name": "Chenna", "quantity": "200g" },
      { "name": "Sugar", "quantity": "1 cup" }
    ]
  },
  {
    "id": 21,
    "name": "Jalebi",
    "description": "Crispy fried spirals dipped in sugar syrup.",
    "image": "https://placehold.co/300x200/F7F3B3/422402?text=Jalebi",
    "mealType": "DESSERT",
    "type": "VEG",
    "ingredients": [
      { "name": "Maida", "quantity": "1 cup" },
      { "name": "Sugar Syrup", "quantity": "1 cup" }
    ]
  },
  {
    "id": 22,
    "name": "Chocolate Brownie",
    "description": "Rich chocolate brownie served with ice cream.",
    "image": "https://placehold.co/300x200/B3F7D7/422402?text=Brownie",
    "mealType": "DESSERT",
    "type": "VEG",
    "ingredients": [
      { "name": "Cocoa Powder", "quantity": "1/2 cup" },
      { "name": "Flour", "quantity": "1 cup" },
      { "name": "Sugar", "quantity": "1 cup" }
    ]
  },
  {
    "id": 23,
    "name": "Fruit Salad",
    "description": "Chilled seasonal fruits with cream.",
    "image": "https://placehold.co/300x200/B3F7F7/422402?text=Fruit+Salad",
    "mealType": "DESSERT",
    "type": "VEG",
    "ingredients": [
      { "name": "Mixed Fruits", "quantity": "1 bowl" },
      { "name": "Cream", "quantity": "2 tbsp" }
    ]
  },
  {
    "id": 24,
    "name": "Ice Cream Sundae",
    "description": "Scoops of ice cream with nuts and chocolate syrup.",
    "image": "https://placehold.co/300x200/E3F7B3/422402?text=Sundae",
    "mealType": "DESSERT",
    "type": "VEG",
    "ingredients": [
      { "name": "Ice Cream", "quantity": "3 scoops" },
      { "name": "Chocolate Syrup", "quantity": "2 tbsp" }
    ]
  },
  {
    "id": 25,
    "name": "Chicken Lollipop",
    "description": "Crispy fried chicken wings tossed in spicy sauce.",
    "image": "https://placehold.co/300x200/F7C3A3/422402?text=Chicken+Lollipop",
    "mealType": "STARTER",
    "type": "NON-VEG",
    "ingredients": [
      { "name": "Chicken Wings", "quantity": "6 pcs" },
      { "name": "Cornflour", "quantity": "1/4 cup" },
      { "name": "Spices", "quantity": "1 tbsp" }
    ]
  },
  {
    "id": 26,
    "name": "Veg Manchurian",
    "description": "Deep-fried vegetable balls tossed in spicy sauce.",
    "image": "https://placehold.co/300x200/F7D3B3/422402?text=Veg+Manchurian",
    "mealType": "STARTER",
    "type": "VEG",
    "ingredients": [
      { "name": "Cabbage", "quantity": "1 cup" },
      { "name": "Carrot", "quantity": "1/2 cup" },
      { "name": "Cornflour", "quantity": "2 tbsp" }
    ]
  },
  {
    "id": 27,
    "name": "Veg Korma",
    "description": "Mixed vegetables in rich cashew-based gravy.",
    "image": "https://placehold.co/300x200/F7E7E3/422402?text=Veg+Korma",
    "mealType": "MAIN COURSE",
    "type": "VEG",
    "ingredients": [
      { "name": "Mixed Vegetables", "quantity": "1 cup" },
      { "name": "Cashew Paste", "quantity": "2 tbsp" },
      { "name": "Cream", "quantity": "2 tbsp" }
    ]
  },
  {
    "id": 28,
    "name": "Egg Curry",
    "description": "Boiled eggs cooked in spiced tomato-onion gravy.",
    "image": "https://placehold.co/300x200/E3F7D3/422402?text=Egg+Curry",
    "mealType": "MAIN COURSE",
    "type": "NON-VEG",
    "ingredients": [
      { "name": "Boiled Eggs", "quantity": "3 pcs" },
      { "name": "Onion", "quantity": "1 large" },
      { "name": "Tomato Puree", "quantity": "1 cup" }
    ]
  },
  {
    "id": 29,
    "name": "Curd Rice",
    "description": "South Indian rice dish mixed with curd and tempered spices.",
    "image": "https://placehold.co/300x200/D3F7E3/422402?text=Curd+Rice",
    "mealType": "SIDES",
    "type": "VEG",
    "ingredients": [
      { "name": "Rice", "quantity": "1 cup" },
      { "name": "Curd", "quantity": "1 cup" },
      { "name": "Tempering", "quantity": "1 tsp" }
    ]
  },
  {
    "id": 30,
    "name": "Payasam",
    "description": "Traditional South Indian dessert made with milk and jaggery.",
    "image": "https://placehold.co/300x200/F7D3F7/422402?text=Payasam",
    "mealType": "DESSERT",
    "type": "VEG",
    "ingredients": [
      { "name": "Milk", "quantity": "2 cups" },
      { "name": "Jaggery", "quantity": "1/2 cup" },
      { "name": "Vermicelli", "quantity": "1/2 cup" }
    ]
  }
];

export default dishesList
