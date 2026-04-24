import { Film } from "lucide-react";
import { MovieCard } from "../components/MovieCard";
import { movies } from "../data/movies";

export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="bg-gradient-to-b from-neutral-900 to-black border-b border-neutral-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="bg-red-600 p-2 rounded-lg">
              <Film className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">CinePortugal</h1>
              <p className="text-amber-500 text-sm">A sua experiência de cinema começa aqui</p>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-red-950/20 to-black py-12">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Filmes em <span className="text-red-600">Cartaz</span>
            </h2>
            <p className="text-neutral-400 text-lg">
              Escolha o seu filme favorito e reserve os seus bilhetes online
            </p>
          </div>
        </div>
      </section>

      {/* Movies Grid */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-900 border-t border-neutral-800 mt-12">
        <div className="container mx-auto px-4 py-6 text-center text-neutral-500 text-sm">
          <p>© 2026 CinePortugal - Todos os direitos reservados</p>
        </div>
      </footer>
    </div>
  );
}
