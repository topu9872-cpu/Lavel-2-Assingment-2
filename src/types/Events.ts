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

export interface UpdateEvent extends Event {
  id: number;
  organizer_id: number;
  created_at: string;
  updated_at: string;
}
