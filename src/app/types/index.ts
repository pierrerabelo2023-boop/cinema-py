export interface Movie {
  id: number;
  title: string;
  genre: string;
  duration: string;
  rating: string;
  image: string;
  description: string;
}

export interface Seat {
  number: number;
  status: "LIVRE" | "OCUPADO";
}

export interface BookingData {
  movie: Movie;
  seats: number[];
  totalPrice: number;
  paymentMethod: string;
}
