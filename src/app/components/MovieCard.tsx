import { Movie } from "../types";
import { Clock, Star } from "lucide-react";
import { useNavigate } from "react-router";

interface MovieCardProps {
  movie: Movie;
}

export function MovieCard({ movie }: MovieCardProps) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/assentos/${movie.id}`)}
      className="group cursor-pointer bg-neutral-900 rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300 hover:shadow-2xl hover:shadow-red-900/20"
    >
      <div className="relative aspect-[2/3] overflow-hidden">
        <img
          src={movie.image}
          alt={movie.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
        <div className="absolute top-3 right-3 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
          {movie.rating}
        </div>
      </div>
      
      <div className="p-4 space-y-2">
        <h3 className="text-xl font-bold text-white line-clamp-1">{movie.title}</h3>
        <p className="text-amber-500 text-sm font-medium">{movie.genre}</p>
        
        <div className="flex items-center gap-4 text-neutral-400 text-sm">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{movie.duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
            <span className="text-white">8.5</span>
          </div>
        </div>
        
        <p className="text-neutral-400 text-sm line-clamp-2">{movie.description}</p>
        
        <button className="w-full mt-3 bg-red-600 hover:bg-red-700 text-white py-2 rounded-md font-semibold transition-colors">
          Comprar Bilhete
        </button>
      </div>
    </div>
  );
}
