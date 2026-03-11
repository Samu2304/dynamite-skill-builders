import { MapPin, Users, Lightbulb, TrendingUp } from 'lucide-react';

function About() {
  return (
    <section id="about" className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About <span className="text-orange-600">Dynamite Skill Builders</span>
          </h2>
          <div className="w-24 h-1 bg-orange-600 mx-auto mb-8"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Building Tomorrow's Engineers Today
            </h3>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              We provide industry-oriented technical projects, skill development programs, and career mentorship designed specifically for engineering students and aspiring professionals.
            </p>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              Our mission is to bridge the gap between academic learning and industry requirements, empowering students with practical skills and real-world project experience.
            </p>
            <div className="flex items-start gap-3 bg-orange-50 p-4 rounded-xl border-l-4 border-orange-600">
              <MapPin className="text-orange-600 flex-shrink-0 mt-1" size={24} />
              <div>
                <p className="font-semibold text-gray-900">Our Location</p>
                <p className="text-gray-600">Tambaram, Chennai - 44</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-2xl border-2 border-orange-200">
              <div className="bg-white w-12 h-12 rounded-full flex items-center justify-center mb-4">
                <Users className="text-orange-600" size={24} />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Student-Focused</h4>
              <p className="text-gray-600 text-sm">Programs designed with students' needs in mind</p>
            </div>
            <div className="bg-gradient-to-br from-gray-100 to-gray-200 p-6 rounded-2xl border-2 border-gray-300 mt-8">
              <div className="bg-white w-12 h-12 rounded-full flex items-center justify-center mb-4">
                <Lightbulb className="text-black" size={24} />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Industry-Ready</h4>
              <p className="text-gray-600 text-sm">Skills that match real-world requirements</p>
            </div>
            <div className="bg-gradient-to-br from-gray-100 to-gray-200 p-6 rounded-2xl border-2 border-gray-300">
              <div className="bg-white w-12 h-12 rounded-full flex items-center justify-center mb-4">
                <TrendingUp className="text-black" size={24} />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Career Growth</h4>
              <p className="text-gray-600 text-sm">Comprehensive placement guidance</p>
            </div>
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-2xl border-2 border-orange-200 mt-8">
              <div className="bg-white w-12 h-12 rounded-full flex items-center justify-center mb-4">
                <MapPin className="text-orange-600" size={24} />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Local Presence</h4>
              <p className="text-gray-600 text-sm">Based in Chennai, serving nationwide</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
