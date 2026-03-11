import { useState } from 'react';
import { Phone, MapPin, Instagram, MessageCircle, Send } from 'lucide-react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const courseLabels: Record<string, string> = {
    'app-development': 'App Development',
    'web-development': 'Web Development',
    'coding': 'Coding & Programming',
    'iot': 'IoT & Embedded Systems',
    'linux': 'Linux Projects',
    'robotics': 'Robotics',
    'ml': 'Machine Learning',
    'cad': 'CAD & SolidWorks',
    'creative': 'Creative Design',
    'other': 'Other',
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const courseName = courseLabels[formData.course] || formData.course;

    const whatsappMessage =
      `New Course Enquiry - Dynamite Skill Builders\n\n` +
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Phone: ${formData.phone}\n` +
      `Course Interest: ${courseName}\n` +
      `Message: ${formData.message || 'No additional message'}`;

    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappURL = `https://wa.me/916383266901?text=${encodedMessage}`;

    setTimeout(() => {
      window.location.href = whatsappURL;
      setFormData({ name: '', email: '', phone: '', course: '', message: '' });
      setIsSubmitting(false);
    }, 800);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleWhatsApp = () => {
    window.location.href = 'https://wa.me/916383266901';
  };

  return (
    <section id="contact" className="py-20 px-4 bg-gradient-to-br from-orange-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Get In <span className="text-orange-600">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-orange-600 mx-auto mb-8"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ready to start your learning journey? Contact us today!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">

          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Contact Information
            </h3>

            <div className="space-y-6 mb-8">

              {/* Phone */}
              <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="bg-orange-100 p-3 rounded-lg">
                  <Phone className="text-orange-600" size={24} />
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Phone</h4>

                  <a
                    href="tel:+916383266901"
                    className="text-gray-600 hover:text-orange-600"
                  >
                    +91 6383266901
                  </a>

                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="bg-orange-100 p-3 rounded-lg">
                  <MapPin className="text-orange-600" size={24} />
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Location</h4>
                  <p className="text-gray-600">Tambaram, Chennai - 44</p>
                </div>
              </div>

              {/* Instagram */}
              <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="bg-orange-100 p-3 rounded-lg">
                  <Instagram className="text-orange-600" size={24} />
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Instagram</h4>

                  <a
                    href="https://instagram.com/dynamite_skill_builders_"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 hover:text-orange-600"
                  >
                    @dynamite_skill_builders_
                  </a>

                </div>
              </div>

            </div>

            <button
              onClick={handleWhatsApp}
              className="w-full bg-green-500 text-white py-4 rounded-xl font-semibold hover:bg-green-600 transition-all duration-200 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl"
            >
              <MessageCircle size={24} />
              Chat on WhatsApp
            </button>

          </div>

          {/* FORM */}
          <div className="bg-white p-8 rounded-2xl shadow-xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Send us a Message
            </h3>

            <p className="text-sm text-green-600 font-medium mb-6 flex items-center gap-1">
              <MessageCircle size={15} />
              Your enquiry will be sent directly via WhatsApp
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">

              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg"
              />

              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="your.email@example.com"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg"
              />

              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 XXXXX XXXXX"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg"
              />

              <select
                name="course"
                required
                value={formData.course}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg"
              >
                <option value="">Select a course</option>
                <option value="app-development">App Development</option>
                <option value="web-development">Web Development</option>
                <option value="coding">Coding & Programming</option>
                <option value="iot">IoT & Embedded Systems</option>
                <option value="linux">Linux Projects</option>
                <option value="robotics">Robotics</option>
                <option value="ml">Machine Learning</option>
                <option value="cad">CAD & SolidWorks</option>
                <option value="creative">Creative Design</option>
                <option value="other">Other</option>
              </select>

              <textarea
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your requirements..."
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg"
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-green-500 text-white py-4 rounded-lg flex items-center justify-center gap-2"
              >
                {isSubmitting ? 'Opening WhatsApp...' : 'Send via WhatsApp'}
                <Send size={20} />
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;