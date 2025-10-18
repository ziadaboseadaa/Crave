// Mock Storage Service - Handles all data operations without backend
import {
  INITIAL_MOCK_DATA,
  STORAGE_KEYS,
  MockUser,
  MockRestaurant,
  MockFoodItem,
  MockOrder,
  MockReview,
} from "./mockData";

// Initialize localStorage with seed data if not already initialized
export const initializeMockData = () => {
  if (!localStorage.getItem(STORAGE_KEYS.INITIALIZED)) {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(INITIAL_MOCK_DATA.users));
    localStorage.setItem(STORAGE_KEYS.RESTAURANTS, JSON.stringify(INITIAL_MOCK_DATA.restaurants));
    localStorage.setItem(STORAGE_KEYS.FOOD_ITEMS, JSON.stringify(INITIAL_MOCK_DATA.foodItems));
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(INITIAL_MOCK_DATA.orders));
    localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(INITIAL_MOCK_DATA.reviews));
    localStorage.setItem(STORAGE_KEYS.INITIALIZED, "true");
  }
};

// Generic storage helpers
const getFromStorage = <T>(key: string): T[] => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
};

const saveToStorage = <T>(key: string, data: T[]) => {
  localStorage.setItem(key, JSON.stringify(data));
};

// User operations
export const mockUserService = {
  getAll: (): MockUser[] => getFromStorage<MockUser>(STORAGE_KEYS.USERS),

  getById: (userId: number): MockUser | undefined => {
    const users = getFromStorage<MockUser>(STORAGE_KEYS.USERS);
    return users.find((u) => u.userId === userId);
  },

  getByEmail: (email: string): MockUser | undefined => {
    const users = getFromStorage<MockUser>(STORAGE_KEYS.USERS);
    return users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  },

  getByToken: (token: string): MockUser | undefined => {
    const users = getFromStorage<MockUser>(STORAGE_KEYS.USERS);
    return users.find((u) => u.token === token);
  },

  create: (user: Omit<MockUser, "userId" | "token">): MockUser => {
    const users = getFromStorage<MockUser>(STORAGE_KEYS.USERS);
    const newUser: MockUser = {
      ...user,
      userId: Math.max(0, ...users.map((u) => u.userId)) + 1,
      token: `mock-token-${user.role.toLowerCase()}-${Date.now()}`,
    };
    users.push(newUser);
    saveToStorage(STORAGE_KEYS.USERS, users);
    return newUser;
  },

  update: (userId: number, updates: Partial<MockUser>): MockUser | null => {
    const users = getFromStorage<MockUser>(STORAGE_KEYS.USERS);
    const index = users.findIndex((u) => u.userId === userId);
    if (index === -1) return null;
    users[index] = { ...users[index], ...updates };
    saveToStorage(STORAGE_KEYS.USERS, users);
    return users[index];
  },

  delete: (userId: number): boolean => {
    const users = getFromStorage<MockUser>(STORAGE_KEYS.USERS);
    const filtered = users.filter((u) => u.userId !== userId);
    if (filtered.length === users.length) return false;
    saveToStorage(STORAGE_KEYS.USERS, filtered);
    return true;
  },

  authenticate: (email: string, password: string): MockUser | null => {
    const user = mockUserService.getByEmail(email);
    if (user && user.password === password) {
      return user;
    }
    return null;
  },
};

