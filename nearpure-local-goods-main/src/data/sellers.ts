export interface Seller {
  id: string;
  name: string;
  product: string;
  price: number;
  lat: number;
  lng: number;
  rating: number;
  category: string;
  availability: string;
  image?: string;
}

export const mockSellers: Seller[] = [
  {
    id: "S001",
    name: "Sharma Dairy",
    product: "Fresh Cow Milk",
    price: 60,
    lat: 26.867,
    lng: 80.954,
    rating: 4.8,
    category: "Dairy",
    availability: "Morning 6-10 AM"
  },
  {
    id: "S002",
    name: "Verma Veggies",
    product: "Organic Vegetables",
    price: 40,
    lat: 26.864,
    lng: 80.952,
    rating: 4.5,
    category: "Vegetables",
    availability: "All Day"
  },
  {
    id: "S003",
    name: "Anjali's Tiffin",
    product: "Home-cooked Meals",
    price: 1800,
    lat: 26.871,
    lng: 80.959,
    rating: 4.9,
    category: "Meals",
    availability: "Lunch 12-2 PM, Dinner 7-9 PM"
  },
  {
    id: "S004",
    name: "Kumar Paneer House",
    product: "Fresh Paneer",
    price: 120,
    lat: 26.869,
    lng: 80.956,
    rating: 4.7,
    category: "Dairy",
    availability: "Morning 7-11 AM"
  },
  {
    id: "S005",
    name: "Green Farms",
    product: "Organic Fruits",
    price: 80,
    lat: 26.866,
    lng: 80.951,
    rating: 4.6,
    category: "Fruits",
    availability: "All Day"
  },
  {
    id: "S006",
    name: "Ravi's Fresh Eggs",
    product: "Farm Fresh Eggs",
    price: 90,
    lat: 26.870,
    lng: 80.958,
    rating: 4.8,
    category: "Dairy",
    availability: "Morning 6-12 PM"
  }
];
