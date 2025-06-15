
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { MessageCircle, Send, Star, Bug, Lightbulb, Heart, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import emailjs from '@emailjs/browser';

interface FeedbackModalProps {
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const FeedbackModal = ({ isOpen, onOpenChange }: FeedbackModalProps) => {
  const [feedbackType, setFeedbackType] = useState('');
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [rating, setRating] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  // Configuración EmailJS - ¡YA CONFIGURADO!
  const EMAILJS_SERVICE_ID = 'service_x0jx62b';
  const EMAILJS_TEMPLATE_ID = 'template_zq98806';
  const EMAILJS_PUBLIC_KEY = 'OnJJHTrv804qMfI01';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Preparar datos para enviar
      const templateParams = {
        feedback_type: feedbackTypes.find(t => t.value === feedbackType)?.label || feedbackType,
        message: message,
        user_email: email || 'No proporcionado',
        rating: rating ? `${rating} estrellas` : 'No calificado',
        timestamp: new Date().toLocaleString('es-ES')
      };

      console.log('Enviando feedback:', templateParams);

      // Enviar email usando EmailJS
      const result = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY
      );

      console.log('Email enviado exitosamente:', result);

      toast({
        title: "¡Feedback enviado exitosamente!",
        description: "Hemos recibido tu sugerencia y te responderemos pronto si proporcionaste tu email.",
      });
      
      // Limpiar formulario
      setMessage('');
      setEmail('');
      setFeedbackType('');
      setRating('');
      
      // Cerrar modal
      if (onOpenChange) onOpenChange(false);

    } catch (error) {
      console.error('Error enviando feedback:', error);
      toast({
        title: "Error al enviar",
        description: "Hubo un problema enviando tu feedback. Por favor intenta de nuevo.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const feedbackTypes = [
    { value: 'suggestion', label: 'Sugerencia de mejora', icon: Lightbulb },
    { value: 'bug', label: 'Reportar problema', icon: Bug },
    { value: 'feature', label: 'Nueva funcionalidad', icon: Star },
    { value: 'general', label: 'Comentario general', icon: Heart }
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md mx-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <MessageCircle className="w-5 h-5 text-blue-600" />
            Envíanos tu feedback
          </DialogTitle>
          <DialogDescription>
            Tu opinión nos ayuda a mejorar Temporal para toda la comunidad
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="type">Tipo de feedback</Label>
            <Select value={feedbackType} onValueChange={setFeedbackType} required>
              <SelectTrigger>
                <SelectValue placeholder="¿Qué tipo de feedback quieres enviar?" />
              </SelectTrigger>
              <SelectContent>
                {feedbackTypes.map((type) => {
                  const IconComponent = type.icon;
                  return (
                    <SelectItem key={type.value} value={type.value}>
                      <div className="flex items-center gap-2">
                        <IconComponent className="w-4 h-4" />
                        {type.label}
                      </div>
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="rating">¿Cómo calificarías tu experiencia hasta ahora?</Label>
            <Select value={rating} onValueChange={setRating}>
              <SelectTrigger>
                <SelectValue placeholder="Calificación (opcional)" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="5">⭐⭐⭐⭐⭐ Excelente</SelectItem>
                <SelectItem value="4">⭐⭐⭐⭐ Muy buena</SelectItem>
                <SelectItem value="3">⭐⭐⭐ Buena</SelectItem>
                <SelectItem value="2">⭐⭐ Regular</SelectItem>
                <SelectItem value="1">⭐ Necesita mejorar</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="message">Tu mensaje</Label>
            <Textarea
              id="message"
              placeholder="Cuéntanos tu sugerencia, problema o idea..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              rows={4}
            />
          </div>

          <div>
            <Label htmlFor="email">Email (opcional)</Label>
            <Input
              id="email"
              type="email"
              placeholder="tu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <p className="text-xs text-gray-500 mt-1">
              Solo si quieres que te respondamos directamente
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange && onOpenChange(false)}
              className="flex-1"
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 bg-blue-600 hover:bg-blue-700"
            >
              {isSubmitting ? (
                "Enviando..."
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Enviar
                </>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default FeedbackModal;