// Restaurant operations
export const mockRestaurantService = {
  getAll: (): MockRestaurant[] => getFromStorage<MockRestaurant>(STORAGE_KEYS.RESTAURANTS),

  getById: (id: number): MockRestaurant | undefined => {
    const restaurants = getFromStorage<MockRestaurant>(STORAGE_KEYS.RESTAURANTS);
    return restaurants.find((r) => r.id === id);
  },

  getByManagerId: (managerId: number): MockRestaurant[] => {
    const restaurants = getFromStorage<MockRestaurant>(STORAGE_KEYS.RESTAURANTS);
    return restaurants.filter((r) => r.managerId === managerId);
  },

  create: (restaurant: Omit<MockRestaurant, "id">): MockRestaurant => {
    const restaurants = getFromStorage<MockRestaurant>(STORAGE_KEYS.RESTAURANTS);
    const newRestaurant: MockRestaurant = {
      ...restaurant,
      id: Math.max(0, ...restaurants.map((r) => r.id)) + 1,
    };
    restaurants.push(newRestaurant);
    saveToStorage(STORAGE_KEYS.RESTAURANTS, restaurants);
    return newRestaurant;
  },

  update: (id: number, updates: Partial<MockRestaurant>): MockRestaurant | null => {
    const restaurants = getFromStorage<MockRestaurant>(STORAGE_KEYS.RESTAURANTS);
    const index = restaurants.findIndex((r) => r.id === id);
    if (index === -1) return null;
    restaurants[index] = { ...restaurants[index], ...updates };
    saveToStorage(STORAGE_KEYS.RESTAURANTS, restaurants);
    return restaurants[index];
  },

  delete: (id: number): boolean => {
    const restaurants = getFromStorage<MockRestaurant>(STORAGE_KEYS.RESTAURANTS);
    const filtered = restaurants.filter((r) => r.id !== id);
    if (filtered.length === restaurants.length) return false;
    saveToStorage(STORAGE_KEYS.RESTAURANTS, filtered);
    return true;
  },
};

// Food Item operations
export const mockFoodItemService = {
  getAll: (): MockFoodItem[] => getFromStorage<MockFoodItem>(STORAGE_KEYS.FOOD_ITEMS),

  getById: (foodItemId: number): MockFoodItem | undefined => {
    const items = getFromStorage<MockFoodItem>(STORAGE_KEYS.FOOD_ITEMS);
    return items.find((f) => f.foodItemId === foodItemId);
  },

  getByRestaurantId: (restaurantId: number): MockFoodItem[] => {
    const items = getFromStorage<MockFoodItem>(STORAGE_KEYS.FOOD_ITEMS);
    return items.filter((f) => f.restaurantId === restaurantId);
  },

  create: (item: Omit<MockFoodItem, "foodItemId">): MockFoodItem => {
    const items = getFromStorage<MockFoodItem>(STORAGE_KEYS.FOOD_ITEMS);
    const newItem: MockFoodItem = {
      ...item,
      foodItemId: Math.max(0, ...items.map((f) => f.foodItemId)) + 1,
    };
    items.push(newItem);
    saveToStorage(STORAGE_KEYS.FOOD_ITEMS, items);
    return newItem;
  },

  update: (foodItemId: number, updates: Partial<MockFoodItem>): MockFoodItem | null => {
    const items = getFromStorage<MockFoodItem>(STORAGE_KEYS.FOOD_ITEMS);
    const index = items.findIndex((f) => f.foodItemId === foodItemId);
    if (index === -1) return null;
    items[index] = { ...items[index], ...updates };
    saveToStorage(STORAGE_KEYS.FOOD_ITEMS, items);
    return items[index];
  },

  delete: (foodItemId: number): boolean => {
    const items = getFromStorage<MockFoodItem>(STORAGE_KEYS.FOOD_ITEMS);
    const filtered = items.filter((f) => f.foodItemId !== foodItemId);
    if (filtered.length === items.length) return false;
    saveToStorage(STORAGE_KEYS.FOOD_ITEMS, filtered);
    return true;
  },
};

