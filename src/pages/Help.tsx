
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ArrowLeft, MessageCircle, Mail, Phone, Globe } from "lucide-react";

interface HelpProps {
  onBack: () => void;
}

const Help = ({ onBack }: HelpProps) => {
  const faqs = [
    {
      question: "¿Cómo creo una cuenta?",
      answer: "Puedes crear una cuenta registrándote con tu correo electrónico o usando tu cuenta de Google/Facebook en la pantalla de inicio.",
    },
    {
      question: "¿Cómo solicito un servicio?",
      answer: "Navega a la sección de 'Buscar Servicio', selecciona la categoría deseada y describe tu necesidad. Luego, podrás ver los especialistas disponibles.",
    },
    {
      question: "¿Cómo puedo contactar a un especialista?",
      answer: "Una vez que hayas seleccionado un especialista, podrás contactarlo directamente a través del chat de la aplicación o por el método de contacto que haya especificado.",
    },
    {
      question: "¿Qué hago si tengo un problema con un servicio?",
      answer: "Si surge algún inconveniente, por favor, dirígete a la sección de 'Soporte' en el menú de tu perfil y envíanos un mensaje detallando tu problema. Te ayudaremos lo antes posible.",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-blue-900">Centro de Ayuda</h1>
            <p className="text-gray-600">Encuentra respuestas a tus preguntas y cómo contactarnos.</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Preguntas Frecuentes */}
          <Card className="border-blue-200">
            <CardHeader>
              <CardTitle>Preguntas Frecuentes (FAQ)</CardTitle>
              <CardDescription>Encuentra respuestas rápidas a las dudas más comunes.</CardDescription>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger>{faq.question}</AccordionTrigger>
                    <AccordionContent>{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>

          {/* Contacto */}
          <Card className="border-blue-200">
            <CardHeader>
              <CardTitle>Contáctanos</CardTitle>
              <CardDescription>Si no encuentras lo que buscas, estamos aquí para ayudarte.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button className="w-full flex items-center gap-2">
                <Mail className="w-5 h-5" />
                Enviar un Email
              </Button>
              <Button className="w-full flex items-center gap-2" variant="outline">
                <Phone className="w-5 h-5" />
                Llamar a Soporte
              </Button>
              <Button className="w-full flex items-center gap-2" variant="outline">
                <Globe className="w-5 h-5" />
                Visitar nuestro sitio web
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Help;
