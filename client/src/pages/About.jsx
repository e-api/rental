import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { assets } from '../assets/assets'; 
import Title from '../components/Title';  

const About = () => {

  // Dummy data for team members
  const teamMembers = [
    { name: 'John Doe', role: 'CEO & Founder', image: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=300' },
    { name: 'Jane Smith', role: 'Head of Operations', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=300' },
    { name: 'Peter Jones', role: 'Lead Developer', image: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=300' },
    { name: 'Mary Williams', role: 'Marketing Director', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300' },
  ];

  const coreValues = [
    { icon: assets.carIconColored, title: 'Vast Selection', description: 'From luxury sedans to spacious SUVs, find the perfect vehicle for any occasion.' },
    { icon: assets.shieldIcon, title: 'Trusted by Owners', description: 'We provide top-tier insurance, driver verification, and secure, stress-free payments.' },
    { icon: assets.check_icon, title: 'Seamless Booking', description: 'Our platform makes finding and booking your next rental car simple and intuitive.' },
    { icon: assets.users_icon, title: '24/7 Support', description: 'Our dedicated support team is always here to help you, day or night.' },
  ];

  return (
    <div className='px-6 md:px-16 lg:px-24 xl:px-32 py-16 text-gray-700'>
      
      {/* --- Header Section --- */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <Title 
          title="About CarRental" 
          subTitle="Driving your adventures forward with trust, convenience, and a touch of luxury. Learn more about our mission and the team dedicated to your journey." 
        />
      </motion.div>

      {/* --- Our Mission Section --- */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.5, delay: 0.2 }}
        className="max-w-4xl mx-auto mt-16 text-center text-lg leading-relaxed text-gray-600"
      >
        <p>
          Founded on the principle of making luxury and specialty vehicles accessible to everyone, CarRental is revolutionizing the way people rent cars. We connect car owners with a community of trusted renters, creating a seamless, secure, and exceptional rental experience. Our mission is to empower car owners to earn passive income while providing renters with an unparalleled selection of vehicles for every journey.
        </p>
      </motion.div>

      <hr className='border-borderColor my-20' />

      {/* --- Core Values Section --- */}
      <div className="text-center">
        <Title title="Our Core Values" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          {coreValues.map((value, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.95 }} 
              whileInView={{ opacity: 1, scale: 1 }} 
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="flex flex-col items-center p-6 bg-light rounded-lg shadow-sm"
            >
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <img src={value.icon} alt={value.title} className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{value.title}</h3>
              <p className="text-gray-500 text-center">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <hr className='border-borderColor my-20' />

      {/* --- Meet The Team Section --- */}
      <div className="text-center">
        <Title title="Meet The Team" subTitle="The passionate individuals behind our success." />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          {teamMembers.map((member, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <img src={member.image} alt={member.name} className="w-32 h-32 mx-auto rounded-full object-cover shadow-lg" />
              <h4 className="mt-4 text-lg font-medium text-gray-900">{member.name}</h4>
              <p className="text-primary">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* --- Call to Action Section --- */}
      <motion.div 
        initial={{ opacity: 0 }} 
        whileInView={{ opacity: 1 }} 
        transition={{ duration: 0.8 }}
        className="text-center mt-24 p-10 bg-gradient-to-r from-blue-50 to-gray-50 rounded-xl"
      >
        <h2 className="text-3xl font-bold text-gray-800">Ready to Start Your Journey?</h2>
        <p className="mt-2 text-gray-600 max-w-2xl mx-auto">Whether you're looking to book the perfect car or list your own, we're here to make it happen.</p>
        <div className="mt-6 flex justify-center gap-4">
          <Link to="/cars">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-8 py-3 bg-primary hover:bg-primary-dull text-white font-semibold rounded-lg shadow-md transition-all">
              Explore Our Fleet
            </motion.button>
          </Link>
          <Link to="/owner">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-8 py-3 bg-white hover:bg-gray-100 text-gray-800 font-semibold rounded-lg border border-borderColor shadow-md transition-all">
              Become an Owner
            </motion.button>
          </Link>
        </div>
      </motion.div>

    </div>
  );
};

export default About;