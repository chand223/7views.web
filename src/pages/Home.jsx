import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Sparkles, Award, Users, Home as HomeIcon, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import Logo from '@/components/ui/Logo';
import AnimatedCard from '@/components/ui/AnimatedCard';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const interiorImages = [
  {
    url: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&q=80",
    title: "Modern Living Room",
    style: "Contemporary"
  },
  {
    url: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200&q=80",
    title: "Minimalist Bedroom",
    style: "Minimalist"
  },
  {
    url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=80",
    title: "Luxury Kitchen",
    style: "Luxury"
  },
  {
    url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
    title: "Elegant Bathroom",
    style: "Modern"
  },
  {
    url: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&q=80",
    title: "Cozy Office Space",
    style: "Scandinavian"
  }
];

const journeySteps = [
  {
    year: "2018",
    title: "The Beginning",
    description: "7Views was founded with a vision to transform spaces into experiences.",
    icon: Sparkles
  },
  {
    year: "2020",
    title: "Growing Together",
    description: "Expanded our team and completed 50+ residential projects.",
    icon: Users
  },
  {
    year: "2022",
    title: "Awards & Recognition",
    description: "Won Best Interior Design Studio award in the region.",
    icon: Award
  },
  {
    year: "2024",
    title: "New Horizons",
    description: "Launched commercial design services and smart home integration.",
    icon: HomeIcon
  }
];

export default function Home() {
  const [currentImage, setCurrentImage] = useState(0);
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const introTimer = setTimeout(() => setShowIntro(false), 2000);
    return () => clearTimeout(introTimer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % interiorImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const nextImage = () => setCurrentImage((prev) => (prev + 1) % interiorImages.length);
  const prevImage = () => setCurrentImage((prev) => (prev - 1 + interiorImages.length) % interiorImages.length);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* Logo Intro Animation */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="fixed inset-0 z-50 bg-white flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0, rotateY: -180 }}
              animate={{ scale: 1, opacity: 1, rotateY: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <Logo size="xl" animated />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentImage}
              src={interiorImages[currentImage].url}
              alt={interiorImages[currentImage].title}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="w-full h-full object-cover"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevImage}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-all"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextImage}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-all"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
          <AnimatedCard delay={0.2}>
            <div className="max-w-2xl">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="mb-6"
              >
                <Logo size="md" />
              </motion.div>
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                Design Your
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-500">
                  Dream Space
                </span>
              </h1>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                We transform ordinary spaces into extraordinary experiences. 
                Let us bring your vision to life with our expert interior design services.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to={createPageUrl('Appointment')}>
                  <Button className="h-14 px-8 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-lg shadow-blue-500/30 group text-lg">
                    Book Free Consultation
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link to={createPageUrl('PreviousWork')}>
                  <Button variant="outline" className="h-14 px-8 border-white/30 text-white hover:bg-white/10 rounded-xl text-lg">
                    View Our Work
                  </Button>
                </Link>
              </div>
            </div>
          </AnimatedCard>
        </div>

        {/* Image Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
          {interiorImages.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentImage(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === currentImage ? 'w-8 bg-orange-500' : 'w-2 bg-white/50 hover:bg-white/70'
              }`}
            />
          ))}
        </div>

        {/* Current Image Info */}
        <motion.div
          key={currentImage}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute bottom-8 right-8 z-20 bg-white/10 backdrop-blur-md rounded-xl p-4 text-white"
        >
          <p className="text-sm text-orange-400 font-medium">{interiorImages[currentImage].style}</p>
          <p className="font-semibold">{interiorImages[currentImage].title}</p>
        </motion.div>
      </section>

      {/* Journey Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <AnimatedCard>
            <div className="text-center mb-16">
              <span className="text-orange-500 font-medium tracking-widest uppercase text-sm">Our Story</span>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mt-4">
                The 7Views Journey
              </h2>
              <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
                From a small studio to an award-winning design firm, here's how we've grown
              </p>
            </div>
          </AnimatedCard>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-orange-500 to-green-500 hidden md:block" />

            <div className="space-y-12">
              {journeySteps.map((step, idx) => (
                <AnimatedCard key={idx} delay={idx * 0.15}>
                  <div className={`flex items-center gap-8 ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                    <div className={`flex-1 ${idx % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                      <Card className="inline-block p-8 bg-white border-0 shadow-xl shadow-gray-200/50 rounded-2xl hover:shadow-2xl transition-shadow duration-300">
                        <div className={`flex items-center gap-4 mb-4 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                          <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg shadow-blue-500/30">
                            <step.icon className="w-6 h-6 text-white" />
                          </div>
                          <span className="text-3xl font-bold text-orange-500">{step.year}</span>
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">{step.title}</h3>
                        <p className="text-gray-500">{step.description}</p>
                      </Card>
                    </div>
                    <div className="hidden md:flex w-4 h-4 rounded-full bg-white border-4 border-blue-500 z-10" />
                    <div className="flex-1 hidden md:block" />
                  </div>
                </AnimatedCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Preview */}
      <section className="py-24 px-6 bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <AnimatedCard>
            <div className="text-center mb-16">
              <span className="text-orange-500 font-medium tracking-widest uppercase text-sm">Portfolio</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mt-4">
                Featured Designs
              </h2>
            </div>
          </AnimatedCard>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {interiorImages.slice(0, 3).map((img, idx) => (
              <AnimatedCard key={idx} delay={idx * 0.1}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className="relative group rounded-2xl overflow-hidden"
                >
                  <img
                    src={img.url}
                    alt={img.title}
                    className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-orange-400 text-sm font-medium">{img.style}</p>
                    <h3 className="text-white text-xl font-bold">{img.title}</h3>
                    <div className="flex items-center gap-1 mt-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-orange-400 fill-orange-400" />
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatedCard>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to={createPageUrl('PreviousWork')}>
              <Button className="h-14 px-8 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-lg shadow-blue-500/30 group text-lg">
                View All Projects
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <AnimatedCard>
            <Card className="p-12 bg-gradient-to-br from-blue-600 to-blue-700 border-0 rounded-3xl text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-orange-500/20 rounded-full blur-3xl" />
              
              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Ready to Transform Your Space?
                </h2>
                <p className="text-blue-100 mb-8 max-w-xl mx-auto">
                  Book a free consultation with our expert designers and start your journey to a beautiful home.
                </p>
                <Link to={createPageUrl('Appointment')}>
                  <Button className="h-14 px-10 bg-white text-blue-600 hover:bg-gray-100 rounded-xl shadow-lg group text-lg font-semibold">
                    Book Free Appointment
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </Card>
          </AnimatedCard>
        </div>
      </section>
    </div>
  );
}