export type Category = "food" | "groceries" | "medicines" | "others";

type Item = {
  id: number;
  title: string;
  price: number;
  distance: number;
  category: Category;
  description: string;
};

export const categoryItems: Record<Category, Item[]> = {
  food: [
    {
      id: 1,
      title: "Pizza Margherita",
      price: 15.99,
      distance: 0.8,
      category: "food",
      description: "Classic Italian pizza with tomato sauce and mozzarella",
    },
    {
      id: 2,
      title: "Chicken Burger",
      price: 12.99,
      distance: 1.2,
      category: "food",
      description: "Grilled chicken burger with fresh vegetables",
    },
    {
      id: 3,
      title: "Sushi Roll Set",
      price: 24.99,
      distance: 1.5,
      category: "food",
      description: "Assorted sushi rolls with wasabi and soy sauce",
    },
  ],
  groceries: [
    {
      id: 4,
      title: "Fresh Vegetables Pack",
      price: 19.99,
      distance: 0.5,
      category: "groceries",
      description: "Assorted fresh vegetables including tomatoes, lettuce, and carrots",
    },
    {
      id: 5,
      title: "Milk and Bread Bundle",
      price: 8.99,
      distance: 0.7,
      category: "groceries",
      description: "Fresh milk and whole grain bread",
    },
    {
      id: 6,
      title: "Fruits Basket",
      price: 25.99,
      distance: 1.0,
      category: "groceries",
      description: "Seasonal fruits selection including apples, oranges, and bananas",
    },
  ],
  medicines: [
    {
      id: 7,
      title: "Cold & Flu Medicine",
      price: 12.99,
      distance: 0.3,
      category: "medicines",
      description: "Over-the-counter medicine for cold and flu symptoms",
    },
    {
      id: 8,
      title: "First Aid Kit",
      price: 29.99,
      distance: 0.6,
      category: "medicines",
      description: "Basic first aid supplies and bandages",
    },
    {
      id: 9,
      title: "Pain Relief Tablets",
      price: 8.99,
      distance: 0.9,
      category: "medicines",
      description: "Generic pain relief medication",
    },
  ],
  others: [
    {
      id: 10,
      title: "Document Delivery",
      price: 15,
      distance: 1.2,
      category: "others",
      description: "Express document delivery service",
    },
  ],
};

export const communityOrders: Item[] = [
  {
    id: 101,
    title: "Grocery Shopping Help",
    price: 20,
    distance: 0.5,
    category: "groceries",
    description: "Need help picking up groceries for elderly neighbor",
  },
  {
    id: 102,
    title: "Medicine Delivery",
    price: 15,
    distance: 0.8,
    category: "medicines",
    description: "Pick up prescription from pharmacy for someone with mobility issues",
  },
  {
    id: 103,
    title: "Food Delivery Request",
    price: 18,
    distance: 1.2,
    category: "food",
    description: "Help deliver dinner to a busy family",
  },
];