import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { ArrowLeft, Ticket } from "lucide-react";
import { SeatSelector } from "../components/SeatSelector";
import { movies, initialSeats, TICKET_PRICE } from "../data/movies";
import { Seat } from "../types";

export default function MovieSeats() {
  const { movieId } = useParams();
  const navigate = useNavigate();
  const [seats, setSeats] = useState<Seat[]>(initialSeats);
  const [selectedSeats, setSelectedSeats] = useState<number[]>([]);

  const movie = movies.find((m) => m.id === Number(movieId));

  useEffect(() => {
    // Reset seats when movie changes
    setSeats(initialSeats);
    setSelectedSeats([]);
  }, [movieId]);

  if (!movie) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <p className="text-white">Filme não encontrado</p>
      </div>
    );
  }

  const handleSeatClick = (seatNumber: number) => {
    if (selectedSeats.includes(seatNumber)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seatNumber));
    } else {
      setSelectedSeats([...selectedSeats, seatNumber]);
    }
  };

  const handleContinue = () => {
    if (selectedSeats.length === 0) {
      alert("Por favor, selecione pelo menos um assento");
      return;
    }

    // Update seat status to occupied
    const updatedSeats = seats.map((seat) =>
      selectedSeats.includes(seat.number)
        ? { ...seat, status: "OCUPADO" as const }
        : seat
    );
    setSeats(updatedSeats);

    // Navigate to payment
    const bookingData = {
      movie,
      seats: selectedSeats,
      totalPrice: selectedSeats.length * TICKET_PRICE,
    };
    navigate("/pagamento", { state: bookingData });
  };

  const totalPrice = selectedSeats.length * TICKET_PRICE;

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="bg-neutral-900 border-b border-neutral-800">
        <div className="container mx-auto px-4 py-4">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Voltar</span>
          </button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Movie Info */}
        <div className="bg-gradient-to-r from-red-950/30 to-neutral-900/30 rounded-lg p-6 mb-8 border border-neutral-800">
          <div className="flex flex-col md:flex-row gap-6">
            <img
              src={movie.image}
              alt={movie.title}
              className="w-32 h-48 object-cover rounded-lg"
            />
            <div className="flex-1 space-y-2">
              <h1 className="text-3xl font-bold text-white">{movie.title}</h1>
              <p className="text-amber-500 font-medium">{movie.genre}</p>
              <p className="text-neutral-400">{movie.description}</p>
              <div className="flex gap-4 text-sm text-neutral-400">
                <span>Duração: {movie.duration}</span>
                <span>Classificação: {movie.rating}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Seat Selection */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-neutral-900 rounded-lg p-6 md:p-8 border border-neutral-800">
            <h2 className="text-2xl font-bold text-white mb-6 text-center">
              Escolha os seus assentos
            </h2>
            
            <SeatSelector
              seats={seats}
              selectedSeats={selectedSeats}
              onSeatClick={handleSeatClick}
            />
          </div>

          {/* Summary and Continue */}
          {selectedSeats.length > 0 && (
            <div className="bg-gradient-to-r from-red-950/30 to-neutral-900 rounded-lg p-6 mt-6 border border-red-900/30">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="text-center md:text-left">
                  <div className="flex items-center gap-2 text-amber-500 mb-2">
                    <Ticket className="w-5 h-5" />
                    <span className="font-semibold">
                      {selectedSeats.length} {selectedSeats.length === 1 ? "Bilhete" : "Bilhetes"}
                    </span>
                  </div>
                  <p className="text-neutral-400 text-sm">
                    Assentos: {selectedSeats.sort((a, b) => a - b).join(", ")}
                  </p>
                </div>
                
                <div className="text-center md:text-right">
                  <p className="text-neutral-400 text-sm mb-1">Total</p>
                  <p className="text-3xl font-bold text-white">€{totalPrice.toFixed(2)}</p>
                </div>
                
                <button
                  onClick={handleContinue}
                  className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
                >
                  Continuar
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
