import { Github, ExternalLink } from 'lucide-react';

const ProjectsSection = () => {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce application with Spring Boot backend and React frontend. Features include user authentication, product management, shopping cart, and payment integration.',
      tech: ['Java', 'Spring Boot', 'React', 'MySQL', 'Stripe API'],
      github: '#',
      demo: '#'
    },
    {
      title: 'Task Management System',
      description: 'Collaborative task management application with real-time updates, user roles, and project tracking. Built with microservices architecture.',
      tech: ['Java', 'Spring Boot', 'React', 'WebSocket', 'PostgreSQL'],
      github: '#',
      demo: '#'
    },
    {
      title: 'Blog Platform',
      description: 'Modern blogging platform with rich text editor, comment system, and user profiles. Implemented with RESTful APIs and responsive design.',
      tech: ['Java', 'Spring Boot', 'React', 'MongoDB', 'Tailwind CSS'],
      github: '#',
      demo: '#'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gray-900/50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-white mb-16">
          Featured <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Projects</span>
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div 
              key={project.title}
              className="bg-gray-800/50 rounded-2xl border border-gray-700 overflow-hidden hover:border-blue-500/50 transition-all duration-300 transform hover:scale-105 group"
            >
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <span 
                      key={tech}
                      className="px-3 py-1 bg-blue-900/30 text-blue-300 rounded-full text-xs border border-blue-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a 
                    href={project.github}
                    className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                  >
                    <Github size={16} />
                    <span className="text-sm">Code</span>
                  </a>
                  <a 
                    href={project.demo}
                    className="flex items-center gap-2 text-gray-400 hover:text-blue-400 transition-colors"
                  >
                    <ExternalLink size={16} />
                    <span className="text-sm">Demo</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default ProjectsSection;