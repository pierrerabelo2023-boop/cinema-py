import { Movie } from "../types";

export const movies: Movie[] = [
  {
    id: 1,
    title: "Vingadores: Última Batalha",
    genre: "Ação/Aventura",
    duration: "148 min",
    rating: "M/12",
    image: "https://images.unsplash.com/photo-1765510296004-614b6cc204da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY3Rpb24lMjBtb3ZpZSUyMHBvc3RlcnxlbnwxfHx8fDE3NzQ1NjY1NjF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Os heróis mais poderosos da Terra unem-se para enfrentar a ameaça definitiva."
  },
  {
    id: 2,
    title: "Guardiões da Galáxia",
    genre: "Ficção Científica",
    duration: "135 min",
    rating: "M/12",
    image: "https://images.unsplash.com/photo-1759267960211-5f445be05c93?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2llbmNlJTIwZmljdGlvbiUyMG1vdmllfGVufDF8fHx8MTc3NDY0NTM4OXww&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Uma equipa improvável de heróis viaja pelo espaço em missões épicas."
  },
  {
    id: 3,
    title: "Mistério na Noite",
    genre: "Suspense/Thriller",
    duration: "122 min",
    rating: "M/16",
    image: "https://images.unsplash.com/photo-1762356121454-877acbd554bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aHJpbGxlciUyMG1vdmllJTIwY2luZW1hfGVufDF8fHx8MTc3NDU1NTk3MXww&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Um thriller eletrizante que mantém o público no limite do assento."
  },
  {
    id: 4,
    title: "Expedição Perdida",
    genre: "Aventura",
    duration: "140 min",
    rating: "M/12",
    image: "https://images.unsplash.com/photo-1774125382945-d269f8d6abc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZHZlbnR1cmUlMjBtb3ZpZSUyMHBvc3RlcnxlbnwxfHx8fDE3NzQ1ODEzODB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Uma jornada épica através de terras desconhecidas e perigos inimagináveis."
  },
  {
    id: 5,
    title: "Corações em Conflito",
    genre: "Drama",
    duration: "115 min",
    rating: "M/14",
    image: "https://images.unsplash.com/photo-1765510296004-614b6cc204da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmFtYSUyMG1vdmllJTIwZmlsbXxlbnwxfHx8fDE3NzQ2NDUzODl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Uma história comovente sobre amor, perda e redenção."
  }
];

export const TICKET_PRICE = 15; // €15 por bilhete

export const initialSeats = Array.from({ length: 20 }, (_, i) => ({
  number: i + 1,
  status: "LIVRE" as const
}));
