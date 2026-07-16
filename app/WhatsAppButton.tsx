"use client";
import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function WhatsAppButton() {
  // Reemplaza con tu número (código de país + número, sin símbolos)
  const phoneNumber = "525561501122"; 
  const message = "Hola Emiro, vi tu portafolio y me gustaría cotizar un proyecto.";
  const waLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <motion.a
      href={waLink}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-green-500 rounded-full shadow-[0_0_15px_rgba(34,197,94,0.5)] hover:bg-green-400 transition-colors"
    >
      <MessageCircle size={28} className="text-white" />
    </motion.a>
  );
}