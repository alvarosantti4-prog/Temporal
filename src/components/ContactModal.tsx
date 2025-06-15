
import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Phone, MessageCircle, X, Shield, DollarSign, AlertTriangle } from "lucide-react";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  worker: any;
  userConfig: any;
}

const ContactModal = ({ isOpen, onClose, worker, userConfig }: ContactModalProps) => {
  const [step, setStep] = useState(1);
  const [agreementSigned, setAgreementSigned] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);

  useEffect(() => {
    if (isOpen && step === 2) {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [isOpen, step]);

  if (!isOpen) return null;

  const getCurrencySymbol = () => {
    const symbols: any = {
      'PEN': 'S/',
      'USD': '$',
      'EUR': '€',
      'COP': '$',
      'MXN': '$',
      'ARS': '$'
    };
    return symbols[userConfig?.currency] || '$';
  };

  const handleContactAgreement = () => {
    if (agreementSigned) {
      setStep(2);
    }
  };

  const makePhoneCall = () => {
    window.open(`tel:${worker.phone}`, '_blank');
    // Registrar contacto para seguimiento anti-evasión
    console.log('📞 Contacto telefónico registrado para seguimiento de comisión');
  };

  const sendWhatsApp = () => {
    const message = `Hola ${worker.name}, te contacto desde Temporal para el servicio de ${worker.specialty}. Mi código de solicitud es: #TMP${Date.now()}`;
    window.open(`https://wa.me/${worker.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`, '_blank');
    // Registrar contacto para seguimiento anti-evasión
    console.log('📱 Contacto WhatsApp registrado para seguimiento de comisión');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        <Card className="border-0">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-blue-600" />
                Contacto Directo
              </CardTitle>
              <CardDescription>
                Conecta directamente con {worker.name}
              </CardDescription>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {step === 1 && (
              <>
                {/* Acuerdo de comisión */}
                <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
                    <div className="space-y-2">
                      <h3 className="font-semibold text-yellow-800">Acuerdo de Comisión Temporal</h3>
                      <p className="text-sm text-yellow-700">
                        Al contactar directamente a este profesional, acepto pagar una comisión del 5% del valor total del servicio a Temporal, independientemente de cómo se realice el pago final.
                      </p>
                      <div className="bg-white p-3 rounded border border-yellow-300">
                        <p className="text-xs text-gray-600">
                          <strong>Detalles del servicio:</strong><br/>
                          • Profesional: {worker.name}<br/>
                          • Servicio: {worker.specialty}<br/>
                          • Tarifa estimada: {getCurrencySymbol()}{worker.hourlyRate}/hora<br/>
                          • Comisión Temporal: {getCurrencySymbol()}{Math.round(worker.hourlyRate * 0.05 * 100) / 100} por hora
                        </p>
                      </div>
                      <div className="flex items-center gap-2 mt-3">
                        <input
                          type="checkbox"
                          id="agreement"
                          checked={agreementSigned}
                          onChange={(e) => setAgreementSigned(e.target.checked)}
                          className="w-4 h-4"
                        />
                        <label htmlFor="agreement" className="text-sm text-yellow-800">
                          Acepto los términos y condiciones de comisión
                        </label>
                      </div>
                    </div>
                  </div>
                </div>

                <Button 
                  onClick={handleContactAgreement}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                  disabled={!agreementSigned}
                >
                  Continuar con el Contacto
                </Button>
              </>
            )}

            {step === 2 && (
              <>
                <div className="text-center space-y-4">
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-green-800 mb-2">¡Acuerdo Registrado!</h3>
                    <p className="text-sm text-green-700">
                      El contacto quedará registrado en nuestro sistema para garantizar el cumplimiento de la comisión.
                    </p>
                  </div>

                  {timeLeft > 0 && (
                    <div className="bg-blue-50 p-3 rounded-lg">
                      <p className="text-sm text-blue-700">
                        Los botones de contacto se habilitarán en: <strong>{timeLeft}s</strong>
                      </p>
                      <div className="w-full bg-blue-200 rounded-full h-2 mt-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full transition-all duration-1000"
                          style={{ width: `${((30 - timeLeft) / 30) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  )}

                  <div className="space-y-3">
                    <Button 
                      onClick={makePhoneCall}
                      className="w-full bg-green-600 hover:bg-green-700"
                      disabled={timeLeft > 0}
                    >
                      <Phone className="w-4 h-4 mr-2" />
                      Llamar a {worker.name}
                    </Button>
                    
                    <Button 
                      onClick={sendWhatsApp}
                      className="w-full bg-green-500 hover:bg-green-600"
                      disabled={timeLeft > 0}
                    >
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Enviar WhatsApp
                    </Button>
                  </div>

                  <div className="text-xs text-gray-500 mt-4">
                    <p>
                      Código de seguimiento: #TMP{Date.now()}<br/>
                      Este código identifica tu solicitud para efectos de comisión.
                    </p>
                  </div>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ContactModal;
