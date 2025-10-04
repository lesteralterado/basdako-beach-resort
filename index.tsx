import React, { useState, useEffect } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import { ChevronLeft, ChevronRight, Menu, X, ArrowUp, Wifi, Car, Utensils, Waves, MapPin, Phone } from 'lucide-react';

// Animated Wave Component
const WaveSection = () => {
  return (
    <div className="absolute bottom-0 left-0 w-full overflow-hidden">
      <motion.svg
        className="relative block w-full h-24"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.5, delay: 0.5 }}
      >
        <motion.path
          d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
          fill="#ffffff"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay: 1 }}
        />
      </motion.svg>
    </div>
  );
};

// Hero Section Component
const HeroSection = () => {
  return (
    <section className="relative h-screen flex items-center justify-center bg-gradient-to-br from-teal-400 via-blue-500 to-purple-600 overflow-hidden">
      {/* Background Video/Image Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTkyMCIgaGVpZ2h0PSIxMDgwIiB2aWV3Qm94PSIwIDAgMTkyMCAxMDgwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYmciIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIxIj48c3RvcCBzdG9wLWNvbG9yPSIjMDBiY2Q0IiBzdG9wLW9wYWNpdHk9IjAuOCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzA2Yjc5YSIgc3RvcC1vcGFjaXR5PSIwLjYiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iMTkyMCIgaGVpZ2h0PSIxMDgwIiBmaWxsPSJ1cmwoI2JnKSIvPjx3YXZlcyBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiPjxwYXRoIGQ9Ik0wLDY0TDQ4LDk2Qzk2LDEyOCwxOTIsMTkyLDI4OCwxOTJDMzg0LDE5Miw0ODAsMTI4LDU3Niw5NkM2NzIsNjQsNzY4LDY0LDg2NCw4NkM5NjAsMTA3LDEwNTYsMTQ5LDExNTIsMTYwQzEyNDgsMTcxLDEzNDQsMTQ5LDE0NDAsMTE3QzE1MzYsODUsMTYzMiw0MywxNzI4LDU5QzE4MjQsNzUsMTkyMCwxNDksMTk2NiwxODZMMjAxMiwxOTJWMjU2SDBaIi8+PC93YXZlcz48L3N2Zz4=')`
        }}
      />

      <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8">
        <motion.h1
          className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          Paradise Awaits
        </motion.h1>
        
        <motion.p
          className="text-lg sm:text-xl lg:text-2xl mb-8 max-w-3xl mx-auto text-gray-100"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          Discover your perfect escape at our luxury beach resort where crystal-clear waters meet endless relaxation
        </motion.p>
        
        <motion.button
          className="bg-coral-500 hover:bg-coral-600 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg transform transition-all duration-300 hover:scale-105"
          style={{ backgroundColor: '#ff6b6b' }}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Book Your Stay
        </motion.button>
      </div>
      
      <WaveSection />
    </section>
  );
};

// Special Offers Section
const SpecialOffers = () => {
  const offers = [
    {
      id: 1,
      title: "Romantic Getaway",
      description: "Perfect for couples seeking a peaceful retreat",
      price: "$299/night",
      features: ["Ocean view room", "Couples spa treatment", "Private dinner"]
    },
    {
      id: 2,
      title: "Family Fun Package",
      description: "Adventure and relaxation for the whole family",
      price: "$199/night",
      features: ["Family suite", "Kids club access", "Water sports"]
    },
    {
      id: 3,
      title: "Adventure Week",
      description: "Seven days of thrilling beach activities",
      price: "$149/night",
      features: ["Surfing lessons", "Snorkeling tours", "Beach volleyball"]
    }
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Special Offers</h2>
          <p className="text-xl text-gray-600">Exclusive packages designed for your perfect vacation</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {offers.map((offer, index) => (
            <motion.div
              key={offer.id}
              className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-100"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.03,
                boxShadow: "0 20px 40px rgba(0,0,0,0.1)"
              }}
            >
              <div className="h-48 bg-gradient-to-br from-teal-400 to-blue-500"></div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-gray-900">{offer.title}</h3>
                <p className="text-gray-600 mb-4">{offer.description}</p>
                <div className="text-2xl font-bold text-teal-600 mb-4">{offer.price}</div>
                <ul className="space-y-2 mb-6">
                  {offer.features.map((feature, i) => (
                    <li key={i} className="flex items-center text-sm text-gray-600">
                      <div className="w-2 h-2 bg-coral-500 rounded-full mr-3" style={{ backgroundColor: '#ff6b6b' }}></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className="w-full bg-teal-600 hover:bg-teal-700 text-white py-3 rounded-lg transition-colors duration-200">
                  Learn More
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Testimonial Slider
const TestimonialSlider = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      location: "New York, NY",
      text: "The most relaxing vacation we've ever had. The staff was incredible and the views were breathtaking.",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b789?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 2,
      name: "Mike Chen",
      location: "Los Angeles, CA",
      text: "Perfect for our family getaway. The kids loved the beach activities and we enjoyed the spa treatments.",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      location: "Miami, FL",
      text: "An unforgettable experience! The sunset dinners and water sports made our honeymoon magical.",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">What Our Guests Say</h2>
          <p className="text-xl text-gray-600">Real experiences from our valued guests</p>
        </motion.div>

        <div className="relative">
          <motion.div
            key={currentSlide}
            className="text-center"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-6">
              <img
                src={testimonials[currentSlide].avatar}
                alt={testimonials[currentSlide].name}
                className="w-20 h-20 rounded-full mx-auto mb-4 shadow-lg"
                onError={(e) => {
                  e.target.src = `data:image/svg+xml;base64,${btoa(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 150"><rect width="150" height="150" fill="#e5e7eb"/><text x="75" y="75" text-anchor="middle" dy=".3em" fill="#9ca3af" font-family="Arial" font-size="60">${testimonials[currentSlide].name[0]}</text></svg>`)}`;
                }}
              />
              <h3 className="text-xl font-bold text-gray-900">{testimonials[currentSlide].name}</h3>
              <p className="text-gray-600">{testimonials[currentSlide].location}</p>
            </div>
            <blockquote className="text-lg text-gray-700 italic max-w-2xl mx-auto mb-8">
              "{testimonials[currentSlide].text}"
            </blockquote>
          </motion.div>

          <div className="flex justify-center items-center space-x-4">
            <button
              onClick={prevSlide}
              className="p-2 rounded-full bg-white shadow-md hover:shadow-lg transition-shadow duration-200"
            >
              <ChevronLeft className="w-6 h-6 text-gray-600" />
            </button>
            
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                    index === currentSlide ? 'bg-teal-600' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="p-2 rounded-full bg-white shadow-md hover:shadow-lg transition-shadow duration-200"
            >
              <ChevronRight className="w-6 h-6 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

// Image Gallery
const ImageGallery = () => {
  const images = [
    { id: 1, src: `data:image/svg+xml;base64,${btoa('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#0d9488"/><text x="200" y="150" text-anchor="middle" fill="white" font-family="Arial" font-size="16">Beach View</text></svg>')}`, alt: "Beach View" },
    { id: 2, src: `data:image/svg+xml;base64,${btoa('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#0891b2"/><text x="200" y="200" text-anchor="middle" fill="white" font-family="Arial" font-size="16">Pool Area</text></svg>')}`, alt: "Pool Area" },
    { id: 3, src: `data:image/svg+xml;base64,${btoa('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250"><rect width="400" height="250" fill="#06b6d4"/><text x="200" y="125" text-anchor="middle" fill="white" font-family="Arial" font-size="16">Restaurant</text></svg>')}`, alt: "Restaurant" },
    { id: 4, src: `data:image/svg+xml;base64,${btoa('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 350"><rect width="400" height="350" fill="#0e7490"/><text x="200" y="175" text-anchor="middle" fill="white" font-family="Arial" font-size="16">Spa</text></svg>')}`, alt: "Spa" },
    { id: 5, src: `data:image/svg+xml;base64,${btoa('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#155e75"/><text x="200" y="150" text-anchor="middle" fill="white" font-family="Arial" font-size="16">Sunset View</text></svg>')}`, alt: "Sunset View" },
    { id: 6, src: `data:image/svg+xml;base64,${btoa('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 320"><rect width="400" height="320" fill="#164e63"/><text x="200" y="160" text-anchor="middle" fill="white" font-family="Arial" font-size="16">Activities</text></svg>')}`, alt: "Activities" }
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Gallery</h2>
          <p className="text-xl text-gray-600">Experience the beauty of our resort</p>
        </motion.div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
          {images.map((image, index) => (
            <motion.div
              key={image.id}
              className="break-inside-avoid"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.02,
                boxShadow: "0 10px 30px rgba(0,0,0,0.15)"
              }}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full rounded-lg shadow-md transition-transform duration-300"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Service Features
const ServiceFeatures = () => {
  const services = [
    { icon: <Wifi className="w-8 h-8" />, title: "Free WiFi", description: "Stay connected with high-speed internet" },
    { icon: <Car className="w-8 h-8" />, title: "Valet Parking", description: "Complimentary valet service for all guests" },
    { icon: <Utensils className="w-8 h-8" />, title: "Fine Dining", description: "World-class cuisine and beach-side dining" },
    { icon: <Waves className="w-8 h-8" />, title: "Water Sports", description: "Snorkeling, surfing, and boat excursions" }
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Resort Amenities</h2>
          <p className="text-xl text-gray-600">Everything you need for the perfect stay</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-600 text-white rounded-full mb-4">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Mobile Navigation
const MobileNav = ({ isOpen, onClose }) => {
  return (
    <motion.div
      className={`fixed inset-0 bg-white z-50 lg:hidden ${isOpen ? 'block' : 'hidden'}`}
      initial={{ x: '100%' }}
      animate={{ x: isOpen ? 0 : '100%' }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex justify-between items-center p-6 border-b">
        <h2 className="text-xl font-bold text-gray-900">Menu</h2>
        <button onClick={onClose} className="p-2">
          <X className="w-6 h-6" />
        </button>
      </div>
      <nav className="p-6">
        <ul className="space-y-6">
          <li><a href="#" className="text-lg text-gray-700 hover:text-teal-600">Home</a></li>
          <li><a href="#" className="text-lg text-gray-700 hover:text-teal-600">Offers</a></li>
          <li><a href="#" className="text-lg text-gray-700 hover:text-teal-600">Gallery</a></li>
          <li><a href="#" className="text-lg text-gray-700 hover:text-teal-600">Amenities</a></li>
          <li><a href="#" className="text-lg text-gray-700 hover:text-teal-600">Contact</a></li>
        </ul>
      </nav>
    </motion.div>
  );
};

// Header Component
const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 bg-white/90 backdrop-blur-sm shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="text-2xl font-bold text-teal-600">Ocean Resort</div>
            
            <nav className="hidden lg:block">
              <ul className="flex space-x-8">
                <li><a href="#" className="text-gray-700 hover:text-teal-600 transition-colors">Home</a></li>
                <li><a href="#" className="text-gray-700 hover:text-teal-600 transition-colors">Offers</a></li>
                <li><a href="#" className="text-gray-700 hover:text-teal-600 transition-colors">Gallery</a></li>
                <li><a href="#" className="text-gray-700 hover:text-teal-600 transition-colors">Amenities</a></li>
                <li><a href="#" className="text-gray-700 hover:text-teal-600 transition-colors">Contact</a></li>
              </ul>
            </nav>

            <button
              className="lg:hidden p-2"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      <MobileNav isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </>
  );
};

// Back to Top Button
const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.pageYOffset > 300);
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <motion.button
      className={`fixed bottom-8 right-8 p-3 bg-teal-600 text-white rounded-full shadow-lg z-30 ${
        isVisible ? 'block' : 'hidden'
      }`}
      onClick={scrollToTop}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      initial={{ opacity: 0 }}
      animate={{ opacity: isVisible ? 1 : 0 }}
      transition={{ duration: 0.3 }}
    >
      <ArrowUp className="w-6 h-6" />
    </motion.button>
  );
};

// Footer Component
const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4 text-teal-400">Ocean Resort</h3>
            <p className="text-gray-300">Your perfect beach getaway destination with luxury accommodations and world-class amenities.</p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-2 text-gray-300">
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-2" />
                <span>123 Beach Paradise, Tropical Island</span>
              </div>
              <div className="flex items-center">
                <Phone className="w-4 h-4 mr-2" />
                <span>+1 (555) 123-4567</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-teal-400 transition-colors">Reservations</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">Special Offers</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">Activities</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">Spa Services</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 Ocean Resort. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

// Main App Component
const BeachResortLanding = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <SpecialOffers />
      <TestimonialSlider />
      <ImageGallery />
      <ServiceFeatures />
      <Footer />
      <BackToTop />
    </div>
  );
};

export default BeachResortLanding;