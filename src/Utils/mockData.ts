// Mock Data for Frontend-only Operation
export interface MockUser {
  userId: number;
  name: string;
  email: string;
  password: string;
  role: "Customer" | "RestaurantOwner" | "Admin";
  phone: string;
  address: string;
  zipCode: string;
  cardId: number;
  token: string;
}

export interface MockRestaurant {
  id: number;
  name: string;
  rating: number;
  location: string;
  description: string;
  category: string;
  avgDeliveryTime: number;
  managerId: number;
  contactInfo: string;
  operatingHours: string;
  imageUrl: string;
  totalRevenue: number;
  totalSuccessOrders: number;
  totalOrders: number;
  totalCancelledOrders: number;
}

export interface MockFoodItem {
  foodItemId: number;
  restaurantId: number;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  isAvailable: boolean;
  category: string;
}

export interface MockOrder {
  orderId: number;
  userId: number;
  restaurantId: number;
  orderStatus: string;
  totalPrice: number;
  deliveryAddress: string;
  orderDate: string;
  paymentMethod: string;
  orderItems: Array<{
    foodItemId: number;
    quantity: number;
    price: number;
    foodItemName: string;
  }>;
}

export interface MockReview {
  reviewId: number;
  userId: number;
  restaurantId: number;
  rating: number;
  comment: string;
  date: string;
}

