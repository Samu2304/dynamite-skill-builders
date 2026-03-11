import { Phone, MapPin, Instagram, Mail, ChevronUp } from 'lucide-react';
import Logo from './Logo';

function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About Us', id: 'about' },
    { name: 'Courses', id: 'courses' },
    { name: 'Why Choose Us', id: 'why-us' },
    { name: 'Contact', id: 'contact' }
  ];

  const courses = [
    'App Development',
    'Web Development',
    'Machine Learning',
    'IoT Projects',
    'Robotics',
    'Creative Design'
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-black text-white relative">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <Logo size="medium" showText={false} />
            <div className="mt-4">
              <h3 className="font-bold text-xl mb-2 text-orange-500">Dynamite Skill Builders</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                Empowering the next generation of engineers with cutting-edge skills and practical knowledge.
              </p>
              <div className="flex flex-col gap-1 text-sm text-orange-400 font-medium">
                <span>Learn with us</span>
                <span>Craft with us</span>
                <span>Achieve with us</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4 text-orange-500">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-gray-400 hover:text-orange-500 transition-colors text-sm"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4 text-orange-500">Popular Courses</h4>
            <ul className="space-y-2">
              {courses.map((course, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection('courses')}
                    className="text-gray-400 hover:text-orange-500 transition-colors text-sm"
                  >
                    {course}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4 text-orange-500">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="text-orange-500 flex-shrink-0 mt-1" size={18} />
                <span className="text-gray-400 text-sm">
                  Tambaram, Chennai - 44
                </span>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="text-orange-500 flex-shrink-0 mt-1" size={18} />
                <a href="tel:+916383266901" className="text-gray-400 hover:text-orange-500 transition-colors text-sm">
                  +91 6383266901
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Instagram className="text-orange-500 flex-shrink-0 mt-1" size={18} />
                <a
                  href="https://instagram.com/dynamite_skill_builders_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-orange-500 transition-colors text-sm"
                >
                  @dynamite_skill_builders_
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {new Date().getFullYear()} Dynamite Skill Builders. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <button
                onClick={() => scrollToSection('about')}
                className="text-gray-400 hover:text-orange-500 transition-colors text-sm"
              >
                Privacy Policy
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-gray-400 hover:text-orange-500 transition-colors text-sm"
              >
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 bg-orange-600 text-white p-3 rounded-full shadow-lg hover:bg-orange-700 transition-all duration-200 hover:scale-110 z-40"
        aria-label="Scroll to top"
      >
        <ChevronUp size={24} />
      </button>
    </footer>
  );
}

export default Footer;
