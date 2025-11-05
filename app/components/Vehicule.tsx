'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

interface Vehicle {
  id: number;
  name: string;
  category: string;
  image: string;
  description: string;
  specs: {
    label: string;
    value: string;
  }[];
  features: string[];
  color: string;
}

const vehicles: Vehicle[] = [
  {
    id: 1,
    name: "Alliance GT Pro",
    category: "Performance",
    image: "/voit1.png",
    description: "Notre véhicule phare alliant performance exceptionnelle et confort premium pour une expérience de conduite inégalée.",
    specs: [
      { label: "Puissance", value: "450 HP" },
      { label: "0-100 km/h", value: "3.9s" },
      { label: "Vitesse Max", value: "280 km/h" },
      { label: "Autonomie", value: "600 km" }
    ],
    features: ["Conduite Autonome", "Intérieur Luxe", "Système Audio Premium", "Sécurité Avancée"],
    color: "from-blue-500 to-blue-700"
  },
  {
    id: 2,
    name: "Alliance Urban",
    category: "Ville",
    image: "/voit2.png",
    description: "Conçu pour la vie urbaine moderne, compact et agile tout en offrant un confort et une technologie de pointe.",
    specs: [
      { label: "Puissance", value: "180 HP" },
      { label: "0-100 km/h", value: "7.5s" },
      { label: "Vitesse Max", value: "180 km/h" },
      { label: "Autonomie", value: "450 km" }
    ],
    features: ["Parking Automatique", "Écran Tactile 12\"", "Navigation Intelligente", "Eco Mode"],
    color: "from-green-500 to-green-700"
  },
  {
    id: 3,
    name: "Alliance Sport X",
    category: "Sport",
    image: "/voit3.png",
    description: "L'excellence sportive redéfinie avec des performances extrêmes et un design aérodynamique révolutionnaire.",
    specs: [
      { label: "Puissance", value: "650 HP" },
      { label: "0-100 km/h", value: "2.8s" },
      { label: "Vitesse Max", value: "320 km/h" },
      { label: "Autonomie", value: "550 km" }
    ],
    features: ["Mode Racing", "Suspension Adaptative", "Freins Carbone", "Aérodynamique Active"],
    color: "from-red-500 to-red-700"
  },
  {
    id: 4,
    name: "Alliance Family+",
    category: "Familial",
    image: "/voit1.png",
    description: "Spacieux et sécurisé, le choix parfait pour les familles modernes recherchant confort et praticité.",
    specs: [
      { label: "Puissance", value: "220 HP" },
      { label: "0-100 km/h", value: "8.2s" },
      { label: "Vitesse Max", value: "200 km/h" },
      { label: "Autonomie", value: "700 km" }
    ],
    features: ["7 Places", "Coffre XXL", "Caméras 360°", "Climatisation Tri-zone"],
    color: "from-purple-500 to-purple-700"
  },
  {
    id: 5,
    name: "Alliance Eco",
    category: "Électrique",
    image: "/voit2.png",
    description: "100% électrique, zéro émission. L'avenir de la mobilité durable avec une autonomie exceptionnelle.",
    specs: [
      { label: "Puissance", value: "300 HP" },
      { label: "0-100 km/h", value: "5.4s" },
      { label: "Vitesse Max", value: "210 km/h" },
      { label: "Autonomie", value: "800 km" }
    ],
    features: ["Charge Rapide", "Batterie Longue Durée", "0 Émission", "Conduite Silencieuse"],
    color: "from-teal-500 to-teal-700"
  },
  {
    id: 6,
    name: "Alliance Prestige",
    category: "Luxe",
    image: "/voit3.png",
    description: "Le summum du luxe et du raffinement, avec des matériaux nobles et une attention aux détails exceptionnelle.",
    specs: [
      { label: "Puissance", value: "500 HP" },
      { label: "0-100 km/h", value: "4.5s" },
      { label: "Vitesse Max", value: "260 km/h" },
      { label: "Autonomie", value: "650 km" }
    ],
    features: ["Cuir Nappa", "Bois Précieux", "Massage 16 Points", "Champagne Cooler"],
    color: "from-amber-500 to-amber-700"
  }
];

