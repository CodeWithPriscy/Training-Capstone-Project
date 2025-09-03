import { motion } from 'framer-motion';
import React, { useState, useEffect } from 'react';

const regionOrder = ['Chennai', 'Coimbatore', 'Madurai'];

const Engineers = () => {
  const [flipped, setFlipped] = useState({});
  const [engineers, setEngineers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:8096/api/engineers')
      .then(res => res.json())
      .then(data => {
        setEngineers(data);
        setIsLoading(false);
      })
      .catch(() => setIsLoading(false));
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    show: {
      opacity: 1,
      scale: 1,
      transition: {
        type: 'spring',
        damping: 15,
        stiffness: 100
      }
    }
  };

  const flipVariants = {
    front: { rotateY: 0 },
    back: { rotateY: 180 }
  };

  const handleFlip = (id) => {
    setFlipped((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const getAvatarText = (name) => {
    if (!name) return '';
    const parts = name.split(' ');
    if (parts.length > 1) {
      return `${parts[0].charAt(0)}${parts[1].charAt(0)}`;
    }
    return name.charAt(0);
  };

  // Group engineers by region in the desired order
  const groupedEngineers = regionOrder.map(region =>
    engineers.filter(e => e.region === region)
  );

  if (isLoading) {
    return (
      <div className="bg-gray-50 min-h-screen flex items-center justify-center">
        <div className="text-gray-800 text-lg font-semibold">Loading engineer data...</div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen p-8">
      <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-10 mt-6">ENGINEER DIRECTORY</h2>
      <div className="flex flex-col gap-8 max-w-7xl mx-auto">
        {groupedEngineers.map((regionEngineers, rowIdx) => (
          <motion.div
            key={regionOrder[rowIdx]}
            className={`grid gap-8 ${
              rowIdx === 0 ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-4' : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3'
            }`}
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            {regionEngineers.map((engineer) => (
              <motion.div
                key={engineer.engId}
                className="relative w-full h-96 cursor-pointer perspective"
                variants={itemVariants}
                onClick={() => handleFlip(engineer.engId)}
                style={{ perspective: 1200 }}
              >
                {/* Card Inner */}
                <motion.div
                  className="absolute w-full h-full"
                  style={{ transformStyle: 'preserve-3d' }}
                  animate={flipped[engineer.engId] ? "back" : "front"}
                  variants={flipVariants}
                  transition={{ duration: 0.6, type: "spring" }}
                >
                  {/* Front */}
                  <div
                    className="absolute w-full h-full rounded-2xl p-8 flex flex-col items-center justify-center backface-hidden"
                    style={{ backgroundColor: 'white', boxShadow: '0 8px 20px rgba(225, 0, 20, 0.4)' }}
                  >
                    <img
                      src={`https://placehold.co/150x150/f0f9ff/0f172a?text=${getAvatarText(engineer.engineerName)}`}
                      alt={engineer.engineerName}
                      className="w-32 h-32 rounded-full mb-4 shadow-md"
                      style={{ border: '4px solid #E10014' }}
                    />
                    <h3 className="text-xl font-semibold text-gray-800 text-center">{engineer.engineerName}</h3>
                    <span 
                      className="mt-2 text-xs font-medium px-3 py-1 rounded-full" 
                      style={{ backgroundColor: '#E10014', color: 'white' }}
                    >
                      {engineer.region}
                    </span>
                    <span className="mt-4 text-xs text-gray-400">Click to flip</span>
                  </div>
                  {/* Back */}
                  <div
                    className="absolute w-full h-full rounded-2xl shadow-xl p-8 flex flex-col items-center justify-center text-white backface-hidden"
                    style={{ transform: 'rotateY(180deg)', background: 'linear-gradient(135deg, #E10014 0%, #73000a 100%)' }}
                  >
                    <h3 className="text-2xl font-bold mb-1 text-center">{engineer.engineerName}</h3>
                    <div className="mb-2 text-center text-white text-sm tracking-wide">{engineer.region}</div>
                    <div className="w-full border-t border-white/30 my-3"></div>
                    <div className="mb-4 w-full flex flex-col gap-4 items-start">
                      {/* Added Engineer ID section */}
                      <div className="flex items-start gap-2">
                        <span className="text-lg">🆔</span>
                        <div>
                          <span className="font-semibold underline">Engineer ID:</span>
                          <div className="ml-1 break-words">{engineer.engId}</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="text-lg">🏙️</span>
                        <div>
                          <span className="font-semibold underline">Allocated areas:</span>
                          <div className="ml-1 break-words">{engineer.areas}</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="text-lg">✉️</span>
                        <div>
                          <span className="font-semibold underline">Email:</span>
                          <div className="ml-1 break-words">{engineer.email}</div>
                        </div>
                      </div>
                      
                    </div>
                    <span className="mt-2 text-xs text-white">Click to flip back</span>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        ))}
      </div>
      <style>
        {`
          .perspective {
            perspective: 1200px;
          }
          .backface-hidden {
            backface-visibility: hidden;
          }
        `}
      </style>
    </div>
  );
};

export default Engineers;
