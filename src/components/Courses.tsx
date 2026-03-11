import { useState } from 'react';
import {
  Smartphone,
  Globe,
  Code,
  Cpu,
  Terminal,
  Bot,
  Cog,
  FileText,
  Presentation,
  Briefcase,
  Palette,
  Image,
  User,
  Sparkles,
  ChevronRight,
  LucideIcon
} from 'lucide-react';

interface Course {
  title: string;
  description: string;
  icon: LucideIcon;
  tools: string[];
  outcome: string;
}

function Courses() {
  const [selectedCategory, setSelectedCategory] = useState('technical');

  const FORM_LINK = 'https://forms.gle/goEwehK8FtgLLWgB7';

  const technicalCourses: Course[] = [
    {
      title: 'App Development',
      description: 'Build native Android and cross-platform mobile applications',
      icon: Smartphone,
      tools: ['React Native', 'Flutter', 'Android Studio', 'Kotlin'],
      outcome: 'Create fully functional mobile apps ready for Play Store'
    },
    {
      title: 'Web Development',
      description: 'Master modern web technologies and frameworks',
      icon: Globe,
      tools: ['React', 'Node.js', 'HTML5', 'CSS3', 'JavaScript'],
      outcome: 'Build responsive, dynamic websites and web applications'
    },
    {
      title: 'Coding & Programming',
      description: 'Learn programming fundamentals and advanced concepts',
      icon: Code,
      tools: ['Python', 'Java', 'C++', 'Data Structures', 'Algorithms'],
      outcome: 'Develop strong coding skills for technical interviews'
    },
    {
      title: 'IoT & Embedded Systems',
      description: 'Create smart devices and IoT solutions',
      icon: Cpu,
      tools: ['Arduino', 'Raspberry Pi', 'ESP32', 'Sensors', 'MQTT'],
      outcome: 'Design and implement IoT-based automation systems'
    },
    {
      title: 'Linux Projects',
      description: 'Master Linux system administration and scripting',
      icon: Terminal,
      tools: ['Ubuntu', 'Bash', 'Shell Scripting', 'System Administration'],
      outcome: 'Become proficient in Linux environments'
    },
    {
      title: 'Robotics Projects',
      description: 'Build and program intelligent robots',
      icon: Bot,
      tools: ['ROS', 'Arduino', 'Sensors', 'Motors', 'AI Integration'],
      outcome: 'Create autonomous robotic systems'
    },
    {
      title: 'Machine Learning',
      description: 'Develop AI models and intelligent systems',
      icon: Sparkles,
      tools: ['Python', 'TensorFlow', 'Scikit-learn', 'Pandas', 'NumPy'],
      outcome: 'Build predictive models and AI applications'
    },
    {
      title: 'CAD & SolidWorks',
      description: 'Master 3D modeling and mechanical design',
      icon: Cog,
      tools: ['SolidWorks', 'AutoCAD', '3D Modeling', 'Technical Drawing'],
      outcome: 'Create professional engineering designs'
    }
  ];

  const projectManagement: Course[] = [
    {
      title: 'Project Report Writing',
      description: 'Create comprehensive technical project documentation',
      icon: FileText,
      tools: ['LaTeX', 'MS Word', 'Technical Writing', 'Documentation'],
      outcome: 'Professional project reports meeting academic standards'
    },
    {
      title: 'IEEE Paper Writing',
      description: 'Write research papers for IEEE publications',
      icon: FileText,
      tools: ['IEEE Format', 'Research Methodology', 'Citations'],
      outcome: 'Publication-ready research papers'
    },
    {
      title: 'PPT Preparation',
      description: 'Design impactful presentations for projects',
      icon: Presentation,
      tools: ['PowerPoint', 'Canva', 'Design Principles'],
      outcome: 'Engaging and professional presentations'
    },
    {
      title: 'Business Model Canvas',
      description: 'Develop business strategies for startups',
      icon: Briefcase,
      tools: ['Business Strategy', 'Market Analysis', 'Planning'],
      outcome: 'Complete business model for your project'
    }
  ];

  const nonTechnical: Course[] = [
    {
      title: 'Logo Designing',
      description: 'Create memorable brand identities',
      icon: Palette,
      tools: ['Adobe Illustrator', 'Figma', 'Design Theory'],
      outcome: 'Professional logos for brands and businesses'
    },
    {
      title: 'Poster Making',
      description: 'Design eye-catching promotional materials',
      icon: Image,
      tools: ['Photoshop', 'Canva', 'Typography', 'Color Theory'],
      outcome: 'Stunning posters for events and campaigns'
    },
    {
      title: 'Portfolio Designing',
      description: 'Build impressive professional portfolios',
      icon: User,
      tools: ['Figma', 'Adobe XD', 'Web Design', 'UI/UX'],
      outcome: 'Portfolio website showcasing your work'
    },
    {
      title: 'Anime Designing',
      description: 'Learn digital art and character design',
      icon: Sparkles,
      tools: ['Procreate', 'Clip Studio Paint', 'Digital Art'],
      outcome: 'Create original anime-style illustrations'
    },
    {
      title: 'Sunlight Art',
      description: 'Master light-based artistic techniques',
      icon: Sparkles,
      tools: ['Photography', 'Light Design', 'Artistic Composition'],
      outcome: 'Beautiful light-based artwork'
    }
  ];

  const categories = [
    { id: 'technical', name: 'Technical Courses', courses: technicalCourses },
    { id: 'management', name: 'Project Management', courses: projectManagement },
    { id: 'nontechnical', name: 'Creative Design', courses: nonTechnical }
  ];

  const currentCategory = categories.find(cat => cat.id === selectedCategory);

  const handleEnquire = () => {
    window.open(FORM_LINK, '_blank');
  };

  return (
    <section id="courses" className="py-20 px-4 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Courses & <span className="text-orange-600">Services</span>
          </h2>
          <div className="w-24 h-1 bg-orange-600 mx-auto mb-8"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive training programs and services to accelerate your career growth
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-200 ${
                selectedCategory === category.id
                  ? 'bg-orange-600 text-white shadow-lg scale-105'
                  : 'bg-white text-gray-700 hover:bg-orange-50 border-2 border-gray-200'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {currentCategory?.courses.map((course, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group hover:-translate-y-2 border-2 border-transparent hover:border-orange-200"
            >
              <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-6 relative overflow-hidden">
                <course.icon className="text-white mb-4 relative z-10" size={40} />
                <h3 className="text-xl font-bold text-white mb-2 relative z-10">
                  {course.title}
                </h3>
              </div>

              <div className="p-6">
                <p className="text-gray-600 mb-4">{course.description}</p>

                <div className="mb-4">
                  <h4 className="font-semibold text-gray-900 mb-2 text-sm">
                    Tools & Technologies:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {course.tools.map((tool, i) => (
                      <span
                        key={i}
                        className="bg-orange-50 text-orange-700 px-3 py-1 rounded-full text-xs font-medium"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-4 bg-gray-50 p-3 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-1 text-sm">Outcome:</h4>
                  <p className="text-gray-600 text-sm">{course.outcome}</p>
                </div>

                <button
                  onClick={handleEnquire}
                  className="w-full bg-black text-white py-3 rounded-full font-semibold hover:bg-gray-800 transition-all duration-200 flex items-center justify-center gap-2 group"
                >
                  Enquire Now
                  <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Courses;