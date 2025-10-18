import { Restaurant } from "./constants";
import { mockRestaurantService, mockReviewService } from "../../Utils/mockStorage";

export const getRestaurantsCardsInfo = async (): Promise<Restaurant[]> => {
  try {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 300));

    const restaurants = mockRestaurantService.getAll();
    console.log("Fetched restaurants:", restaurants);

    // Map restaurants to the expected format
    return restaurants.map((restaurant) => {
      const reviewsData = mockReviewService.getByRestaurantId(restaurant.id);

      return {
        id: restaurant.id.toString(),
        name: restaurant.name,
        rating: restaurant.rating,
        location: restaurant.location,
        description: restaurant.description,
        category: restaurant.category,
        avgDeliveryTime: restaurant.avgDeliveryTime,
        managerId: restaurant.managerId.toString(),
        contactInfo: restaurant.contactInfo,
        operatingHours: restaurant.operatingHours,
        imageUrl: restaurant.imageUrl,
        foodItems: [],
        reviews: reviewsData.length,
        reviewsData: reviewsData,
      };
    });
  } catch (error) {
    console.error("Error fetching restaurants:", error);
    return [];
  }
};

// Add function to get a restaurant's average rating from its reviews
export const calculateAverageRating = (reviews: any[]): number => {
  if (!reviews || reviews.length === 0) return 0;

  const sum = reviews.reduce((total, review) => total + review.rating, 0);
  return sum / reviews.length;
};
