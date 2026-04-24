import { useState } from "react";
import { useNavigate, useLocation } from "react-router";
import { ArrowLeft, CreditCard, Wallet, Smartphone, Check } from "lucide-react";
import { BookingData } from "../types";

export default function Payment() {
  const navigate = useNavigate();
  const location = useLocation();
  const bookingData = location.state as BookingData | null;
  
  const [selectedPayment, setSelectedPayment] = useState<string>("");

  if (!bookingData) {
    navigate("/");
    return null;
  }

  const paymentMethods = [
    { id: "cartao", name: "Cartão de Crédito/Débito", icon: CreditCard },
    { id: "multibanco", name: "Multibanco", icon: Wallet },
    { id: "mbway", name: "MB WAY", icon: Smartphone },
  ];

  const handleConfirm = () => {
    if (!selectedPayment) {
      alert("Por favor, selecione uma forma de pagamento");
      return;
    }

    const paymentMethodName = paymentMethods.find((p) => p.id === selectedPayment)?.name || "";
    navigate("/confirmacao", {
      state: { ...bookingData, paymentMethod: paymentMethodName },
    });
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="bg-neutral-900 border-b border-neutral-800">
        <div className="container mx-auto px-4 py-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Voltar</span>
          </button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Page Title */}
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold text-white">Forma de Pagamento</h1>
            <p className="text-neutral-400">Escolha como deseja pagar os seus bilhetes</p>
          </div>

          {/* Order Summary */}
          <div className="bg-neutral-900 rounded-lg p-6 border border-neutral-800">
            <h2 className="text-xl font-bold text-white mb-4">Resumo da Compra</h2>
            <div className="space-y-3">
              <div className="flex justify-between text-neutral-400">
                <span>Filme:</span>
                <span className="text-white font-medium">{bookingData.movie.title}</span>
              </div>
              <div className="flex justify-between text-neutral-400">
                <span>Assentos:</span>
                <span className="text-white font-medium">
                  {bookingData.seats.sort((a, b) => a - b).join(", ")}
                </span>
              </div>
              <div className="flex justify-between text-neutral-400">
                <span>Quantidade:</span>
                <span className="text-white font-medium">{bookingData.seats.length} bilhete(s)</span>
              </div>
              <div className="border-t border-neutral-800 pt-3 flex justify-between">
                <span className="text-lg font-semibold text-white">Total:</span>
                <span className="text-2xl font-bold text-amber-500">
                  €{bookingData.totalPrice.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="bg-neutral-900 rounded-lg p-6 border border-neutral-800">
            <h2 className="text-xl font-bold text-white mb-4">Escolha o método de pagamento</h2>
            <div className="space-y-3">
              {paymentMethods.map((method) => {
                const Icon = method.icon;
                const isSelected = selectedPayment === method.id;
                
                return (
                  <button
                    key={method.id}
                    onClick={() => setSelectedPayment(method.id)}
                    className={`
                      w-full flex items-center justify-between p-4 rounded-lg border-2 transition-all
                      ${isSelected
                        ? "bg-red-950/30 border-red-600"
                        : "bg-neutral-800 border-neutral-700 hover:border-neutral-600"
                      }
                    `}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={`w-6 h-6 ${isSelected ? "text-red-500" : "text-neutral-400"}`} />
                      <span className={`font-medium ${isSelected ? "text-white" : "text-neutral-300"}`}>
                        {method.name}
                      </span>
                    </div>
                    {isSelected && (
                      <div className="bg-red-600 rounded-full p-1">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Confirm Button */}
          <button
            onClick={handleConfirm}
            disabled={!selectedPayment}
            className={`
              w-full py-4 rounded-lg font-bold text-lg transition-all
              ${selectedPayment
                ? "bg-red-600 hover:bg-red-700 text-white"
                : "bg-neutral-800 text-neutral-500 cursor-not-allowed"
              }
            `}
          >
            Confirmar Pagamento
          </button>
        </div>
      </div>
    </div>
  );
}
