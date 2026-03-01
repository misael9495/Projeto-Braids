'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, Menu, X, Send, MapPin, Phone, Mail } from 'lucide-react';

export default function Home() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [clientName, setClientName] = useState('');
  const [ratings, setRatings] = useState({});

  const images = [
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/img-ev0qgTI5VjEjOXQzQ9sxeEJPQqaFf7.jpeg',
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/img1-xulvErrpNV3V8BvXY6ej67snYWuuTo.jpeg',
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/img3-cPZ7uuPMD3BDiZQsgxnwSTkVI3Aaqm.jpeg',
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/imgg-E7mYJ7LT1I7V3HXHBVnEzIX5MktBWV.jpeg',
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/img5-Niom80NggMyzOMfuKGvVe1H6NTvaTS.jpeg',
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/img6-AOrowvgAeANXXZP1Hjra66YwXwNeYW.jpeg',
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/img9-XYiTM3S4gBdZMna8IQ1CfQfzGq3Rmq.jpeg',
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/imggg-xgNEREQxIUaonyWe5BTuepPcN9nqmn.jpeg',
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-02-23%20at%2021.06.06-20SJ0nkQQJoVGazMnYqWdeWyK1rzNC.jpeg',
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/img8-neKF15gVJ0MW99MU133B1U499ZU7xU.jpeg',
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/img2-fDggQsEPmhLF36VuseqWj6XTNIQbBN.jpeg',
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-02-23%20at%2021.06.05-9KuxWzcRxHsID1tR1AizVS0f5akgeR.jpeg',
  ];

  const services = [
    {
      id: 1,
      name: 'Box Braids',
      description: 'Tranças clássicas com acabamento perfeito, ideais para proteção e durabilidade.',
      price: 'R$ 150 - R$ 250',
      duration: '4-6 horas',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/img1-xulvErrpNV3V8BvXY6ej67snYWuuTo.jpeg',
    },
    {
      id: 2,
      name: 'Box Braids Coloridas',
      description: 'Tranças com cores vibrantes e mechas, combinações únicas e personalizadas.',
      price: 'R$ 200 - R$ 300',
      duration: '5-7 horas',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/img3-cPZ7uuPMD3BDiZQsgxnwSTkVI3Aaqm.jpeg',
    },
    {
      id: 3,
      name: 'Cornrows',
      description: 'Penteados com tranças em padrões criativos e geométricos.',
      price: 'R$ 120 - R$ 200',
      duration: '3-5 horas',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/imgg-E7mYJ7LT1I7V3HXHBVnEzIX5MktBWV.jpeg',
    },
    {
      id: 4,
      name: 'Tranças Onduladas',
      description: 'Tranças com efeito wavy e ondulado para um look elegante e sofisticado.',
      price: 'R$ 180 - R$ 280',
      duration: '4-6 horas',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/img5-Niom80NggMyzOMfuKGvVe1H6NTvaTS.jpeg',
    },
    {
      id: 5,
      name: 'Ombré Braids',
      description: 'Gradiente de cores em tranças para um efeito visual deslumbrante.',
      price: 'R$ 220 - R$ 350',
      duration: '5-7 horas',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-02-23%20at%2021.06.06-20SJ0nkQQJoVGazMnYqWdeWyK1rzNC.jpeg',
    },
    {
      id: 6,
      name: 'Manutenção e Retoque',
      description: 'Limpeza, ajustes e melhorias em tranças já existentes.',
      price: 'R$ 80 - R$ 150',
      duration: '1-2 horas',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/img9-XYiTM3S4gBdZMna8IQ1CfQfzGq3Rmq.jpeg',
    },
  ];

  const testimonials = [
    {
      name: 'Maria Silva',
      text: 'Adorei o resultado! Saiu melhor do que eu imaginava. Profissional muito atenta aos detalhes.',
      rating: 5,
    },
    {
      name: 'Julia Costa',
      text: 'Excelente atendimento e qualidade impecável. Voltarei com certeza!',
      rating: 5,
    },
    {
      name: 'Ana Oliveira',
      text: 'Trabalho de arte! As tranças ficaram lindas e duraram muito mais do que esperava.',
      rating: 5,
    },
    {
      name: 'Carla Santos',
      text: 'A melhor que já fiz! Recomendo para todas as minhas amigas. Profissional de verdade!',
      rating: 5,
    },
  ];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleServiceClick = (service) => {
    setSelectedService(service);
    setShowModal(true);
  };

  const handleWhatsAppContact = () => {
    if (!clientName.trim()) {
      alert('Por favor, insira seu nome');
      return;
    }

    const message = `Olá! Meu nome é ${clientName}. Gostaria de agendar um horário para ${selectedService.name}. Preço: ${selectedService.price}`;
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/5516996243301?text=${encoded}`, '_blank');
    setClientName('');
    setShowModal(false);
  };

  const handleRating = (serviceId, rating) => {
    setRatings((prev) => ({
      ...prev,
      [serviceId]: rating,
    }));
    setTimeout(() => {
      alert('Obrigado pela sua avaliação!');
    }, 300);
  };

  useEffect(() => {
    const autoScroll = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(autoScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#faf8f3] via-[#fff5ef] to-[#faf8f3]">
      {/* Header */}
      <header className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 shadow-md border-b border-[#e8d5d0]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="AM BRAIDS" className="h-16 w-auto" />
          </div>

          <nav className="hidden md:flex gap-8">
            {['Início', 'Quem Somos', 'Serviços', 'Galeria', 'Avaliações', 'Contato'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="text-[#5a4a42] hover:text-[#d4a5d4] transition-colors font-medium"
              >
                {item}
              </a>
            ))}
          </nav>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-[#5a4a42]"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden bg-white border-t border-[#e8d5d0] px-6 py-4 space-y-3 animate-slideInUp">
            {['Início', 'Quem Somos', 'Serviços', 'Galeria', 'Avaliações', 'Contato'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="block text-[#5a4a42] hover:text-[#d4a5d4] font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* Hero Section */}
      <section id="início" className="pt-32 pb-20 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-30 z-0">
          <div className="absolute top-10 left-10 w-72 h-72 bg-[#f5d5e8] rounded-full mix-blend-multiply filter blur-3xl animate-float"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-[#e8d5d0] rounded-full mix-blend-multiply filter blur-3xl" style={{ animation: 'float 4s ease-in-out infinite', animationDelay: '1s' }}></div>
          <div className="absolute bottom-10 left-1/3 w-72 h-72 bg-[#d4c5c0] rounded-full mix-blend-multiply filter blur-3xl" style={{ animation: 'float 5s ease-in-out infinite', animationDelay: '2s' }}></div>
        </div>

        <div className="relative max-w-4xl mx-auto z-10 animate-slideInUp">
          <h2 className="text-5xl md:text-7xl font-bold mb-6 text-[#5a4a42]">
            Sua <span className="bg-gradient-to-r from-[#d4a5d4] to-[#e8b4d4] bg-clip-text text-transparent">Beleza</span> em Tranças
          </h2>
          <p className="text-xl text-[#9b8a84] mb-8 leading-relaxed max-w-2xl mx-auto">
            Especialista em tranças criativas, coloridas e elegantes. Transformamos seus cabelos em uma obra de arte com qualidade e estilo.
          </p>
          <button 
            onClick={() => document.getElementById('serviços')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-gradient-to-r from-[#d4a5d4] to-[#e8b4d4] text-white px-8 py-4 rounded-full font-bold hover:shadow-lg transition-all hover:scale-105 btn-glow"
          >
            Agende Agora
          </button>
        </div>
      </section>

      {/* Quem Somos */}
      <section id="quem-somos" className="py-20 px-6 bg-white/40 backdrop-blur-sm border-y border-[#e8d5d0]">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-[#d4a5d4] to-[#e8b4d4] bg-clip-text text-transparent animate-fadeInDown">
            Quem Somos
          </h3>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fadeInLeft">
              <div className="aspect-square bg-gradient-to-br from-[#f5d5e8] to-[#e8d5d0] rounded-3xl overflow-hidden shadow-2xl border-8 border-white/50 card-hover-lift">
                <img 
                  src="/agatha.png" 
                  alt="Agatha Milena" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="animate-fadeInRight space-y-6">
              <h4 className="text-3xl font-bold text-[#5a4a42]">Agatha Milena</h4>
              <p className="text-lg text-[#5a4a42] leading-relaxed">
                Profissional apaixonada por tranças com mais de 5 anos de experiência. Cada trabalho é desenvolvido com cuidado, dedicação e amor pelos detalhes.
              </p>

              <div className="grid grid-cols-3 gap-4">
                <div className="bg-gradient-to-br from-[#f5d5e8] to-[#e8d5d0] rounded-2xl p-6 text-center hover:scale-105 transition-transform card-hover-lift">
                  <div className="text-3xl font-bold bg-gradient-to-r from-[#d4a5d4] to-[#e8b4d4] bg-clip-text text-transparent">100+</div>
                  <p className="text-[#5a4a42] font-semibold text-sm">Clientes Felizes</p>
                </div>
                <div className="bg-gradient-to-br from-[#e8d5d0] to-[#d4c5c0] rounded-2xl p-6 text-center hover:scale-105 transition-transform card-hover-lift">
                  <div className="text-3xl font-bold bg-gradient-to-r from-[#d4a5d4] to-[#e8b4d4] bg-clip-text text-transparent">100+</div>
                  <p className="text-[#5a4a42] font-semibold text-sm">Tranças Feitas</p>
                </div>
                <div className="bg-gradient-to-br from-[#d4c5c0] to-[#e8d5d0] rounded-2xl p-6 text-center hover:scale-105 transition-transform card-hover-lift">
                  <div className="text-3xl font-bold bg-gradient-to-r from-[#d4a5d4] to-[#e8b4d4] bg-clip-text text-transparent">⭐ 5.0</div>
                  <p className="text-[#5a4a42] font-semibold text-sm">Avaliação</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Galeria */}
      <section id="galeria" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-[#d4a5d4] to-[#e8b4d4] bg-clip-text text-transparent animate-fadeInDown">
            Galeria de Trabalhos
          </h3>

          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl bg-white/50 backdrop-blur-sm border-8 border-white animate-scaleIn">
              <div className="relative w-full aspect-square md:aspect-video">
                <img
                  src={images[currentImageIndex]}
                  alt="Trabalho de trança"
                  className="w-full h-full object-cover animate-scaleIn"
                />
              </div>
            </div>

            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-[#d4a5d4] p-3 rounded-full shadow-lg transition-all z-10 hover:scale-110 btn-glow"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-[#d4a5d4] p-3 rounded-full shadow-lg transition-all z-10 hover:scale-110 btn-glow"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <div className="flex gap-2 mt-6 overflow-x-auto pb-2 justify-center">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  className={`w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 transition-all border-2 ${
                    idx === currentImageIndex
                      ? 'ring-2 ring-[#d4a5d4] scale-110 border-[#d4a5d4]'
                      : 'opacity-60 hover:opacity-100 border-[#e8d5d0]'
                  }`}
                >
                  <img src={img} alt={`Thumb ${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section id="serviços" className="py-20 px-6 bg-gradient-to-r from-[#f5d5e8]/30 to-[#e8d5d0]/30 border-y border-[#e8d5d0]">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-[#d4a5d4] to-[#e8b4d4] bg-clip-text text-transparent animate-fadeInDown">
            Catálogo de Serviços
          </h3>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <div
                key={service.id}
                className="group bg-white/80 backdrop-blur-sm rounded-3xl overflow-hidden card-hover-lift cursor-pointer border-2 border-[#e8d5d0] hover:border-[#d4a5d4] transition-all shadow-lg"
                onClick={() => handleServiceClick(service)}
                style={{
                  animation: `fadeInUp 0.6s ease-out ${idx * 0.1}s both`,
                }}
              >
                <div className="h-48 bg-gradient-to-br from-[#d4a5d4] to-[#e8b4d4] overflow-hidden group-hover:shadow-xl transition-all">
                  <img 
                    src={service.image} 
                    alt={service.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-8">
                  <h4 className="text-2xl font-bold text-[#5a4a42] mb-3">{service.name}</h4>
                  <p className="text-[#9b8a84] mb-4 leading-relaxed text-sm">{service.description}</p>
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-lg font-bold bg-gradient-to-r from-[#d4a5d4] to-[#e8b4d4] bg-clip-text text-transparent">{service.price}</span>
                    <span className="text-xs bg-[#f5d5e8] text-[#5a4a42] px-3 py-1 rounded-full font-semibold">{service.duration}</span>
                  </div>
                  <div className="flex gap-2">
                    <button className="flex-1 bg-gradient-to-r from-[#d4a5d4] to-[#e8b4d4] text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all hover:scale-105">
                      Agendar
                    </button>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRating(service.id, 5);
                      }}
                      className="px-4 py-3 bg-white border-2 border-[#d4a5d4] text-[#d4a5d4] rounded-lg font-semibold hover:bg-[#f5d5e8] transition-all"
                    >
                      <Star className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Avaliações */}
      <section id="avaliações" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-[#d4a5d4] to-[#e8b4d4] bg-clip-text text-transparent animate-fadeInDown">
            O que Clientes Dizem
          </h3>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div
                key={idx}
                className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 card-hover-lift border-2 border-[#e8d5d0] hover:border-[#d4a5d4] transition-all shadow-lg"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${idx * 0.1}s both`,
                }}
              >
                <div className="flex gap-1 mb-4">
                  {Array(testimonial.rating)
                    .fill(0)
                    .map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-[#d4a5d4] text-[#d4a5d4]" />
                    ))}
                </div>
                <p className="text-[#5a4a42] mb-4 italic leading-relaxed text-lg">"{testimonial.text}"</p>
                <p className="font-bold text-[#d4a5d4]">— {testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contato */}
      <section id="contato" className="py-20 px-6 bg-gradient-to-r from-[#d4a5d4] to-[#e8b4d4] border-t border-[#d4a5d4]">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-4xl font-bold text-center mb-4 text-white animate-fadeInDown">Vamos Conversar?</h3>
          <p className="text-center text-white/95 mb-12 text-lg">Entre em contato conosco para agendar seu horário ou tirar dúvidas.</p>

          <div className="grid md:grid-cols-3 gap-8">
            <a href="https://maps.app.goo.gl/kxnqNgkMk6ZwCnvG7" target="_blank" rel="noopener noreferrer" className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-white text-center card-hover-lift border border-white/30 transition-all hover:bg-white/30">
              <MapPin className="w-8 h-8 mx-auto mb-4" />
              <p className="font-semibold mb-2">Localização</p>
              <p className="text-white/80 text-sm">Taquaritinga, SP</p>
            </a>
            <a href="https://wa.me/5516996243301" target="_blank" rel="noopener noreferrer" className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-white text-center card-hover-lift border border-white/30 transition-all hover:bg-white/30">
              <Phone className="w-8 h-8 mx-auto mb-4" />
              <p className="font-semibold mb-2">Whatsapp</p>
              <p className="text-white/80 text-sm">(16) 99624-3301</p>
            </a>
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-white text-center card-hover-lift border border-white/30">
              <Mail className="w-8 h-8 mx-auto mb-4" />
              <p className="font-semibold mb-2">Email</p>
              <p className="text-white/80 text-sm">milenaagatha77@gmail.com</p>
            </div>
          </div>
        </div>
      </section>

      {/* Modal */}
      {showModal && selectedService && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 backdrop-blur-sm animate-fadeInDown">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full animate-scaleIn shadow-2xl border-4 border-[#f5d5e8]">
            <h4 className="text-2xl font-bold text-[#5a4a42] mb-2">{selectedService.name}</h4>
            <p className="text-[#9b8a84] mb-6 leading-relaxed">{selectedService.description}</p>

            <div className="mb-6 p-4 bg-[#f5d5e8] rounded-xl">
              <p className="text-sm text-[#9b8a84] mb-1">Duração</p>
              <p className="font-bold text-[#5a4a42]">{selectedService.duration}</p>
              <p className="text-sm text-[#9b8a84] mt-2">Valor</p>
              <p className="font-bold text-[#d4a5d4] text-lg">{selectedService.price}</p>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-[#5a4a42] mb-2">Seu Nome</label>
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Digite seu nome"
                className="w-full px-4 py-3 border-2 border-[#e8d5d0] rounded-lg focus:outline-none focus:border-[#d4a5d4] focus:ring-2 focus:ring-[#d4a5d4]/20"
              />
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => {
                  setShowModal(false);
                  setClientName('');
                }}
                className="flex-1 border-2 border-[#e8d5d0] text-[#5a4a42] py-3 rounded-lg font-semibold hover:bg-[#faf8f3] transition-all"
              >
                Cancelar
              </button>
              <button
                onClick={handleWhatsAppContact}
                className="flex-1 bg-gradient-to-r from-[#d4a5d4] to-[#e8b4d4] text-white py-3 rounded-lg font-semibold hover:shadow-lg flex items-center justify-center gap-2 transition-all hover:scale-105 btn-glow"
              >
                <Send className="w-5 h-5" />
                WhatsApp
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-[#5a4a42] text-white py-12 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <img src="/logo.png" alt="AM BRAIDS" className="h-24 w-auto mx-auto mb-4" />
          <p className="text-white/80 mb-8">Especialista em tranças criativas e elegantes</p>
          <div className="flex justify-center gap-8 mb-8">
            <a href="https://www.instagram.com/thaa.szn_" target="_blank" rel="noopener noreferrer" className="hover:text-[#d4a5d4] transition-colors font-semibold">Instagram</a>
          </div>
          <p className="text-white/60 text-sm">© 2026 AM BRAIDS. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
