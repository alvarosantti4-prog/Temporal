
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { MessageCircle, Send, Star, Bug, Lightbulb, Heart } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simular envío (en producción iría a una API)
    setTimeout(() => {
      toast({
        title: "¡Gracias por tu feedback!",
        description: "Hemos recibido tu sugerencia y la revisaremos pronto.",
      });
      
      // Limpiar formulario
      setMessage('');
      setEmail('');
      setFeedbackType('');
      setRating('');
      setIsSubmitting(false);
      
      // Cerrar modal
      if (onOpenChange) onOpenChange(false);
    }, 1000);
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
