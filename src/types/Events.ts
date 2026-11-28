export interface Event {
  title: string;
  description: string;
  category: string;
  date: string;
  location: string;
  available_seats?: number;
  total_seats: number;
  price: number;
}
