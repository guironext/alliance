"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Shield, Award, TrendingUp, CheckCircle, MapPin, Phone, Mail, Building, User, Briefcase, FileText } from 'lucide-react';

const Members = () => {
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    entreprise: '',
    poste: '',
    ville: '',
    motivation: ''
  });

  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const benefits = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Protection Juridique",
      description: "Bénéficiez d'une protection juridique complète pour vos activités de transport",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Formation Continue",
      description: "Accès à des formations professionnelles pour améliorer vos compétences",
      color: "from-red-500 to-red-600"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Opportunités d'Affaires",
      description: "Développez votre réseau et accédez à de nouvelles opportunités commerciales",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Réseau Professionnel",
      description: "Rejoignez une communauté d'entrepreneurs partageant les mêmes valeurs",
      color: "from-red-500 to-red-600"
    }
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    console.log('Form data:', formData);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 12
      }
    }
  };

  return (
    <section id="membres" className="py-20 bg-linear-to-br from-gray-50 via-blue-50 to-gray-100 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -top-1/2 -right-1/2 w-full h-full bg-blue-200/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [0, -90, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-red-200/20 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
            className="inline-flex items-center justify-center w-20 h-20 bg-linear-to-br from-blue-600 to-blue-700 rounded-full mb-6 shadow-xl"
          >
            <Users className="w-10 h-10 text-white" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            Devenir <span className="bg-linear-to-r from-blue-600 to-red-600 bg-clip-text text-transparent">Membre</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Rejoignez ALLIANCES TRANSPORTS GIE et profitez d&apos;avantages exclusifs pour développer votre activité
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
        >
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className={`inline-flex items-center justify-center w-16 h-16 bg-linear-to-br ${benefit.color} rounded-xl mb-4 text-white shadow-lg`}
              >
                {benefit.icon}
              </motion.div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{benefit.title}</h3>
              <p className="text-gray-600">{benefit.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Membership Info */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-linear-to-br from-blue-600 to-blue-800 rounded-3xl p-8 md:p-12 mb-16 text-white shadow-2xl relative overflow-hidden"
        >
          <motion.div
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"
          />
          
          <div className="relative z-10">
            <h3 className="text-3xl md:text-4xl font-bold mb-6">Pourquoi Rejoindre ALLIANCES ?</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-lg mb-4 text-blue-100">
                  En tant que membre d&apos;ALLIANCES TRANSPORTS GIE, vous intégrez un groupement d&apos;intérêt économique 
                  dynamique et innovant, dédié à l&apos;excellence dans le secteur du transport.
                </p>
                <ul className="space-y-3">
                  {[
                    'Représentation collective auprès des autorités',
                    'Partage d&apos;expériences et de bonnes pratiques',
                    'Accès à des ressources et équipements mutualisés',
                    'Visibilité accrue sur le marché'
                  ].map((item, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center space-x-3"
                    >
                      <CheckCircle className="w-6 h-6 text-green-300 shrink-0" />
                      <span className="text-blue-50">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
              <div className="space-y-4">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
                >
                  <h4 className="text-2xl font-bold mb-2">Conditions d&apos;Adhésion</h4>
                  <p className="text-blue-100">
                    Être un professionnel du transport ou souhaiter développer une activité dans ce secteur.
                    Partager les valeurs d&apos;excellence et de collaboration d&apos;ALLIANCES.
                  </p>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
                >
                  <h4 className="text-2xl font-bold mb-2">Cotisation Annuelle</h4>
                  <p className="text-blue-100">
                    Tarifs adaptés selon votre profil. Contactez-nous pour plus d&apos;informations.
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Application Form */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 relative overflow-hidden"
        >
          <motion.div
            animate={{
              rotate: [0, 360],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute -top-24 -right-24 w-48 h-48 bg-linear-to-br from-blue-100 to-red-100 rounded-full blur-3xl opacity-50"
          />

          <div className="relative z-10">
            <div className="text-center mb-10">
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                Formulaire d&apos;Adhésion
              </h3>
              <p className="text-lg text-gray-600">
                Remplissez ce formulaire pour commencer votre processus d&apos;adhésion
              </p>
            </div>

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="text-center py-16"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                    className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full mb-6"
                  >
                    <CheckCircle className="w-16 h-16 text-green-600" />
                  </motion.div>
                  <h4 className="text-3xl font-bold text-gray-900 mb-4">
                    Demande Envoyée !
                  </h4>
                  <p className="text-xl text-gray-600 mb-8">
                    Merci pour votre intérêt. Notre équipe vous contactera sous 48h.
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSubmitted(false)}
                    className="px-8 py-3 bg-blue-600 text-white rounded-xl font-semibold shadow-lg hover:bg-blue-700 transition-colors"
                  >
                    Envoyer une autre demande
                  </motion.button>
                </motion.div>
              ) : (
                <motion.form
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Nom */}
                    <motion.div
                      initial={{ x: -50, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 }}
                    >
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Nom <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <motion.input
                          whileFocus={{ scale: 1.02 }}
                          type="text"
                          name="nom"
                          value={formData.nom}
                          onChange={handleChange}
                          onFocus={() => setFocusedField('nom')}
                          onBlur={() => setFocusedField(null)}
                          required
                          className={`w-full pl-12 pr-4 py-4 border-2 rounded-xl focus:outline-none transition-all ${
                            focusedField === 'nom' ? 'border-blue-500 shadow-lg' : 'border-gray-200'
                          }`}
                          placeholder="Votre nom"
                        />
                      </div>
                    </motion.div>

                    {/* Prenom */}
                    <motion.div
                      initial={{ x: 50, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.15 }}
                    >
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Prénom <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <motion.input
                          whileFocus={{ scale: 1.02 }}
                          type="text"
                          name="prenom"
                          value={formData.prenom}
                          onChange={handleChange}
                          onFocus={() => setFocusedField('prenom')}
                          onBlur={() => setFocusedField(null)}
                          required
                          className={`w-full pl-12 pr-4 py-4 border-2 rounded-xl focus:outline-none transition-all ${
                            focusedField === 'prenom' ? 'border-blue-500 shadow-lg' : 'border-gray-200'
                          }`}
                          placeholder="Votre prénom"
                        />
                      </div>
                    </motion.div>

                    {/* Email */}
                    <motion.div
                      initial={{ x: -50, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 }}
                    >
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Email <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <motion.input
                          whileFocus={{ scale: 1.02 }}
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          onFocus={() => setFocusedField('email')}
                          onBlur={() => setFocusedField(null)}
                          required
                          className={`w-full pl-12 pr-4 py-4 border-2 rounded-xl focus:outline-none transition-all ${
                            focusedField === 'email' ? 'border-blue-500 shadow-lg' : 'border-gray-200'
                          }`}
                          placeholder="votre.email@example.com"
                        />
                      </div>
                    </motion.div>

                    {/* Telephone */}
                    <motion.div
                      initial={{ x: 50, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.25 }}
                    >
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Téléphone <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <motion.input
                          whileFocus={{ scale: 1.02 }}
                          type="tel"
                          name="telephone"
                          value={formData.telephone}
                          onChange={handleChange}
                          onFocus={() => setFocusedField('telephone')}
                          onBlur={() => setFocusedField(null)}
                          required
                          className={`w-full pl-12 pr-4 py-4 border-2 rounded-xl focus:outline-none transition-all ${
                            focusedField === 'telephone' ? 'border-blue-500 shadow-lg' : 'border-gray-200'
                          }`}
                          placeholder="+225 XX XX XX XX XX"
                        />
                      </div>
                    </motion.div>

                    {/* Entreprise */}
                    <motion.div
                      initial={{ x: -50, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 }}
                    >
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Entreprise
                      </label>
                      <div className="relative">
                        <Building className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <motion.input
                          whileFocus={{ scale: 1.02 }}
                          type="text"
                          name="entreprise"
                          value={formData.entreprise}
                          onChange={handleChange}
                          onFocus={() => setFocusedField('entreprise')}
                          onBlur={() => setFocusedField(null)}
                          className={`w-full pl-12 pr-4 py-4 border-2 rounded-xl focus:outline-none transition-all ${
                            focusedField === 'entreprise' ? 'border-blue-500 shadow-lg' : 'border-gray-200'
                          }`}
                          placeholder="Nom de votre entreprise"
                        />
                      </div>
                    </motion.div>

                    {/* Poste */}
                    <motion.div
                      initial={{ x: 50, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.35 }}
                    >
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Poste
                      </label>
                      <div className="relative">
                        <Briefcase className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <motion.input
                          whileFocus={{ scale: 1.02 }}
                          type="text"
                          name="poste"
                          value={formData.poste}
                          onChange={handleChange}
                          onFocus={() => setFocusedField('poste')}
                          onBlur={() => setFocusedField(null)}
                          className={`w-full pl-12 pr-4 py-4 border-2 rounded-xl focus:outline-none transition-all ${
                            focusedField === 'poste' ? 'border-blue-500 shadow-lg' : 'border-gray-200'
                          }`}
                          placeholder="Votre fonction"
                        />
                      </div>
                    </motion.div>

                    {/* Ville */}
                    <motion.div
                      initial={{ x: -50, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 }}
                      className="md:col-span-2"
                    >
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Ville <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <motion.input
                          whileFocus={{ scale: 1.02 }}
                          type="text"
                          name="ville"
                          value={formData.ville}
                          onChange={handleChange}
                          onFocus={() => setFocusedField('ville')}
                          onBlur={() => setFocusedField(null)}
                          required
                          className={`w-full pl-12 pr-4 py-4 border-2 rounded-xl focus:outline-none transition-all ${
                            focusedField === 'ville' ? 'border-blue-500 shadow-lg' : 'border-gray-200'
                          }`}
                          placeholder="Votre ville"
                        />
                      </div>
                    </motion.div>
                  </div>

                  {/* Motivation */}
                  <motion.div
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.45 }}
                  >
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Pourquoi souhaitez-vous rejoindre ALLIANCES ? <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <FileText className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                      <motion.textarea
                        whileFocus={{ scale: 1.02 }}
                        name="motivation"
                        value={formData.motivation}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('motivation')}
                        onBlur={() => setFocusedField(null)}
                        required
                        rows={5}
                        className={`w-full pl-12 pr-4 py-4 border-2 rounded-xl focus:outline-none transition-all resize-none ${
                          focusedField === 'motivation' ? 'border-blue-500 shadow-lg' : 'border-gray-200'
                        }`}
                        placeholder="Parlez-nous de vos motivations et de votre projet..."
                      />
                    </div>
                  </motion.div>

                  {/* Submit Button */}
                  <motion.div
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    className="pt-4"
                  >
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(37, 99, 235, 0.3)" }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-linear-to-r from-blue-600 to-blue-700 text-white py-5 rounded-xl font-bold text-lg shadow-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300"
                    >
                      Envoyer ma demande d&apos;adhésion
                    </motion.button>
                  </motion.div>

                  <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 }}
                    className="text-center text-sm text-gray-500 mt-4"
                  >
                    En soumettant ce formulaire, vous acceptez d&apos;être contacté par notre équipe.
                  </motion.p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Members;