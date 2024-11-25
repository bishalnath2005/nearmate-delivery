export type Category = "food" | "groceries" | "medicines" | "others";

type Item = {
  id: number;
  title: string;
  price: number;
  distance: number;
  category: Category;
  description: string;
  imageUrl: string;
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
      imageUrl: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=500&h=500&fit=crop",
    },
    {
      id: 2,
      title: "Chicken Burger",
      price: 12.99,
      distance: 1.2,
      category: "food",
      description: "Grilled chicken burger with fresh vegetables",
      imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&h=500&fit=crop",
    },
    {
      id: 3,
      title: "Sushi Roll Set",
      price: 24.99,
      distance: 1.5,
      category: "food",
      description: "Assorted sushi rolls with wasabi and soy sauce",
      imageUrl: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500&h=500&fit=crop",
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
      imageUrl: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500&h=500&fit=crop",
    },
    {
      id: 5,
      title: "Milk and Bread Bundle",
      price: 8.99,
      distance: 0.7,
      category: "groceries",
      description: "Fresh milk and whole grain bread",
      imageUrl: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500&h=500&fit=crop",
    },
    {
      id: 6,
      title: "Fruits Basket",
      price: 25.99,
      distance: 1.0,
      category: "groceries",
      description: "Seasonal fruits selection including apples, oranges, and bananas",
      imageUrl: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=500&h=500&fit=crop",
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
      imageUrl: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&h=500&fit=crop",
    },
    {
      id: 8,
      title: "First Aid Kit",
      price: 29.99,
      distance: 0.6,
      category: "medicines",
      description: "Basic first aid supplies and bandages",
      imageUrl: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=500&h=500&fit=crop",
    },
    {
      id: 9,
      title: "Pain Relief Tablets",
      price: 8.99,
      distance: 0.9,
      category: "medicines",
      description: "Generic pain relief medication",
      imageUrl: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&h=500&fit=crop",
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
      imageUrl: "https://images.unsplash.com/photo-1586769852044-692d6e3703f0?w=500&h=500&fit=crop",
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
    imageUrl: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&h=500&fit=crop",
  },
  {
    id: 102,
    title: "Medicine Delivery",
    price: 15,
    distance: 0.8,
    category: "medicines",
    description: "Pick up prescription from pharmacy for someone with mobility issues",
    imageUrl: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&h=500&fit=crop",
  },
  {
    id: 103,
    title: "Food Delivery Request",
    price: 18,
    distance: 1.2,
    category: "food",
    description: "Help deliver dinner to a busy family",
    imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500&h=500&fit=crop",
  },
];

<lov-add-dependency>@types/firebase@3.2.1</lov-add-dependency>