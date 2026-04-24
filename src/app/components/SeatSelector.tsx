import { Seat } from "../types";
import { Armchair } from "lucide-react";

interface SeatSelectorProps {
  seats: Seat[];
  selectedSeats: number[];
  onSeatClick: (seatNumber: number) => void;
}

export function SeatSelector({ seats, selectedSeats, onSeatClick }: SeatSelectorProps) {
  return (
    <div className="space-y-6">
      {/* Screen */}
      <div className="relative">
        <div className="bg-gradient-to-b from-neutral-700 to-neutral-800 h-2 rounded-t-3xl mb-2" />
        <p className="text-center text-neutral-500 text-sm">ECRÃ</p>
      </div>

      {/* Seats Grid */}
      <div className="grid grid-cols-5 gap-3 max-w-md mx-auto">
        {seats.map((seat) => {
          const isSelected = selectedSeats.includes(seat.number);
          const isOccupied = seat.status === "OCUPADO";
          
          return (
            <button
              key={seat.number}
              onClick={() => !isOccupied && onSeatClick(seat.number)}
              disabled={isOccupied}
              className={`
                relative aspect-square rounded-lg flex flex-col items-center justify-center transition-all duration-200 border-2
                ${isOccupied 
                  ? "bg-neutral-800 border-neutral-700 cursor-not-allowed opacity-50" 
                  : isSelected
                    ? "bg-red-600 border-red-500 scale-110 shadow-lg shadow-red-900/50"
                    : "bg-neutral-900 border-neutral-700 hover:border-amber-500 hover:scale-105"
                }
              `}
            >
              <Armchair className={`w-6 h-6 ${isSelected ? "text-white" : isOccupied ? "text-neutral-600" : "text-neutral-400"}`} />
              <span className={`text-xs mt-1 font-semibold ${isSelected ? "text-white" : isOccupied ? "text-neutral-600" : "text-neutral-400"}`}>
                {seat.number}
              </span>
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-6 pt-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-neutral-900 border-2 border-neutral-700 rounded" />
          <span className="text-sm text-neutral-400">Disponível</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-red-600 border-2 border-red-500 rounded" />
          <span className="text-sm text-neutral-400">Selecionado</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-neutral-800 border-2 border-neutral-700 rounded opacity-50" />
          <span className="text-sm text-neutral-400">Ocupado</span>
        </div>
      </div>
    </div>
  );
}
