import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router";
import { CheckCircle, Film, Calendar, Clock, MapPin, Ticket, CreditCard } from "lucide-react";
import { BookingData } from "../types";

export default function Confirmation() {
  const navigate = useNavigate();
  const location = useLocation();
  const bookingData = location.state as BookingData | null;

  useEffect(() => {
    if (!bookingData) {
      navigate("/");
    }
  }, [bookingData, navigate]);

  if (!bookingData) {
    return null;
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-black">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Success Message */}
          <div className="text-center mb-8 space-y-4">
            <div className="flex justify-center">
              <div className="bg-green-600 rounded-full p-4">
                <CheckCircle className="w-16 h-16 text-white" />
              </div>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white">
              Compra Confirmada!
            </h1>
            <p className="text-neutral-400 text-lg">
              Os seus bilhetes foram reservados com sucesso
            </p>
          </div>

          {/* Ticket/Invoice */}
          <div className="bg-neutral-900 rounded-lg border border-neutral-800 overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-red-950/50 to-neutral-900 p-6 border-b border-neutral-800">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-red-600 p-2 rounded-lg">
                    <Film className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">CinePortugal</h2>
                    <p className="text-amber-500 text-sm">Nota Fiscal</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-neutral-400 text-sm">Nº Reserva</p>
                  <p className="text-white font-mono font-bold">
                    {Math.random().toString(36).substr(2, 9).toUpperCase()}
                  </p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              {/* Movie Info */}
              <div className="flex gap-4">
                <img
                  src={bookingData.movie.image}
                  alt={bookingData.movie.title}
                  className="w-24 h-36 object-cover rounded-lg"
                />
                <div className="flex-1 space-y-2">
                  <h3 className="text-xl font-bold text-white">{bookingData.movie.title}</h3>
                  <p className="text-amber-500 text-sm">{bookingData.movie.genre}</p>
                  <div className="space-y-1 text-sm text-neutral-400">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{bookingData.movie.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>27 de Março, 2026 - 19:30</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span>Sala 3</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-neutral-800 pt-4 space-y-3">
                {/* Seats */}
                <div className="flex items-start gap-3">
                  <Ticket className="w-5 h-5 text-amber-500 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-white font-semibold mb-1">Assentos</p>
                    <p className="text-neutral-400">
                      {bookingData.seats.sort((a, b) => a - b).join(", ")}
                    </p>
                    <p className="text-neutral-500 text-sm mt-1">
                      {bookingData.seats.length} {bookingData.seats.length === 1 ? "bilhete" : "bilhetes"}
                    </p>
                  </div>
                </div>

                {/* Payment Method */}
                <div className="flex items-start gap-3">
                  <CreditCard className="w-5 h-5 text-amber-500 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-white font-semibold mb-1">Forma de Pagamento</p>
                    <p className="text-neutral-400">{bookingData.paymentMethod}</p>
                  </div>
                </div>
              </div>

              {/* Total */}
              <div className="border-t border-neutral-800 pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-white">Valor Total</span>
                  <span className="text-3xl font-bold text-amber-500">
                    €{bookingData.totalPrice.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* QR Code Placeholder */}
              <div className="bg-neutral-800 rounded-lg p-6 text-center">
                <div className="inline-block bg-white p-4 rounded-lg">
                  <div className="w-32 h-32 bg-neutral-900" />
                </div>
                <p className="text-neutral-400 text-sm mt-3">
                  Apresente este código QR na entrada do cinema
                </p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 mt-6">
            <button
              onClick={handlePrint}
              className="flex-1 bg-neutral-800 hover:bg-neutral-700 text-white py-3 rounded-lg font-semibold transition-colors"
            >
              Imprimir Bilhete
            </button>
            <button
              onClick={() => navigate("/")}
              className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold transition-colors"
            >
              Voltar ao Início
            </button>
          </div>

          {/* Info */}
          <div className="bg-amber-950/20 border border-amber-900/30 rounded-lg p-4 mt-6">
            <p className="text-amber-500 text-sm text-center">
              Por favor, chegue 15 minutos antes do início da sessão. Obrigado por escolher CinePortugal!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
