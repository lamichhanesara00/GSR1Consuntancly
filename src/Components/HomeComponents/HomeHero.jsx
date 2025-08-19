import React, { useState, useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { Link } from "react-router-dom";

// CountUp component with color animation
const CountUp = ({ end, duration = 2000, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const controls = useAnimation();

  useEffect(() => {
    let startTime;
    let animationFrame;

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      setCount(Math.floor(progress * end));

      // Animate color from white to yellow-orange for better contrast
      controls.start({
        color: `rgb(${255}, ${200 + Math.floor(55 * progress)}, ${50 + Math.floor(50 * progress)})`,
      });

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, controls]);

  return (
    <motion.span animate={controls} style={{ display: "inline-block" }}>
      {count}
      {suffix}
    </motion.span>
  );
};

// HeroSection component
const HeroSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" } },
  };

  const statsVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut", delay: 0.5 } },
  };

  return (
    <div
      className="h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-b from-[#0f172a] to-[#f97316]"
      // style={{
      //   background: "linear-gradient(135deg, #0f172a, #f97316)", // Navy blue to orange gradient
      // }}
    >
      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center text-white"
        >
          {/* Titles */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-2"
          >
            GSR Educational Academy
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg lg:text-xl text-yellow-50 mb-2 max-w-3xl"
          >
            We provide consistent and reliable educational opportunities for learners worldwide, empowering students to achieve their academic and professional goals with expert guidance and personalized support.
          </motion.p>


          {/* Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row justify-center gap-4 my-8"
          >
            <Link to="/about">
              <motion.button
                variants={buttonVariants}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-orange-500 font-semibold px-8 py-4 rounded-full text-lg transition-colors duration-200 hover:bg-yellow-50"
              >
                Learn More
              </motion.button>
            </Link>

            <a href="tel:+918700956038">
              <motion.button
                variants={buttonVariants}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="bg-yellow-100 text-orange-600 font-semibold px-8 py-4 rounded-full text-lg transition-colors duration-200 hover:bg-white"
              >
                Call Now
              </motion.button>
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={statsVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-3 gap-8 justify-center max-w-3xl mx-auto"
          >
            <motion.div variants={itemVariants}>
              <div className="text-3xl lg:text-4xl font-bold mb-2 text-white">
                <CountUp end={260} suffix="+" />
              </div>
              <div className="text-yellow-100 font-medium border-b-2 border-white pb-1 inline-block">
                Tutors
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <div className="text-3xl lg:text-4xl font-bold mb-2 text-white">
                <CountUp end={5340} suffix="+" />
              </div>
              <div className="text-yellow-100 font-medium border-b-2 border-white pb-1 inline-block">
                Students
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <div className="text-3xl lg:text-4xl font-bold mb-2 text-white">
                <CountUp end={280} suffix="+" />
              </div>
              <div className="text-yellow-100 font-medium border-b-2 border-white pb-1 inline-block">
                Courses
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default HeroSection;
