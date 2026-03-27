export interface FoodItem {
  id: string;
  name: string;
  type: 'Rice' | 'Roti' | 'Curry' | 'Vegetables' | 'Others';
  donorName: string;
  donorRating: number;
  distance: string;
  safeTill: string; // ISO string or relative hours
  quantity: string;
  location: string;
  status: 'available' | 'claimed' | 'expired';
}

export interface DeliveryTask {
  id: string;
  pickupLocation: string;
  deliveryLocation: string;
  foodItem: string;
  distance: string;
  status: 'pending' | 'in-progress' | 'completed';
}

export interface ImpactStats {
  mealsSaved: number;
  wasteReducedKg: number;
  activeVolunteers: number;
  partnerNGOs: number;
}
