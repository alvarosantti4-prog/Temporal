import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DollarSign, Shield, Clock, CreditCard, Banknote, Smartphone, RefreshCw, QrCode } from "lucide-react";
import PaymentModal from './PaymentModal';

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface UserConfig {}

interface PaymentGuaranteeSystemProps {
  userType: 'worker' | 'client';
  userConfig?: UserConfig;
}

const PaymentGuaranteeSystem = ({ userType, userConfig }: PaymentGuaranteeSystemProps) => {
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const paymentMethods = [
    {
      name: 'Tarjetas de Crédito/Débito',
      icon: CreditCard,
      description: 'Visa, Mastercard, American Express',
      fee: '2.9% + $0.30',
      available: true
    },
    {
      name: 'Transferencias Bancarias',
      icon: Banknote,
      description: 'Transferencia directa desde tu banco',
      fee: '$1.00 fijo',
      available: true
    },
    {
      name: 'Billeteras Digitales',
      icon: Smartphone,
      description: 'PayPal, Apple Pay, Google Pay',
      fee: '3.5%',
      available: true
    },
    {
      name: 'Monederos Virtuales Peruanos',
      icon: QrCode,
      description: 'Yape, Plin, Tunki, Lukita',
      fee: '1.5%',
      available: true
    },
    {
      name: 'Criptomonedas',
      icon: RefreshCw,
      description: 'Bitcoin, Ethereum, USDT',
      fee: '1.5%',
      available: false
    }
  ];

  const guaranteeFeatures = [
    {
      title: 'Pago Garantizado',
      description: 'El dinero se retiene hasta completar el trabajo',
      benefit: 'Trabajadores protegidos'
    },
    {
      title: 'Depósito en Garantía',
      description: 'Los clientes depositan el pago antes de iniciar',
      benefit: 'Seguridad total'
    },
    {
      title: 'Liberación Automática',
      description: 'Pago liberado automáticamente al completar',
      benefit: 'Sin demoras'
    },
    {
      title: 'Resolución de Disputas',
      description: 'Mediación profesional en caso de conflictos',
      benefit: 'Justicia garantizada'
    }
  ];

  const protectionPlans = [
    {
      name: 'Protección Básica',
      price: 'Incluida',
      features: [
        'Reembolso por trabajo no realizado',
        'Soporte básico',
        'Resolución en 7 días'
      ],
      color: 'border-blue-200 bg-blue-50'
    },
    {
      name: 'Protección Premium',
      price: '+$5',
      features: [
        'Reembolso completo garantizado',
        'Soporte prioritario 24/7',
        'Resolución en 24 horas',
        'Seguro contra daños'
      ],
      color: 'border-gold-200 bg-yellow-50'
    }
  ];

  return (
    <div className="space-y-6">
      <Card className="border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-700">
            <DollarSign className="w-5 h-5" />
            Sistema de Pagos y Garantías
          </CardTitle>
          <CardDescription>
            Pagos seguros y garantizados para todas las transacciones
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Métodos de Pago */}
          <div>
            <h3 className="font-semibold mb-4">Métodos de Pago Disponibles</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {paymentMethods.map((method, index) => {
                const Icon = method.icon;
                return (
                  <Card key={index} className={`border-gray-200 ${!method.available ? 'opacity-50' : ''}`}>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <Icon className="w-5 h-5 text-blue-600" />
                        <div className="flex-1">
                          <h4 className="font-medium">{method.name}</h4>
                          <p className="text-sm text-gray-600">{method.description}</p>
                          <div className="flex justify-between items-center mt-2">
                            <span className="text-sm font-medium">Comisión: {method.fee}</span>
                            <Badge variant={method.available ? 'default' : 'secondary'}>
                              {method.available ? 'Disponible' : 'Próximamente'}
                            </Badge>
                          </div>
                          {method.name === 'Monederos Virtuales Peruanos' && method.available && (
                            <div className="mt-2 text-xs text-purple-600 bg-purple-50 p-2 rounded">
                              ⚡ Pago instantáneo con código QR
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Sistema de Garantías */}
          <div>
            <h3 className="font-semibold mb-4">Sistema de Garantías</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {guaranteeFeatures.map((feature, index) => (
                <Card key={index} className="border-green-200">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <Shield className="w-5 h-5 text-green-600 mt-1" />
                      <div>
                        <h4 className="font-medium">{feature.title}</h4>
                        <p className="text-sm text-gray-600 mb-2">{feature.description}</p>
                        <Badge variant="outline" className="text-green-700 border-green-300">
                          {feature.benefit}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Planes de Protección */}
          <div>
            <h3 className="font-semibold mb-4">Planes de Protección</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {protectionPlans.map((plan, index) => (
                <Card key={index} className={plan.color}>
                  <CardContent className="p-4">
                    <div className="text-center">
                      <h4 className="font-semibold text-lg">{plan.name}</h4>
                      <p className="text-2xl font-bold my-2">{plan.price}</p>
                      <ul className="text-sm space-y-1 mb-4">
                        {plan.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <Shield className="w-3 h-3 text-green-600" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <Button 
                        className="w-full"
                        variant={index === 1 ? 'default' : 'outline'}
                        onClick={() => setShowPaymentModal(true)}
                      >
                        Seleccionar Plan
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Proceso de Pago */}
          <Card className="bg-gray-50 border-gray-200">
            <CardContent className="p-4">
              <h4 className="font-semibold mb-3">¿Cómo Funciona el Pago Seguro?</h4>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                <div className="text-center">
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-2">1</div>
                  <p><strong>Cliente deposita</strong><br />El dinero se retiene en garantía</p>
                </div>
                <div className="text-center">
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-2">2</div>
                  <p><strong>Trabajo realizado</strong><br />El especialista completa el servicio</p>
                </div>
                <div className="text-center">
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-2">3</div>
                  <p><strong>Confirmación</strong><br />Cliente confirma satisfacción</p>
                </div>
                <div className="text-center">
                  <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-2">4</div>
                  <p><strong>Pago liberado</strong><br />Dinero transferido al especialista</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Monederos Virtuales Específicos */}
          <Card className="bg-purple-50 border-purple-200">
            <CardContent className="p-4">
              <h4 className="font-semibold mb-3 text-purple-800">Monederos Virtuales Disponibles</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {['Yape', 'Plin', 'Tunki', 'Lukita'].map((wallet, index) => (
                  <div key={index} className="text-center p-3 bg-white rounded-lg border border-purple-200">
                    <QrCode className="w-6 h-6 mx-auto mb-2 text-purple-600" />
                    <p className="font-medium text-sm">{wallet}</p>
                    <p className="text-xs text-gray-600">Pago QR</p>
                  </div>
                ))}
              </div>
              <p className="text-sm text-purple-700 mt-3 text-center">
                💡 Los clientes escanean el código QR para pagar directamente al especialista
              </p>
            </CardContent>
          </Card>
        </CardContent>
      </Card>

      {showPaymentModal && (
        <PaymentModal
          isOpen={showPaymentModal}
          onClose={() => setShowPaymentModal(false)}
          amount={5}
          serviceName="Plan de Protección Premium"
          workerName="Temporal"
        />
      )}
    </div>
  );
};

export default PaymentGuaranteeSystem;
