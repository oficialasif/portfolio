"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Facebook, Instagram, Youtube } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "asifmahmud053@gmail.com",
      href: "mailto:asifmahmud053@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "01737183436",
      href: "tel:+8801737183436",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Dhaka, Bangladesh",
      href: "#",
    },
  ];

  const socialLinks = [
    { icon: Facebook, href: "https://www.facebook.com/OficialAsif2", label: "Facebook" },
    { icon: Instagram, href: "https://www.instagram.com/oficialasif/", label: "Instagram" },
    { icon: Youtube, href: "https://www.youtube.com/@oficialasif", label: "YouTube" },
  ];

  return (
    <section
      id="contact"
      className="relative py-20 md:py-32 px-4 sm:px-6 lg:px-8"
    >
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-20"
        >
          <h2 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-white uppercase tracking-wider mb-4">
            Contact
          </h2>
          <p className="text-gray-400 font-body text-lg md:text-xl max-w-2xl mx-auto">
            Let&apos;s discuss your project and bring your vision to life
          </p>
        </motion.div>

        <div className="flex justify-center">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8 w-full max-w-2xl"
          >
            <div className="text-center">
              <h3 className="font-heading text-3xl md:text-4xl text-white uppercase mb-6">
                Get in Touch
              </h3>
              <p className="text-gray-400 font-body text-base md:text-lg mb-8">
                Ready to create something amazing together? Reach out and let&apos;s
                start the conversation.
              </p>
            </div>

            {/* Contact Info Cards */}
            <div className="space-y-4">
              {contactInfo.map((info, index) => {
                const IconComponent = info.icon;
                return (
                  <motion.a
                    key={index}
                    href={info.href}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    whileHover={{ x: 10 }}
                    className="flex items-center gap-4 p-6 rounded-xl bg-dark-lighter/50 backdrop-blur-sm border border-accent-purple/20 hover:border-accent-purple/40 transition-all duration-300 group"
                  >
                    <div className="w-14 h-14 rounded-xl bg-gradient-cosmic flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <IconComponent size={24} className="text-white" />
                    </div>
                    <div>
                      <p className="text-gray-400 font-body text-sm uppercase tracking-wide mb-1 text-left">
                        {info.label}
                      </p>
                      <p className="text-white font-body text-base md:text-lg font-semibold text-left">
                        {info.value}
                      </p>
                    </div>
                  </motion.a>
                );
              })}
            </div>

            {/* Social Links */}
            <div className="pt-8 text-center">
              <p className="text-gray-400 font-body text-sm uppercase tracking-wide mb-4">
                Follow Me
              </p>
              <div className="flex gap-4 justify-center">
                {socialLinks.map((social, index) => {
                  const IconComponent = social.icon;
                  return (
                    <motion.a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, y: -5 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-12 h-12 rounded-xl bg-dark-lighter/50 border border-accent-purple/20 hover:border-accent-purple flex items-center justify-center transition-all duration-300"
                      aria-label={social.label}
                    >
                      <IconComponent size={20} className="text-accent-purple" />
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

