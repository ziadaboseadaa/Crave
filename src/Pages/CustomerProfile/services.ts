import { Order, ReviewData } from "./types";
import {
  mockUserService,
  mockOrderService,
  mockReviewService,
} from "../../Utils/mockStorage";

export const get_current_customer = async (token: string) => {
  console.log(token);
  try {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 200));

    // Get user by token
    const user = mockUserService.getByToken(token);
    if (!user) {
      throw new Error("Customer fail");
    }

    return {
      userId: user.userId,
      name: user.name,
      email: user.email,
      phone: user.phone,
      address: user.address,
      zipCode: user.zipCode,
      role: user.role,
    };
  } catch (e) {
    throw e;
  }
};

export const get_customer_orders = async (token: string): Promise<Order[]> => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 300));

  // Get user by token
  const user = mockUserService.getByToken(token);
  if (!user) throw new Error("Failed to fetch orders");

  // Get orders for this user
  const orders = mockOrderService.getByUserId(user.userId);

  return orders.map((order) => ({
    orderId: order.orderId,
    restaurantId: order.restaurantId,
    orderStatus: order.orderStatus,
    totalPrice: order.totalPrice,
    deliveryAddress: order.deliveryAddress,
    orderDate: order.orderDate,
    paymentMethod: order.paymentMethod,
    orderItems: order.orderItems.map((item) => ({
      foodItemId: item.foodItemId,
      quantity: item.quantity,
      price: item.price,
      foodItemName: item.foodItemName,
    })),
  }));
};

export const submit_restaurant_review = async (
  token: string,
  ReviewData: ReviewData
): Promise<any> => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 300));

  // Get user by token
  const user = mockUserService.getByToken(token);
  if (!user) {
    throw new Error("Failed to submit review");
  }

  console.log("ReviewData:", ReviewData);

  // Create review
  mockReviewService.create({
    userId: user.userId,
    restaurantId: ReviewData.restaurantId,
    rating: ReviewData.rating,
    comment: ReviewData.comment,
  });
};

export const cancel_order = async (
  token: string,
  orderId: number
): Promise<any> => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 300));

  // Get user by token
  const user = mockUserService.getByToken(token);
  if (!user) {
    throw new Error("Failed to cancel order: Unauthorized");
  }

  // Update order status
  const result = mockOrderService.updateStatus(orderId, "cancelled");
  if (!result) {
    throw new Error("Failed to cancel order: Order not found");
  }
};