// Order operations
export const mockOrderService = {
  getAll: (): MockOrder[] => getFromStorage<MockOrder>(STORAGE_KEYS.ORDERS),

  getById: (orderId: number): MockOrder | undefined => {
    const orders = getFromStorage<MockOrder>(STORAGE_KEYS.ORDERS);
    return orders.find((o) => o.orderId === orderId);
  },

  getByUserId: (userId: number): MockOrder[] => {
    const orders = getFromStorage<MockOrder>(STORAGE_KEYS.ORDERS);
    return orders.filter((o) => o.userId === userId);
  },

  getByRestaurantId: (restaurantId: number): MockOrder[] => {
    const orders = getFromStorage<MockOrder>(STORAGE_KEYS.ORDERS);
    return orders.filter((o) => o.restaurantId === restaurantId);
  },

  create: (order: Omit<MockOrder, "orderId">): MockOrder => {
    const orders = getFromStorage<MockOrder>(STORAGE_KEYS.ORDERS);
    const newOrder: MockOrder = {
      ...order,
      orderId: Math.max(0, ...orders.map((o) => o.orderId)) + 1,
      orderDate: new Date().toISOString(),
    };
    orders.push(newOrder);
    saveToStorage(STORAGE_KEYS.ORDERS, orders);
    
    // Update restaurant statistics
    const restaurant = mockRestaurantService.getById(order.restaurantId);
    if (restaurant) {
      mockRestaurantService.update(order.restaurantId, {
        totalOrders: restaurant.totalOrders + 1,
      });
    }
    
    return newOrder;
  },

  updateStatus: (orderId: number, status: string): MockOrder | null => {
    const orders = getFromStorage<MockOrder>(STORAGE_KEYS.ORDERS);
    const index = orders.findIndex((o) => o.orderId === orderId);
    if (index === -1) return null;
    
    const oldStatus = orders[index].orderStatus;
    orders[index] = { ...orders[index], orderStatus: status };
    saveToStorage(STORAGE_KEYS.ORDERS, orders);
    
    // Update restaurant statistics
    const restaurant = mockRestaurantService.getById(orders[index].restaurantId);
    if (restaurant) {
      const updates: Partial<MockRestaurant> = {};
      
      if (status === "delivered" && oldStatus !== "delivered") {
        updates.totalSuccessOrders = restaurant.totalSuccessOrders + 1;
        updates.totalRevenue = restaurant.totalRevenue + orders[index].totalPrice;
      }
      
      if (status === "cancelled" && oldStatus !== "cancelled") {
        updates.totalCancelledOrders = restaurant.totalCancelledOrders + 1;
      }
      
      if (Object.keys(updates).length > 0) {
        mockRestaurantService.update(orders[index].restaurantId, updates);
      }
    }
    
    return orders[index];
  },

  delete: (orderId: number): boolean => {
    const orders = getFromStorage<MockOrder>(STORAGE_KEYS.ORDERS);
    const filtered = orders.filter((o) => o.orderId !== orderId);
    if (filtered.length === orders.length) return false;
    saveToStorage(STORAGE_KEYS.ORDERS, filtered);
    return true;
  },
};

// Review operations
export const mockReviewService = {
  getAll: (): MockReview[] => getFromStorage<MockReview>(STORAGE_KEYS.REVIEWS),

  getById: (reviewId: number): MockReview | undefined => {
    const reviews = getFromStorage<MockReview>(STORAGE_KEYS.REVIEWS);
    return reviews.find((r) => r.reviewId === reviewId);
  },

  getByRestaurantId: (restaurantId: number): MockReview[] => {
    const reviews = getFromStorage<MockReview>(STORAGE_KEYS.REVIEWS);
    return reviews.filter((r) => r.restaurantId === restaurantId);
  },

  getByUserId: (userId: number): MockReview[] => {
    const reviews = getFromStorage<MockReview>(STORAGE_KEYS.REVIEWS);
    return reviews.filter((r) => r.userId === userId);
  },

  create: (review: Omit<MockReview, "reviewId" | "date">): MockReview => {
    const reviews = getFromStorage<MockReview>(STORAGE_KEYS.REVIEWS);
    const newReview: MockReview = {
      ...review,
      reviewId: Math.max(0, ...reviews.map((r) => r.reviewId)) + 1,
      date: new Date().toISOString(),
    };
    reviews.push(newReview);
    saveToStorage(STORAGE_KEYS.REVIEWS, reviews);
    
    // Update restaurant rating
    const restaurantReviews = mockReviewService.getByRestaurantId(review.restaurantId);
    const avgRating =
      restaurantReviews.reduce((sum, r) => sum + r.rating, 0) / restaurantReviews.length;
    mockRestaurantService.update(review.restaurantId, {
      rating: Math.round(avgRating * 10) / 10,
    });
    
    return newReview;
  },

  delete: (reviewId: number): boolean => {
    const reviews = getFromStorage<MockReview>(STORAGE_KEYS.REVIEWS);
    const filtered = reviews.filter((r) => r.reviewId !== reviewId);
    if (filtered.length === reviews.length) return false;
    saveToStorage(STORAGE_KEYS.REVIEWS, filtered);
    return true;
  },
};

// Initialize data on import
initializeMockData();

