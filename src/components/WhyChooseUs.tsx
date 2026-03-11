import { Lightbulb, GraduationCap, Briefcase } from 'lucide-react';

function WhyChooseUs() {
  const reasons = [
    {
      number: '01',
      icon: Lightbulb,
      title: 'Innovative Solutions',
      description: 'We provide cutting-edge approaches for both hardware and software projects, ensuring you stay ahead with the latest technologies and methodologies.',
      features: [
        'Latest technology stack',
        'Industry-standard practices',
        'Real-world applications',
        'Creative problem-solving'
      ]
    },
    {
      number: '02',
      icon: GraduationCap,
      title: 'Premium Skill Development Courses',
      description: 'Our affordable programs are meticulously designed to enhance your technical expertise and bridge the gap between academic knowledge and industry demands.',
      features: [
        'Hands-on training',
        'Expert instructors',
        'Flexible learning pace',
        'Certification upon completion'
      ]
    },
    {
      number: '03',
      icon: Briefcase,
      title: 'Exclusive Placement Guidance',
      description: 'Get comprehensive career support from industry professionals, including interview preparation, resume building, and personalized career mentoring.',
      features: [
        'Mock interviews',
        'Resume optimization',
        'Career counseling',
        'Industry connections'
      ]
    }
  ];

  return (
    <section id="why-us" className="py-20 px-4 bg-gradient-to-br from-black to-gray-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-orange-600 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-600 rounded-full filter blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Why Choose <span className="text-orange-500">Dynamite Skill Builders</span>
          </h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto mb-8"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Three compelling reasons to partner with us for your success
          </p>
        </div>

        <div className="space-y-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border-2 border-white/10 hover:border-orange-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/20"
            >
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="flex-shrink-0">
                  <div className="text-6xl md:text-8xl font-bold text-orange-500/20">
                    {reason.number}
                  </div>
                </div>

                <div className="flex-grow">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="bg-orange-500 p-3 rounded-xl">
                      <reason.icon size={32} className="text-white" />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold">{reason.title}</h3>
                  </div>

                  <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                    {reason.description}
                  </p>

                  <div className="grid sm:grid-cols-2 gap-3">
                    {reason.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                        <span className="text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-8 rounded-2xl">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">Ready to Transform Your Career?</h3>
            <p className="text-lg mb-6 text-orange-50">Join hundreds of successful students who chose excellence</p>
            <button
              onClick={() => {
                const element = document.getElementById('contact');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-white text-orange-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105"
            >
              Get Started Today
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
