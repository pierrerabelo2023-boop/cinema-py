import { createBrowserRouter } from "react-router";
import Home from "./pages/Home";
import MovieSeats from "./pages/MovieSeats";
import Payment from "./pages/Payment";
import Confirmation from "./pages/Confirmation";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/assentos/:movieId",
    Component: MovieSeats,
  },
  {
    path: "/pagamento",
    Component: Payment,
  },
  {
    path: "/confirmacao",
    Component: Confirmation,
  },
]);
