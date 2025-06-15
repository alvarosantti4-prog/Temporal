
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CreditCard, DollarSign, X, Shield } from "lucide-react";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  amount: number;
  serviceName: string;
  workerName: string;
}

const PaymentModal = ({ isOpen, onClose, amount, serviceName, workerName }: PaymentModalProps) => {
  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: ''
  });

  if (!isOpen) return null;

  const handleInputChange = (field: string, value: string) => {
    setPaymentData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const processFakePayment = () => {
    // Simulación de procesamiento de pago
    console.log('Procesando pago de $', amount, 'para', serviceName, 'con', workerName);
    
    // Simular delay de procesamiento
    setTimeout(() => {
      alert('¡Pago procesado exitosamente! El profesional ha sido notificado.');
      onClose();
    }, 2000);
  };

  const commission = Math.round(amount * 0.03 * 100) / 100;
  const total = amount + commission;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        <Card className="border-0">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="w-5 h-5" />
                Pago Seguro
              </CardTitle>
              <CardDescription>
                Procesado por Stripe - Tus datos están protegidos
              </CardDescription>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Resumen del servicio */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-2">Resumen del Servicio</h3>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span>Servicio:</span>
                  <span className="font-medium">{serviceName}</span>
                </div>
                <div className="flex justify-between">
                  <span>Profesional:</span>
                  <span className="font-medium">{workerName}</span>
                </div>
                <div className="flex justify-between">
                  <span>Costo del servicio:</span>
                  <span>${amount}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Comisión de la app (3%):</span>
                  <span>${commission}</span>
                </div>
                <hr className="my-2" />
                <div className="flex justify-between font-semibold">
                  <span>Total a pagar:</span>
                  <span>${total}</span>
                </div>
              </div>
            </div>

            {/* Formulario de pago */}
            <div className="space-y-4">
              <div>
                <Label htmlFor="cardholderName">Nombre del titular</Label>
                <Input
                  id="cardholderName"
                  placeholder="Juan Pérez"
                  value={paymentData.cardholderName}
                  onChange={(e) => handleInputChange('cardholderName', e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="cardNumber">Número de tarjeta</Label>
                <Input
                  id="cardNumber"
                  placeholder="1234 5678 9012 3456"
                  value={paymentData.cardNumber}
                  onChange={(e) => handleInputChange('cardNumber', e.target.value)}
                  className="mt-1"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="expiryDate">Fecha de vencimiento</Label>
                  <Input
                    id="expiryDate"
                    placeholder="MM/AA"
                    value={paymentData.expiryDate}
                    onChange={(e) => handleInputChange('expiryDate', e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="cvv">CVV</Label>
                  <Input
                    id="cvv"
                    placeholder="123"
                    value={paymentData.cvv}
                    onChange={(e) => handleInputChange('cvv', e.target.value)}
                    className="mt-1"
                  />
                </div>
              </div>
            </div>

            {/* Información de seguridad */}
            <div className="flex items-center gap-2 text-sm text-gray-600 bg-blue-50 p-3 rounded-lg">
              <Shield className="w-4 h-4 text-blue-600" />
              <span>Tu información está encriptada y protegida por Stripe</span>
            </div>

            {/* Botones */}
            <div className="flex gap-3">
              <Button variant="outline" onClick={onClose} className="flex-1">
                Cancelar
              </Button>
              <Button 
                onClick={processFakePayment}
                className="flex-1 bg-blue-600 hover:bg-blue-700"
                disabled={!paymentData.cardNumber || !paymentData.expiryDate || !paymentData.cvv || !paymentData.cardholderName}
              >
                <DollarSign className="w-4 h-4 mr-2" />
                Pagar ${total}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PaymentModal;
