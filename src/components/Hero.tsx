import { Rocket, Target, Award, Users } from 'lucide-react';

function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const highlights = [
    { icon: Target, title: 'Affordable Cost', description: 'Budget-friendly courses for students' },
    { icon: Rocket, title: 'On-Time Delivery', description: 'Complete projects within deadlines' },
    { icon: Award, title: 'Premium Quality', description: 'Industry-standard training & projects' },
    { icon: Users, title: 'Project Mentorship', description: 'Expert guidance throughout your journey' }
  ];

  return (
    <section id="home" className="pt-32 pb-20 px-4 bg-gradient-to-br from-gray-50 to-orange-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Empowering Skills.
            <span className="block text-orange-600">Igniting Careers.</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto">
            Your premier partner in engineering excellence and innovation
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => scrollToSection('courses')}
              className="bg-orange-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-orange-700 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105"
            >
              Explore Courses
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-black text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-800 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105"
            >
              Get Project Mentorship
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-20">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-2 border-transparent hover:border-orange-200"
            >
              <div className="bg-orange-100 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                <item.icon className="text-orange-600" size={28} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
