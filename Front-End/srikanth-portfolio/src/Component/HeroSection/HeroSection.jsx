import { useState, useEffect } from 'react';
import { User, Send } from 'lucide-react';



const HeroSection = () => {
  const [currentTitle, setCurrentTitle] = useState(0);
  const titles = ['Java Developer', 'Full Stack Developer', 'Backend Engineer', 'Problem Solver'];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTitle((prev) => (prev + 1) % titles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 bg-gray-900">
      <div className="max-w-6xl mx-auto px-6 text-center ">
        <div className="mb-8 animate-fade-in">
         <div className="w-48 h-48 mx-auto mb-8 relative">
      <div className="w-full h-full bg-gradient-to-br from-blue-400 to-blue-400 rounded-full flex items-center justify-center">
        {/* Profile image */}
        <img
          src="/photos/IMG_0578.JPG"
          alt="Srikanth Malchalam"
          className="w-50 h-50 rounded-full object-cover"
        />
      </div>
      {/* Ping animation */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-400 to-red-400 rounded-full animate-ping opacity-20" />
          </div>
        </div>
        
        {/* <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-slide-up">
          Hello, I'm <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Srikanth Malchalam</span>
        </h1> */}
               <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 animate-slide-up">
          Hello, I'm <span className="liquid-hover">Srikanth Malchalam</span>
        </h1>
       
        <div className="text-2xl md:text-3xl text-gray-300 mb-8 h-12 flex items-center justify-center">
          <span className="animate-fade-in-out" key={currentTitle}>
            {titles[currentTitle]}
          </span>
        </div>
        
        <p className="text-xl text-white-400 mb-12 max-w-3xl mx-auto animate-slide-up delay-200 font-serif">
  Passionate Java Full Stack Developer with expertise in Spring Boot, React, and modern web technologies. 
  Building scalable applications and solving complex problems.
</p>

        
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up delay-300">
          <button 
            onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-full hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
          >
            Get In Touch <Send size={18} />
          </button>
          <button 
            onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-3 border border-blue-400 text-blue-400 rounded-full hover:bg-blue-400 hover:text-black transition-all duration-300 transform hover:scale-105"
          >
            View My Work
          </button>
        </div>
      </div>
    </section>
  );
};
export default HeroSection;