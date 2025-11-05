'use client';
import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const Project = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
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

  const imageVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.8
      }
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-white to-gray-100">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-7xl mx-auto px-4 py-16"
      >
        {/* Header Section */}
        <motion.div variants={itemVariants} className="text-center mb-16">
          <motion.h1 
            className="text-5xl md:text-6xl font-bold text-gray-900 mb-6"
            whileHover={{ scale: 1.02 }}
          >
            Notre <span className="text-blue-600">Projet</span>
          </motion.h1>
          <motion.p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez l&apos;Alliance&nbsp;: une vision ambitieuse pour transformer l&apos;avenir
            et créer des partenariats durables
          </motion.p>
        </motion.div>

        {/* Main Project Image */}
        <motion.div 
          variants={imageVariants}
          className="relative w-full h-[500px] rounded-2xl overflow-hidden shadow-2xl mb-20"
        >
          <Image
            src="/voit1.png"
            alt="Alliance Project"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent" />
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="absolute bottom-0 left-0 right-0 p-8 text-white"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-2">Alliance Project 2025</h2>
            <p className="text-lg text-gray-200">Innovation • Collaboration • Excellence</p>
          </motion.div>
        </motion.div>

        {/* Vision Section */}
        <motion.div 
          variants={itemVariants}
          className="grid md:grid-cols-2 gap-12 mb-20 items-center"
        >
          <motion.div 
            variants={imageVariants}
            className="relative h-[400px] rounded-xl overflow-hidden shadow-lg"
          >
            <Image
              src="/voit2.png"
              alt="Notre Vision"
              fill
              className="object-cover hover:scale-105 transition-transform duration-500"
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Notre <span className="text-blue-600">Vision</span>
            </h2>
            <p className="text-lg text-gray-700 mb-4 leading-relaxed">
              L&apos;Alliance représente une initiative révolutionnaire visant à créer un réseau 
              mondial de partenaires engagés dans l&apos;excellence et l&apos;innovation.
            </p>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Nous croyons en la force de la collaboration pour transformer les défis 
              en opportunités et construire un avenir durable pour tous.
            </p>
            <motion.ul className="space-y-3">
              {['Innovation Continue', 'Partenariats Stratégiques', 'Impact Global', 'Excellence Opérationnelle'].map((item, index) => (
                <motion.li
                  key={item}
                  initial={{ x: -20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center text-gray-700"
                >
                  <svg className="w-6 h-6 text-blue-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-lg">{item}</span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </motion.div>

        {/* Mission Section (Reversed Layout) */}
        <motion.div 
          variants={itemVariants}
          className="grid md:grid-cols-2 gap-12 mb-20 items-center"
        >
          <motion.div variants={itemVariants} className="order-2 md:order-1">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Notre <span className="text-blue-600">Mission</span>
            </h2>
            <p className="text-lg text-gray-700 mb-4 leading-relaxed">
              Nous nous engageons à fournir des solutions innovantes qui répondent 
              aux besoins changeants de nos partenaires et de la société.
            </p>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Notre mission est de créer de la valeur durable à travers l&apos;innovation, 
              l&apos;excellence et un engagement sans faille envers nos principes.
            </p>
            <motion.div 
              className="grid grid-cols-2 gap-4"
              variants={containerVariants}
            >
              {[
                { number: '50+', label: 'Partenaires' },
                { number: '100%', label: 'Engagement' },
                { number: '24/7', label: 'Support' },
                { number: '∞', label: 'Possibilités' }
              ].map((stat) => (
                <motion.div
                  key={stat.label}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                  className="bg-blue-50 p-6 rounded-lg text-center"
                >
                  <div className="text-3xl font-bold text-blue-600 mb-2">{stat.number}</div>
                  <div className="text-gray-700">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
          <motion.div 
            variants={imageVariants}
            className="relative h-[400px] rounded-xl overflow-hidden shadow-lg order-1 md:order-2"
          >
            <Image
              src="/voit3.png"
              alt="Notre Mission"
              fill
              className="object-cover hover:scale-105 transition-transform duration-500"
            />
          </motion.div>
        </motion.div>

        {/* Values Section */}
        <motion.div 
          variants={itemVariants}
          className="mb-20"
        >
          <motion.h2 
            variants={itemVariants}
            className="text-4xl font-bold text-center text-gray-900 mb-12"
          >
            Nos <span className="text-blue-600">Valeurs</span>
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '🎯',
                title: 'Excellence',
                description: 'Nous visons l\'excellence dans tout ce que nous faisons, sans compromis sur la qualité.'
              },
              {
                icon: '🤝',
                title: 'Collaboration',
                description: 'Le travail d\'équipe et les partenariats solides sont au cœur de notre réussite.'
              },
              {
                icon: '🚀',
                title: 'Innovation',
                description: 'Nous embrassons le changement et cherchons constamment à innover et à nous améliorer.'
              }
            ].map((value) => (
              <motion.div
                key={value.title}
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.03 }}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow"
              >
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          variants={itemVariants}
          className="text-center bg-linear-to-r from-blue-600 to-blue-800 rounded-2xl p-12 text-white"
        >
          <h2 className="text-4xl font-bold mb-6">Rejoignez l&apos;Alliance</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Ensemble, nous pouvons créer un impact significatif et construire un avenir meilleur
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 bg-white text-blue-600 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-shadow"
          >
            Contactez-nous
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Project;