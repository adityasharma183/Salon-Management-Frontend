import axios from "axios";

const BASE_URL = 'http://localhost:8080/api/v1/admin';
const USE_MOCK = true;

export const getAllShopsApi = async (token) => {
  try {
    if (USE_MOCK) {
      return [
        { id: 1, shopName: "Glow & Style Studio", owner: "John Doe", status: "PENDING", date: "2026-04-01", logo: "https://ui-avatars.com/api/?name=GS" },
        { id: 2, shopName: "The Royal Barber", owner: "Jane Smith", status: "PENDING", date: "2026-04-02", logo: "https://ui-avatars.com/api/?name=RB" },
        { id: 3, shopName: "Urban Cuts", owner: "Mike Ross", status: "APPROVED", date: "2026-03-15", logo: "https://ui-avatars.com/api/?name=UC" },
      ];
    }
    const response = await axios.get(`${BASE_URL}/shops`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  } catch (error) { throw error; }
};

export const updateShopStatusApi = async (shopId, status, token) => {
  if (USE_MOCK) return { success: true };
  const response = await axios.patch(`${BASE_URL}/shops/${shopId}`, { status }, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};