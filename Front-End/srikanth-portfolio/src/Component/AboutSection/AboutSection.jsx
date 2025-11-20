import { Code, Database, Palette, Rocket, BookOpen, Trophy, Heart, Laptop } from 'lucide-react';

const AboutSection = () => {
  const skills = [
    { name: 'Frontend Development', icon: Code, color: 'blue' },
    { name: 'Backend Development', icon: Database, color: 'cyan' },
    { name: 'UI/UX Design', icon: Palette, color: 'purple' },
    { name: 'Problem Solving', icon: Rocket, color: 'blue' },
  ];

  const interests = [
    { name: 'Continuous Learning', icon: BookOpen },
    { name: 'Competitive Coding', icon: Trophy },
    { name: 'Open Source', icon: Heart },
    { name: 'Tech Innovation', icon: Laptop },
  ];

  return (
    <section id="about" className="min-h-screen py-20 bg-gray-900">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Me</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Passionate student developer crafting digital experiences
          </p>
        </div>

        {/* Profile Section */}
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          {/* Profile Image & Quick Info */}
          <div className="flex flex-col items-center md:items-start">
            <div className="relative mb-6">
              <div className="w-64 h-64 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 p-1">
                <div className="w-full h-full rounded-2xl bg-gray-800 flex items-center justify-center overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-blue-900/20 to-cyan-900/20 flex items-center justify-center">
                    {/* <Laptop className="text-blue-400" size={80} /> */}
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-3 rounded-lg shadow-lg">
                <p className="font-semibold">Java Full Stack Developer</p>
              </div>
            </div>
          </div>

          {/* About Text */}
          <div className="flex flex-col justify-center">
            <h3 className="text-3xl font-bold text-white mb-6">
              Hello! I'm a <span className="text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text">Creative Developer</span>
            </h3>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                I'm a passionate student with a keen interest in full-stack development and creating 
                innovative digital solutions. Currently pursuing my degree while building real-world 
                projects that solve actual problems.
              </p>
              <p>
                My journey in tech started with curiosity and has grown into a passion for creating 
                elegant, user-friendly applications. I believe in writing clean code, continuous 
                learning, and the power of technology to make a positive impact.
              </p>
              <p>
                When I'm not coding, you'll find me exploring new technologies, contributing to 
                open-source projects, or participating in hackathons and coding competitions.
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 mt-8">
              <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-4 text-center">
                <p className="text-3xl font-bold text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text">15+</p>
                <p className="text-gray-400 text-sm mt-1">Projects</p>
              </div>
              <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-4 text-center">
                <p className="text-3xl font-bold text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text">3+</p>
                <p className="text-gray-400 text-sm mt-1">Years Learning</p>
              </div>
              <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-4 text-center">
                <p className="text-3xl font-bold text-transparent bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text">50+</p>
                <p className="text-gray-400 text-sm mt-1">Commits/Month</p>
              </div>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-white mb-8 text-center">
            Skills & <span className="text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text">Expertise</span>
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              const colorClasses = {
                blue: 'from-blue-500 to-blue-600 border-blue-700 bg-blue-900/30',
                cyan: 'from-cyan-500 to-cyan-600 border-cyan-700 bg-cyan-900/30',
                purple: 'from-purple-500 to-purple-600 border-purple-700 bg-purple-900/30',
              };
              
              return (
                <div
                  key={index}
                  className={`group bg-gray-800/50 border ${colorClasses[skill.color].split(' ')[1]} rounded-xl p-6 hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 hover:shadow-xl cursor-pointer`}
                >
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${colorClasses[skill.color].split(' ')[0]} ${colorClasses[skill.color].split(' ')[1].replace('border-', 'to-')} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="text-white" size={24} />
                  </div>
                  <h4 className="text-white font-semibold text-lg">{skill.name}</h4>
                  <p className="text-gray-400 text-sm mt-2">Experienced & passionate</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Education & Interests */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Education */}
          <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <BookOpen className="text-blue-400" size={28} />
              Education
            </h3>
            <div className="space-y-6">
              <div className="relative pl-6 border-l-2 border-blue-500">
                <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-blue-500"></div>
                <h4 className="text-white font-semibold text-lg">Bachelor's in Computer Science</h4>
                <p className="text-gray-400 text-sm mt-1">University Name</p>
                <p className="text-gray-500 text-sm mt-1">2021 - Present</p>
                <p className="text-gray-300 text-sm mt-2">
                  Focused on software engineering, algorithms, and modern web technologies.
                </p>
              </div>
              
              <div className="relative pl-6 border-l-2 border-cyan-500">
                <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-cyan-500"></div>
                <h4 className="text-white font-semibold text-lg">Self-Learning & Certifications</h4>
                <p className="text-gray-400 text-sm mt-1">Online Platforms</p>
                <p className="text-gray-500 text-sm mt-1">Ongoing</p>
                <p className="text-gray-300 text-sm mt-2">
                  Constantly upskilling through online courses, tutorials, and hands-on projects.
                </p>
              </div>
            </div>
          </div>

          {/* Interests */}
          <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <Heart className="text-cyan-400" size={28} />
              Interests
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {interests.map((interest, index) => {
                const Icon = interest.icon;
                return (
                  <div
                    key={index}
                    className="bg-gray-700/50 border border-gray-600 rounded-lg p-4 hover:border-cyan-500 transition-all duration-300 group cursor-pointer"
                  >
                    <Icon className="text-cyan-400 mb-3 group-hover:scale-110 transition-transform duration-300" size={24} />
                    <p className="text-white text-sm font-medium">{interest.name}</p>
                  </div>
                );
              })}
            </div>
            <div className="mt-6 pt-6 border-t border-gray-700">
              <p className="text-gray-300 text-sm leading-relaxed">
                Beyond coding, I enjoy staying updated with the latest tech trends, mentoring peers, 
                and building a strong developer community.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
