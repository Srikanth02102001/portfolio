import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Loader } from 'lucide-react';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [errors, setErrors] = useState({});

  // Spring Boot API base URL - update this to match your backend URL
  const API_BASE_URL = 'http://localhost:8080/api/contact';

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch(`${API_BASE_URL}/send`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      console.log('Response:', data);
      
      if (data.status === 'success') {
        setSubmitStatus({
          type: 'success',
          message: data.message
        });
        // Reset form
        setFormData({ name: '', email: '', message: '' });
      } else if (data.status === 'partial_success') {
        setSubmitStatus({
          type: 'warning',
          message: data.message
        });
      } else {
        setSubmitStatus({
          type: 'error',
          message: data.message || 'An error occurred while sending your message.'
        });
      }
    } catch (error) {
      console.error('Error sending message:', error);
      
      let errorMessage = 'Sorry, there was an error sending your message. Please try again.';
      
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        errorMessage = 'Unable to connect to the server. Please check your internet connection and try again.';
      }
      
      setSubmitStatus({
        type: 'error',
        message: errorMessage
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
   <section id="contact" className="py-12 md:py-16 bg-gray-900 min-h-screen md:min-h-0 flex items-center">
  <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full">
    <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-10 md:mb-16">
      Get In <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Touch</span>
    </h2>

    <div className="grid md:grid-cols-2 gap-8 md:gap-12">
      {/* Contact Information */}
      <div className="space-y-6 md:space-y-8">
        <div>
          <h3 className="text-xl md:text-2xl font-semibold text-white mb-4">Let's Connect</h3>
          <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-6">
            I'm always excited to discuss new opportunities, collaborate on projects, 
            or just chat about technology. Feel free to reach out!
          </p>
        </div>

        <div className="space-y-4 md:space-y-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-900/30 rounded-lg border border-blue-700">
              <Mail className="text-blue-400" size={22} />
            </div>
            <div>
              <h4 className="text-white font-semibold">Email</h4>
              <p className="text-gray-300 text-sm md:text-base">your.email@example.com</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="p-3 bg-cyan-900/30 rounded-lg border border-cyan-700">
              <Phone className="text-cyan-400" size={22} />
            </div>
            <div>
              <h4 className="text-white font-semibold">Phone</h4>
              <p className="text-gray-300 text-sm md:text-base">+91 XXXXX XXXXX</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="p-3 bg-purple-900/30 rounded-lg border border-purple-700">
              <MapPin className="text-purple-400" size={22} />
            </div>
            <div>
              <h4 className="text-white font-semibold">Location</h4>
              <p className="text-gray-300 text-sm md:text-base">India</p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Form */}
      <div className="bg-gray-800/50 p-6 md:p-8 rounded-2xl border border-gray-700">
        <h3 className="text-xl md:text-2xl font-semibold text-white mb-6">Send Message</h3>

        {/* Status Message */}
        {submitStatus && (
          <div className={`mb-4 md:mb-6 p-4 rounded-lg flex items-center gap-3 ${
            submitStatus.type === 'success' 
              ? 'bg-green-900/30 border border-green-700 text-green-300' 
              : submitStatus.type === 'warning'
              ? 'bg-yellow-900/30 border border-yellow-700 text-yellow-300'
              : 'bg-red-900/30 border border-red-700 text-red-300'
          }`}>
            {submitStatus.type === 'success' ? (
              <CheckCircle size={20} />
            ) : (
              <AlertCircle size={20} />
            )}
            <span className="text-sm">{submitStatus.message}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
              Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className={`w-full px-4 py-2.5 bg-gray-700/50 border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                errors.name ? 'border-red-500' : 'border-gray-600'
              }`}
              placeholder="Your full name"
              disabled={isSubmitting}
            />
            {errors.name && (
              <p className="text-red-400 text-sm mt-1">{errors.name}</p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
              Email *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className={`w-full px-4 py-2.5 bg-gray-700/50 border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                errors.email ? 'border-red-500' : 'border-gray-600'
              }`}
              placeholder="your.email@example.com"
              disabled={isSubmitting}
            />
            {errors.email && (
              <p className="text-red-400 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
              Message *
            </label>
            <textarea
              id="message"
              name="message"
              rows="4"
              value={formData.message}
              onChange={handleInputChange}
              className={`w-full px-4 py-2.5 bg-gray-700/50 border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none ${
                errors.message ? 'border-red-500' : 'border-gray-600'
              }`}
              placeholder="Tell me about your project or just say hello..."
              disabled={isSubmitting}
            />
            {errors.message && (
              <p className="text-red-400 text-sm mt-1">{errors.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <Loader className="animate-spin" size={20} />
                Sending...
              </>
            ) : (
              <>
                <Send size={20} />
                Send Message
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  </div>
</section>

  );
} ;

export default ContactSection;