// src/app/parcerias/page.tsx
"use client";

import React, { useState } from 'react';
import { User, Mail, Building, MessageSquare, Send, Handshake } from 'lucide-react';

export default function ParceriasPage() {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    empresa: "",
    telefone: "",
    mensagem: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const response = await fetch('/api/parcerias', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (response.ok) {
        // Reset form on success
        setFormData({
          nome: "",
          email: "",
          empresa: "",
          telefone: "",
          mensagem: ""
        });
        setSubmitStatus("success");
      } else {
        console.error('Server error:', result.error);
        setSubmitStatus("error");
      }
    } catch (error) {
      console.error('Network error:', error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="w-full bg-apllo-red min-h-screen">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="bg-apllo-cream rounded-full mb-6 sm:mb-8 inline-block px-8 sm:px-12 py-4 sm:py-5">
            <div className="flex items-center gap-4">
              <Handshake className="h-8 w-8 text-apllo-red" />
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-apllo-red font-display">
                Parcerias
              </h1>
            </div>
          </div>
          
          <p className="text-lg sm:text-xl text-apllo-cream max-w-2xl mx-auto leading-relaxed">
            Interessado em fazer parceria com a APLLO? Entre em contato conosco e vamos construir algo incrível juntos!
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-white/95 rounded-xl border border-gray-200 p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name and Email Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="nome" className="block text-sm font-medium text-apllo-red mb-2">
                  <User className="inline h-4 w-4 mr-2" />
                  Nome Completo *
                </label>
                <input
                  type="text"
                  id="nome"
                  name="nome"
                  value={formData.nome}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-apllo-red focus:outline-none transition-colors"
                  placeholder="Seu nome completo"
                  suppressHydrationWarning={true}
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-apllo-red mb-2">
                  <Mail className="inline h-4 w-4 mr-2" />
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-apllo-red focus:outline-none transition-colors"
                  placeholder="seu@email.com"
                  suppressHydrationWarning={true}
                />
              </div>
            </div>

            {/* Company and Phone Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="empresa" className="block text-sm font-medium text-apllo-red mb-2">
                  <Building className="inline h-4 w-4 mr-2" />
                  Empresa/Organização
                </label>
                <input
                  type="text"
                  id="empresa"
                  name="empresa"
                  value={formData.empresa}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-apllo-red focus:outline-none transition-colors"
                  placeholder="Nome da sua empresa"
                  suppressHydrationWarning={true}
                />
              </div>

              <div>
                <label htmlFor="telefone" className="block text-sm font-medium text-apllo-red mb-2">
                  Telefone
                </label>
                <input
                  type="tel"
                  id="telefone"
                  name="telefone"
                  value={formData.telefone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-apllo-red focus:outline-none transition-colors"
                  placeholder="+351 xxx xxx xxx"
                  suppressHydrationWarning={true}
                />
              </div>
            </div>

            {/* Message */}
            <div>
              <label htmlFor="mensagem" className="block text-sm font-medium text-apllo-red mb-2">
                <MessageSquare className="inline h-4 w-4 mr-2" />
                Mensagem *
              </label>
              <textarea
                id="mensagem"
                name="mensagem"
                value={formData.mensagem}
                onChange={handleInputChange}
                required
                rows={5}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-apllo-red focus:outline-none transition-colors resize-vertical"
                placeholder="Conte-nos sobre sua proposta de parceria, seus objetivos e como podemos trabalhar juntos..."
                suppressHydrationWarning={true}
              />
            </div>

            {/* Submit Button */}
            <div className="flex justify-center">
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-apllo-red text-white px-8 py-3 rounded-xl font-medium hover:bg-apllo-red/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    Enviando...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Enviar Proposta
                  </>
                )}
              </button>
            </div>

            {/* Status Messages */}
            {submitStatus === "success" && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-green-800 text-center">
                ✅ Mensagem enviada com sucesso! Entraremos em contato em breve.
              </div>
            )}

            {submitStatus === "error" && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-800 text-center">
                ❌ Erro ao enviar mensagem. Tente novamente ou entre em contato diretamente.
              </div>
            )}
          </form>
        </div>

        {/* Contact Through Social Media */}
        <div className="mt-8 text-center">
          <div className="backdrop-blur-sm rounded-2xl p-6">
            <h3 className="text-xl font-bold text-apllo-cream mb-6">
              Ou entre em contato conosco através das plataformas
            </h3>
            
            <div className="flex justify-center space-x-6">
              <a 
                href="https://www.instagram.com/sweetapllo" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group flex flex-col items-center space-y-2 p-4 rounded-3xl hover:bg-white/20 transition-all duration-200"
              >
                <div className="p-3 rounded-full bg-apllo-cream text-apllo-red group-hover:scale-110 transition-transform">
                  <i className="fa-brands fa-instagram text-2xl"></i>
                </div>
                <span className="text-apllo-cream font-medium">Instagram</span>
              </a>
              
              <a 
                href="https://wa.me/351961265601?text=Ol%C3%A1!%20Tenho%20interesse%20em%20parceria%20com%20a%20APLLO." 
                target="_blank" 
                rel="noopener noreferrer"
                className="group flex flex-col items-center space-y-2 p-4 rounded-3xl hover:bg-white/20 transition-all duration-200"
              >
                <div className="p-3 rounded-full bg-apllo-cream text-apllo-red group-hover:scale-110 transition-transform">
                  <i className="fa-brands fa-whatsapp text-2xl"></i>
                </div>
                <span className="text-apllo-cream font-medium">WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}