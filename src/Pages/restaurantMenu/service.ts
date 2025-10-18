import { FoodItem, OrderRequest, Restaurant } from "./types";
import {
  mockFoodItemService,
  mockRestaurantService,
  mockOrderService,
  mockUserService,
} from "../../Utils/mockStorage";

export const getFoodItemsByRestaurant = async (
  restaurantId: number
): Promise<FoodItem[]> => {
  try {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 300));

    const items = mockFoodItemService.getByRestaurantId(restaurantId);
    console.log("Response data:", items);
    
    return items.map((item) => ({
      foodItemId: item.foodItemId,
      restaurantId: item.restaurantId,
      name: item.name,
      price: item.price,
      description: item.description,
      imageUrl: item.imageUrl,
      isAvailable: item.isAvailable,
      category: item.category,
    }));
  } catch (error) {
    console.error("Failed to fetch food items:", error);
    throw error;
  }
};

export const getRestaurantById = async (
  restaurantId: number
): Promise<Restaurant> => {
  try {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 300));

    const restaurant = mockRestaurantService.getById(restaurantId);
    
    if (!restaurant) {
      throw new Error(`Error fetching restaurant: Restaurant not found`);
    }

    return {
      id: restaurant.id,
      name: restaurant.name,
      rating: restaurant.rating,
      location: restaurant.location,
      description: restaurant.description,
      category: restaurant.category,
      avgDeliveryTime: restaurant.avgDeliveryTime,
      contactInfo: restaurant.contactInfo,
      operatingHours: restaurant.operatingHours,
      imageUrl: restaurant.imageUrl,
    };
  } catch (error) {
    console.error("Failed to fetch restaurant:", error);
    throw error;
  }
};

export const placeOrder = async (orderData: OrderRequest, token: string) => {
  try {
    token = JSON.parse(token);
    console.log("Placing order with data:", orderData, token);

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Get user by token
    const user = mockUserService.getByToken(token);
    if (!user) {
      throw new Error(`Error placing order: Unauthorized`);
    }

    // Create order
    const newOrder = mockOrderService.create({
      userId: user.userId,
      restaurantId: orderData.restaurantId,
      orderStatus: "pending",
      totalPrice: orderData.totalPrice,
      deliveryAddress: orderData.deliveryAddress,
      orderDate: new Date().toISOString(),
      paymentMethod: orderData.paymentMethod || "card",
      orderItems: orderData.orderItems.map((item) => ({
        foodItemId: item.foodItemId,
        quantity: item.quantity,
        price: item.price,
        foodItemName: item.foodItemName || "",
      })),
    });

    console.log("Order placed successfully:", newOrder);

    return;
  } catch (error) {
    console.error("Failed to place order:", error);
    throw error;
  }
};