// Initial seed data
export const INITIAL_MOCK_DATA = {
  users: [
    {
      userId: 1,
      name: "Admin User",
      email: "admin@test.com",
      password: "admin123",
      role: "Admin" as const,
      phone: "555-0001",
      address: "123 Admin St",
      zipCode: "12345",
      cardId: 1,
      token: "mock-token-admin-1",
    },
    {
      userId: 2,
      name: "John Customer",
      email: "customer@test.com",
      password: "customer123",
      role: "Customer" as const,
      phone: "555-0002",
      address: "456 Customer Ave",
      zipCode: "12346",
      cardId: 2,
      token: "mock-token-customer-2",
    },
    {
      userId: 3,
      name: "Jane Owner",
      email: "owner@test.com",
      password: "owner123",
      role: "RestaurantOwner" as const,
      phone: "555-0003",
      address: "789 Owner Blvd",
      zipCode: "12347",
      cardId: 3,
      token: "mock-token-owner-3",
    },
    {
      userId: 4,
      name: "Mike Owner",
      email: "owner2@test.com",
      password: "owner123",
      role: "RestaurantOwner" as const,
      phone: "555-0004",
      address: "321 Business St",
      zipCode: "12348",
      cardId: 4,
      token: "mock-token-owner-4",
    },
  ] as MockUser[],

  restaurants: [
    {
      id: 1,
      name: "Pizza Palace",
      rating: 4.5,
      location: "123 Main St, City",
      description: "Authentic Italian pizza and pasta",
      category: "Italian",
      avgDeliveryTime: 30,
      managerId: 3,
      contactInfo: "555-1234",
      operatingHours: "11:00 AM - 10:00 PM",
      imageUrl: "/src/assets/slider1.jpg",
      totalRevenue: 15000,
      totalSuccessOrders: 120,
      totalOrders: 125,
      totalCancelledOrders: 5,
    },
    {
      id: 2,
      name: "Burger Barn",
      rating: 4.2,
      location: "456 Oak Ave, City",
      description: "Gourmet burgers and fries",
      category: "American",
      avgDeliveryTime: 25,
      managerId: 4,
      contactInfo: "555-5678",
      operatingHours: "10:00 AM - 11:00 PM",
      imageUrl: "/src/assets/slider2.jpg",
      totalRevenue: 12000,
      totalSuccessOrders: 100,
      totalOrders: 105,
      totalCancelledOrders: 5,
    },
    {
      id: 3,
      name: "Sushi Supreme",
      rating: 4.8,
      location: "789 Pine Rd, City",
      description: "Fresh sushi and Japanese cuisine",
      category: "Japanese",
      avgDeliveryTime: 35,
      managerId: 3,
      contactInfo: "555-9012",
      operatingHours: "12:00 PM - 9:00 PM",
      imageUrl: "/src/assets/slider3.jpg",
      totalRevenue: 18000,
      totalSuccessOrders: 90,
      totalOrders: 92,
      totalCancelledOrders: 2,
    },
  ] as MockRestaurant[],

  foodItems: [
    // Pizza Palace items
    {
      foodItemId: 1,
      restaurantId: 1,
      name: "Margherita Pizza",
      price: 12.99,
      description: "Classic tomato and mozzarella",
      imageUrl: "/src/assets/food_background.jpg",
      isAvailable: true,
      category: "Pizza",
    },
    {
      foodItemId: 2,
      restaurantId: 1,
      name: "Pepperoni Pizza",
      price: 14.99,
      description: "Loaded with pepperoni",
      imageUrl: "/src/assets/food_background.jpg",
      isAvailable: true,
      category: "Pizza",
    },
    {
      foodItemId: 3,
      restaurantId: 1,
      name: "Pasta Carbonara",
      price: 13.99,
      description: "Creamy pasta with bacon",
      imageUrl: "/src/assets/food_background.jpg",
      isAvailable: true,
      category: "Pasta",
    },
    // Burger Barn items
    {
      foodItemId: 4,
      restaurantId: 2,
      name: "Classic Burger",
      price: 9.99,
      description: "Beef patty with lettuce and tomato",
      imageUrl: "/src/assets/food_background.jpg",
      isAvailable: true,
      category: "Burgers",
    },
    {
      foodItemId: 5,
      restaurantId: 2,
      name: "Cheese Burger",
      price: 10.99,
      description: "Classic burger with cheese",
      imageUrl: "/src/assets/food_background.jpg",
      isAvailable: true,
      category: "Burgers",
    },
    {
      foodItemId: 6,
      restaurantId: 2,
      name: "French Fries",
      price: 4.99,
      description: "Crispy golden fries",
      imageUrl: "/src/assets/food_background.jpg",
      isAvailable: true,
      category: "Sides",
    },
    // Sushi Supreme items
    {
      foodItemId: 7,
      restaurantId: 3,
      name: "California Roll",
      price: 11.99,
      description: "Crab, avocado, and cucumber",
      imageUrl: "/src/assets/food_background.jpg",
      isAvailable: true,
      category: "Rolls",
    },
    {
      foodItemId: 8,
      restaurantId: 3,
      name: "Salmon Nigiri",
      price: 8.99,
      description: "Fresh salmon on rice",
      imageUrl: "/src/assets/food_background.jpg",
      isAvailable: true,
      category: "Nigiri",
    },
    {
      foodItemId: 9,
      restaurantId: 3,
      name: "Tuna Roll",
      price: 10.99,
      description: "Fresh tuna roll",
      imageUrl: "/src/assets/food_background.jpg",
      isAvailable: true,
      category: "Rolls",
    },
  ] as MockFoodItem[],

  orders: [
    {
      orderId: 1,
      userId: 2,
      restaurantId: 1,
      orderStatus: "delivered",
      totalPrice: 27.98,
      deliveryAddress: "456 Customer Ave",
      orderDate: new Date(Date.now() - 86400000).toISOString(),
      paymentMethod: "card",
      orderItems: [
        {
          foodItemId: 1,
          quantity: 1,
          price: 12.99,
          foodItemName: "Margherita Pizza",
        },
        {
          foodItemId: 2,
          quantity: 1,
          price: 14.99,
          foodItemName: "Pepperoni Pizza",
        },
      ],
    },
    {
      orderId: 2,
      userId: 2,
      restaurantId: 2,
      orderStatus: "pending",
      totalPrice: 15.98,
      deliveryAddress: "456 Customer Ave",
      orderDate: new Date().toISOString(),
      paymentMethod: "card",
      orderItems: [
        {
          foodItemId: 4,
          quantity: 1,
          price: 9.99,
          foodItemName: "Classic Burger",
        },
        {
          foodItemId: 6,
          quantity: 1,
          price: 4.99,
          foodItemName: "French Fries",
        },
      ],
    },
  ] as MockOrder[],

  reviews: [
    {
      reviewId: 1,
      userId: 2,
      restaurantId: 1,
      rating: 5,
      comment: "Amazing pizza! Best in town!",
      date: new Date(Date.now() - 172800000).toISOString(),
    },
    {
      reviewId: 2,
      userId: 2,
      restaurantId: 3,
      rating: 5,
      comment: "Fresh sushi, highly recommend",
      date: new Date(Date.now() - 259200000).toISOString(),
    },
  ] as MockReview[],
};

// Storage keys
export const STORAGE_KEYS = {
  USERS: "mockData_users",
  RESTAURANTS: "mockData_restaurants",
  FOOD_ITEMS: "mockData_foodItems",
  ORDERS: "mockData_orders",
  REVIEWS: "mockData_reviews",
  INITIALIZED: "mockData_initialized",
};

