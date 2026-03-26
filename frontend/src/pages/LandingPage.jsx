import React from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Phone, MapPin, Clock, MessageCircle } from 'lucide-react';

const LandingPage = () => {
  const services = [
    {
      title: "Hip Hop",
      description: "Learn the latest urban moves and express yourself through the dynamic world of hip hop dance.",
      image: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=400&h=300&fit=crop"
    },
    {
      title: "Beginner Classes",
      description: "Perfect starting point for new dancers. Build confidence and learn fundamental techniques.",
      image: "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=300&fit=crop"
    },
    {
      title: "Intermediate Classes",
      description: "Take your skills to the next level with more complex choreography and advanced techniques.",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop"
    },
    {
      title: "Advanced Classes",
      description: "Master-level training for experienced dancers seeking to perfect their craft and performance skills.",
      image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=300&fit=crop"
    },
    {
      title: "Youth Classes",
      description: "Specially designed programs for children and teenagers to develop rhythm, coordination, and creativity.",
      image: "https://images.unsplash.com/photo-1595433306946-2ba433f1211e?w=400&h=300&fit=crop"
    },
    {
      title: "Lyrical Contemporary Dance",
      description: "Express emotions through fluid movements and storytelling in this beautiful dance form.",
      image: "https://images.unsplash.com/photo-1504384764586-bb4cdc1707b0?w=400&h=300&fit=crop"
    },
    {
      title: "Private Lessons",
      description: "One-on-one personalized instruction tailored to your specific goals and learning pace.",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop"
    },
    {
      title: "Zumba",
      description: "High-energy fitness program combining Latin rhythms with easy-to-follow dance moves.",
      image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=300&fit=crop"
    },
    {
      title: "Choreography",
      description: "Custom choreography services for events, competitions, and special performances.",
      image: "https://images.unsplash.com/photo-1508807526345-15e9b5f4eaff?w=400&h=300&fit=crop"
    }
  ];

  const galleryImages = [
    "https://customer-assets.emergentagent.com/job_154db192-ab16-46e3-a23f-9c8e83def47f/artifacts/zrlrsbe3_1161.jpg",
    "https://customer-assets.emergentagent.com/job_154db192-ab16-46e3-a23f-9c8e83def47f/artifacts/pu0xvq3w_1159.jpg",
    "https://customer-assets.emergentagent.com/job_154db192-ab16-46e3-a23f-9c8e83def47f/artifacts/n9wumw9g_1160.jpg",
    "https://customer-assets.emergentagent.com/job_154db192-ab16-46e3-a23f-9c8e83def47f/artifacts/aypo2793_1158.jpg",
    "https://customer-assets.emergentagent.com/job_154db192-ab16-46e3-a23f-9c8e83def47f/artifacts/mn4kpbku_1162.jpg",
    "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=500&h=500&fit=crop"
  ];

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="landing-page">
      {/* Header */}
      <header className="header">
        <div className="container-custom">
          <nav className="nav">
            <div className="logo">DZ Dance & Fitness Temple</div>
            <ul className="nav-menu">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div className="container-custom">
          <div className="hero-content">
            <h1 className="hero-title">DZ Dance & Fitness Temple</h1>
            <p className="hero-subtitle">Where Passion Meets Movement - Transform Your Body, Express Your Soul</p>
            <Button onClick={scrollToContact} className="hero-btn" size="lg">
              Join Now
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-light">
        <div className="container-custom">
          <h2 className="section-title">About Us</h2>
          <div className="about-content">
            <p>Welcome to DZ Dance & Fitness Temple, where we believe that dance is more than just movement – it's a celebration of life, expression, and fitness. Our academy has been nurturing dancers of all ages and skill levels, providing a supportive environment where creativity flourishes and bodies transform.</p>
            <p>Led by experienced instructors who are passionate about their craft, we offer a comprehensive range of dance styles and fitness programs. Whether you're a complete beginner taking your first steps or an advanced dancer looking to refine your technique, our temple is your sanctuary for growth, expression, and achievement.</p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section-dark">
        <div className="container-custom">
          <h2 className="section-title">Our Services</h2>
          <div className="services-grid">
            {services.map((service, index) => (
              <Card key={index} className="service-card">
                <div className="service-image-wrapper">
                  <img src={service.image} alt={service.title} className="service-image" />
                </div>
                <CardContent className="service-content">
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-description">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="section-light">
        <div className="container-custom">
          <h2 className="section-title">Gallery</h2>
          <div className="gallery-grid">
            {galleryImages.map((image, index) => (
              <div key={index} className="gallery-item">
                <img src={image} alt={`Dance Performance ${index + 1}`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-dark">
        <div className="container-custom">
          <h2 className="section-title">Contact Us</h2>
          <div className="contact-content">
            <Card className="contact-info-card">
              <CardContent className="contact-info">
                <div className="contact-item">
                  <Phone className="contact-icon" />
                  <div>
                    <strong>Phone:</strong>
                    <a href="tel:9306926762" className="contact-link">9306926762</a>
                  </div>
                </div>
                <div className="contact-item">
                  <MessageCircle className="contact-icon" />
                  <div>
                    <strong>WhatsApp:</strong>
                    <a href="https://wa.me/919306926762" target="_blank" rel="noopener noreferrer" className="contact-link">
                      Chat with us
                    </a>
                  </div>
                </div>
                <div className="contact-item">
                  <MapPin className="contact-icon" />
                  <div>
                    <strong>Address:</strong>
                    <span>476-R, Near Bal Vikas School, Model Town, Panipat, Haryana - 132103</span>
                  </div>
                </div>
                <div className="contact-item">
                  <Clock className="contact-icon" />
                  <div>
                    <strong>Hours:</strong>
                    <div>
                      <div>Mon-Sat: 6 AM - 10 PM</div>
                      <div>Sunday: 9 AM - 5 PM</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <div className="map-container">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3453.123456789!2d76.968431!3d29.388621!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjnCsDIzJzE5LjAiTiA3NsKwNTgnMDYuNCJF!5e0!3m2!1sen!2sin!4v1234567890123"
                allowFullScreen
                loading="lazy"
                title="DZ Dance & Fitness Temple Location"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container-custom">
          <div className="footer-content">
            <div className="footer-section">
              <h3>Contact Info</h3>
              <p><a href="tel:9306926762">Phone: 9306926762</a></p>
              <p><a href="https://wa.me/919306926762">WhatsApp: Chat with us</a></p>
            </div>
            <div className="footer-section">
              <h3>Address</h3>
              <p>476-R, Near Bal Vikas School<br />Model Town, Panipat<br />Haryana - 132103</p>
            </div>
            <div className="footer-section">
              <h3>Timing</h3>
              <p>Monday - Saturday: 6 AM - 10 PM</p>
              <p>Sunday: 9 AM - 5 PM</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 DZ Dance & Fitness Temple. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
