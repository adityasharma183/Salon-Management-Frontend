import axios from "axios";

const BASE_URL = 'http://localhost:8080/api/v1/shop_owner';
const USE_MOCK = true; 

export const getShopProfileApi = async (token) => {
  try {
    if (USE_MOCK) {
      return {
        id: "so_1",
        name: "Aditya Sharma",
        shopName: "The Royal Grooming Co.",
        email: "aditya.owner@isalon.com",
        status: "APPROVED", 
        stats: { bookings: 8, requests: 2, revenue: "₹12.5K", rating: 4.8 }
      };
    }
    const response = await axios.get(`${BASE_URL}/profile`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error) { throw error; }
};