import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MapPin, Calendar, ArrowRight, X, ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import AnimatedCard from '@/components/ui/AnimatedCard';

const projects = [
  {
    id: 1,
    title: "Modern Luxury Villa",
    description: "A stunning 4-bedroom villa with open-concept living spaces, featuring a seamless blend of contemporary design and natural materials. Custom furniture and lighting create an elegant atmosphere throughout.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=80",
    date: "December 2024",
    location: "Mumbai, Maharashtra",
    category: "living_room"
  },
  {
    id: 2,
    title: "Minimalist Master Bedroom",
    description: "A serene bedroom retreat with clean lines, neutral palette, and luxurious textures. Features custom built-in storage and ambient lighting design.",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200&q=80",
    date: "November 2024",
    location: "Bangalore, Karnataka",
    category: "bedroom"
  },
  {
    id: 3,
    title: "Contemporary Kitchen",
    description: "A chef's dream kitchen with state-of-the-art appliances, marble countertops, and smart storage solutions. Perfect blend of functionality and style.",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&q=80",
    date: "October 2024",
    location: "Delhi, NCR",
    category: "kitchen"
  },
  {
    id: 4,
    title: "Spa-Inspired Bathroom",
    description: "A luxurious bathroom featuring natural stone, rainfall shower, freestanding tub, and custom vanity. Designed for ultimate relaxation.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
    date: "September 2024",
    location: "Chennai, Tamil Nadu",
    category: "bathroom"
  },
  {
    id: 5,
    title: "Executive Home Office",
    description: "A sophisticated home office with custom walnut desk, ergonomic design, and integrated technology. Perfect for productive work-from-home days.",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&q=80",
    date: "August 2024",
    location: "Hyderabad, Telangana",
    category: "office"
  },
  {
    id: 6,
    title: "Rooftop Garden Lounge",
    description: "An outdoor living space with comfortable seating, fire pit, and vertical gardens. Perfect for entertaining and relaxation.",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80",
    date: "July 2024",
    location: "Pune, Maharashtra",
    category: "outdoor"
  },
  {
    id: 7,
    title: "Scandinavian Living Room",
    description: "A bright and airy living space with clean Scandinavian aesthetics, featuring natural wood, cozy textiles, and minimalist furniture.",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&q=80",
    date: "June 2024",
    location: "Kolkata, West Bengal",
    category: "living_room"
  },
  {
    id: 8,
    title: "Bohemian Bedroom Suite",
    description: "A warm and inviting bedroom with layered textures, vintage finds, and global influences. Features custom headboard and artisanal lighting.",
    image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=1200&q=80",
    date: "May 2024",
    location: "Jaipur, Rajasthan",
    category: "bedroom"
  }
];

const categories = [
  { value: "all", label: "All Projects" },
  { value: "living_room", label: "Living Room" },
  { value: "bedroom", label: "Bedroom" },
  { value: "kitchen", label: "Kitchen" },
  { value: "bathroom", label: "Bathroom" },
  { value: "office", label: "Office" },
  { value: "outdoor", label: "Outdoor" }
];

export default function PreviousWork() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const filteredProjects = selectedCategory === "all" 
    ? projects 
    : projects.filter(p => p.category === selectedCategory);

  const openLightbox = (project, index) => {
    setSelectedProject(project);
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setSelectedProject(null);
  };

  const nextProject = () => {
    const currentIndex = filteredProjects.findIndex(p => p.id === selectedProject.id);
    const nextIndex = (currentIndex + 1) % filteredProjects.length;
    setSelectedProject(filteredProjects[nextIndex]);
  };

  const prevProject = () => {
    const currentIndex = filteredProjects.findIndex(p => p.id === selectedProject.id);
    const prevIndex = (currentIndex - 1 + filteredProjects.length) % filteredProjects.length;
    setSelectedProject(filteredProjects[prevIndex]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 py-12 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <AnimatedCard>
          <div className="text-center mb-12">
            <span className="text-orange-500 font-medium tracking-widest uppercase text-sm">Portfolio</span>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mt-4">
              Our Previous Work
            </h1>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Explore our collection of beautifully designed spaces that showcase our commitment to excellence
            </p>
          </div>
        </AnimatedCard>

        {/* Category Tabs */}
        <AnimatedCard delay={0.1}>
          <div className="flex justify-center mb-12">
            <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
              <TabsList className="bg-white shadow-lg shadow-gray-200/50 p-2 rounded-2xl flex-wrap h-auto gap-2">
                {categories.map(cat => (
                  <TabsTrigger
                    key={cat.value}
                    value={cat.value}
                    className="rounded-xl px-6 py-3 data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-blue-500/30 transition-all"
                  >
                    {cat.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>
        </AnimatedCard>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
              >
                <Card 
                  className="group overflow-hidden border-0 shadow-xl shadow-gray-200/50 rounded-2xl bg-white hover:shadow-2xl transition-all duration-500 cursor-pointer"
                  onClick={() => openLightbox(project, idx)}
                >
                  <div className="relative h-64 overflow-hidden">
                    <motion.img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-white/90 text-gray-800 backdrop-blur-sm">
                        {categories.find(c => c.value === project.category)?.label}
                      </Badge>
                    </div>
                    <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="p-3 bg-white/20 backdrop-blur-sm rounded-full">
                        <Eye className="w-5 h-5 text-white" />
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-500 text-sm line-clamp-2 mb-4">
                      {project.description}
                    </p>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2 text-gray-400">
                        <Calendar className="w-4 h-4 text-orange-500" />
                        <span>{project.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-400">
                        <MapPin className="w-4 h-4 text-orange-500" />
                        <span className="truncate max-w-[120px]">{project.location}</span>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500">No projects found in this category.</p>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 z-10 p-2 bg-white/90 rounded-full shadow-lg hover:bg-white transition-colors"
              >
                <X className="w-6 h-6 text-gray-800" />
              </button>

              {/* Navigation Buttons */}
              <button
                onClick={prevProject}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-3 bg-white/90 rounded-full shadow-lg hover:bg-white transition-colors"
              >
                <ChevronLeft className="w-6 h-6 text-gray-800" />
              </button>
              <button
                onClick={nextProject}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-3 bg-white/90 rounded-full shadow-lg hover:bg-white transition-colors"
              >
                <ChevronRight className="w-6 h-6 text-gray-800" />
              </button>

              <div className="grid md:grid-cols-2">
                <div className="h-64 md:h-[500px]">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <Badge className="w-fit bg-blue-100 text-blue-700 mb-4">
                    {categories.find(c => c.value === selectedProject.category)?.label}
                  </Badge>
                  <h2 className="text-3xl font-bold text-gray-800 mb-4">
                    {selectedProject.title}
                  </h2>
                  <p className="text-gray-500 mb-8 leading-relaxed">
                    {selectedProject.description}
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-orange-100 rounded-lg">
                        <Calendar className="w-5 h-5 text-orange-500" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 uppercase tracking-wide">Delivery Date</p>
                        <p className="font-medium text-gray-800">{selectedProject.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-orange-100 rounded-lg">
                        <MapPin className="w-5 h-5 text-orange-500" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 uppercase tracking-wide">Location</p>
                        <p className="font-medium text-gray-800">{selectedProject.location}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}