const Vehicule = () => {
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [filter, setFilter] = useState<string>("Tous");

  const categories = ["Tous", ...Array.from(new Set(vehicles.map(v => v.category)))];
  
  const filteredVehicles = filter === "Tous" 
    ? vehicles 
    : vehicles.filter(v => v.category === filter);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-gray-50 to-white">
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <motion.h1 
          className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6"
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Nos <span className="bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Véhicules</span>
        </motion.h1>
        <motion.p 
          className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Découvrez notre gamme exceptionnelle de véhicules, chacun conçu avec passion pour offrir performance, confort et innovation
        </motion.p>
      </motion.div>

      {/* Filter Buttons */}
      <motion.div 
        className="flex flex-wrap justify-center gap-4 mb-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        {categories.map((category) => (
          <motion.button
            key={category}
            onClick={() => setFilter(category)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-6 py-3 rounded-full font-semibold transition-all ${
              filter === category
                ? 'bg-linear-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-100 shadow'
            }`}
          >
            {category}
          </motion.button>
        ))}
      </motion.div>

      {/* Vehicles Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
      >
        <AnimatePresence mode="popLayout">
          {filteredVehicles.map((vehicle) => (
            <motion.div
              key={vehicle.id}
              variants={itemVariants}
              layout
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={() => setSelectedVehicle(vehicle)}
              className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all cursor-pointer group"
              whileHover={{ y: -10 }}
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={vehicle.image}
                  alt={vehicle.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-linear-to-t ${vehicle.color} opacity-0 group-hover:opacity-30 transition-opacity`} />
                <div className="absolute top-4 right-4">
                  <span className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold text-gray-900">
                    {vehicle.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{vehicle.name}</h3>
                <p className="text-gray-600 mb-4 line-clamp-2">{vehicle.description}</p>
                
                <div className="grid grid-cols-2 gap-3 mb-4">
                  {vehicle.specs.slice(0, 2).map((spec) => (
                    <div key={spec.label} className="bg-gray-50 rounded-lg p-3">
                      <div className="text-xs text-gray-500">{spec.label}</div>
                      <div className="text-lg font-bold text-gray-900">{spec.value}</div>
                    </div>
                  ))}
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-3 rounded-lg font-semibold text-white bg-linear-to-r ${vehicle.color} shadow-lg hover:shadow-xl transition-all`}
                >
                  Découvrir
                </motion.button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Stats Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="bg-linear-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-white mb-16"
      >
        <h2 className="text-4xl font-bold text-center mb-12">Alliance en Chiffres</h2>
        <div className="grid md:grid-cols-4 gap-8">
          {[
            { number: "6", label: "Modèles Disponibles", icon: "🚗" },
            { number: "10K+", label: "Clients Satisfaits", icon: "😊" },
            { number: "98%", label: "Taux de Satisfaction", icon: "⭐" },
            { number: "24/7", label: "Support Client", icon: "💬" }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-5xl mb-3">{stat.icon}</div>
              <div className="text-5xl font-bold mb-2">{stat.number}</div>
              <div className="text-lg text-blue-100">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Modal for Vehicle Details */}
      <AnimatePresence>
        {selectedVehicle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedVehicle(null)}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="relative h-96">
                <Image
                  src={selectedVehicle.image}
                  alt={selectedVehicle.name}
                  fill
                  className="object-cover"
                />
                <div className={`absolute inset-0 bg-linear-to-t ${selectedVehicle.color} opacity-20`} />
                <button
                  onClick={() => setSelectedVehicle(null)}
                  className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-full hover:bg-white transition-all"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="p-8">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-4xl font-bold text-gray-900">{selectedVehicle.name}</h2>
                  <span className={`px-4 py-2 rounded-full text-white bg-linear-to-r ${selectedVehicle.color}`}>
                    {selectedVehicle.category}
                  </span>
                </div>

                <p className="text-lg text-gray-600 mb-8">{selectedVehicle.description}</p>

                <div className="grid md:grid-cols-4 gap-4 mb-8">
                  {selectedVehicle.specs.map((spec) => (
                    <div key={spec.label} className="bg-gray-50 rounded-xl p-4 text-center">
                      <div className="text-sm text-gray-500 mb-1">{spec.label}</div>
                      <div className="text-2xl font-bold text-gray-900">{spec.value}</div>
                    </div>
                  ))}
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-4">Caractéristiques</h3>
                <div className="grid md:grid-cols-2 gap-3 mb-8">
                  {selectedVehicle.features.map((feature, index) => (
                    <motion.div
                      key={feature}
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center gap-3 bg-gray-50 p-4 rounded-lg"
                    >
                      <svg className={`w-6 h-6 bg-linear-to-r ${selectedVehicle.color} bg-clip-text text-transparent`} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-700 font-medium">{feature}</span>
                    </motion.div>
                  ))}
                </div>

                <div className="flex gap-4">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`flex-1 py-4 rounded-xl font-bold text-white bg-linear-to-r ${selectedVehicle.color} shadow-lg`}
                  >
                    Réserver un Essai
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 py-4 rounded-xl font-bold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
                  >
                    Télécharger Brochure
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Vehicule;