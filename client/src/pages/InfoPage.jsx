import React from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import Title from '../components/Title';
import { legalContent } from '../data/legalContent'; // Import our content

const InfoPage = () => {
  // Get the 'pageSlug' from the URL (e.g., 'help', 'terms', 'privacy')
  const { pageSlug } = useParams();

  // Find the corresponding content from our data object
  const pageData = legalContent[pageSlug];

  // If the URL slug is invalid, show a not found message
  if (!pageData) {
    return (
      <div className='px-6 md:px-16 lg:px-24 xl:px-32 py-16 text-center'>
        <Title title="404 - Page Not Found" subTitle="The page you are looking for does not exist." />
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.6 }}
      className='px-6 md:px-16 lg:px-24 xl:px-32 py-16 text-gray-700 max-w-4xl mx-auto'
    >
      <div className='mb-10'>
        <Title title={pageData.title} />
      </div>
      
      <div className="space-y-6 text-lg leading-relaxed text-gray-600">
        {pageData.content.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </motion.div>
  );
};

export default InfoPage;