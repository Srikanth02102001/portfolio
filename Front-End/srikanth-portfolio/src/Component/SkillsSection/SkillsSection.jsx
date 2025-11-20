import { Server, Code, Database } from 'lucide-react';


const SkillsSection = () => {
  const skillCategories = [
    {
      title: 'Backend',
      icon: <Server className="text-green-400" size={32} />,
      skills: ['Java', 'Spring Boot', 'Spring Security', 'Hibernate', 'JPA', 'REST APIs', 'Microservices']
    },
    {
      title: 'Frontend',
      icon: <Code className="text-blue-400" size={32} />,
      skills: ['React.js', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap']
    },
    {
      title: 'Database',
      icon: <Database className="text-orange-400" size={32} />,
      skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'H2 Database']
    }
  ];

  return (
    <section id="skills" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-white mb-16">
          Technical <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Skills</span>
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div 
              key={category.title}
              className="bg-gray-800/50 p-8 rounded-2xl border border-gray-700 hover:border-blue-500/50 transition-all duration-300 transform hover:scale-105 hover:bg-gray-800/70"
            >
              <div className="flex items-center gap-4 mb-6">
                {category.icon}
                <h3 className="text-2xl font-semibold text-white">{category.title}</h3>
              </div>
              <div className="space-y-3">
                {category.skills.map((skill) => (
                  <div key={skill} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
                    <span className="text-gray-300">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default SkillsSection;