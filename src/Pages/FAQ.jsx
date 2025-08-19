import React from "react";
import { motion } from "framer-motion";

export default function FAQ() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col">
      
      {/* Mini Hero Section */}
      <section className="flex flex-col justify-center items-center text-center px-6 md:px-20 lg:px-40 py-24 bg-[#002452]">
        <motion.h1
          className="text-3xl md:text-5xl font-bold text-white mb-4"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          FAQ - Japanese Courses
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-gray-200 max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          Find answers to the most frequently asked questions about our Japanese language courses,
          from Basic Japanese to Advanced levels. Learn more about enrollment, course structure,
          and resources available for your learning journey.
        </motion.p>
      </section>

      {/* FAQ Section */}
      <section className="px-6 md:px-20 lg:px-40 py-16">
        <h2 className="text-3xl font-bold text-[#002452] mb-6">Frequently Asked Questions</h2>

        <div className="space-y-6">
          <div className="bg-white shadow-md rounded-lg p-6">
            <h3 className="font-semibold text-xl text-[#002452] mb-2">
              1. What is the duration of the Basic Japanese course?
            </h3>
            <p className="text-gray-700">
              The Basic Japanese course typically runs for 8 weeks, with lessons covering fundamental grammar,
              vocabulary, and pronunciation.
            </p>
          </div>

          <div className="bg-white shadow-md rounded-lg p-6">
            <h3 className="font-semibold text-xl text-[#002452] mb-2">
              2. Do you provide online courses?
            </h3>
            <p className="text-gray-700">
              Yes! We offer online Japanese courses for all levels, including live interactive classes
              and self-paced materials.
            </p>
          </div>

          <div className="bg-white shadow-md rounded-lg p-6">
            <h3 className="font-semibold text-xl text-[#002452] mb-2">
              3. Are there any free resources available?
            </h3>
            <p className="text-gray-700">
              Absolutely! We provide free resources such as practice exercises, study guides, and
              access to online communities to support your learning journey.
            </p>
          </div>

          <div className="bg-white shadow-md rounded-lg p-6">
            <h3 className="font-semibold text-xl text-[#002452] mb-2">
              4. How do I enroll in a course?
            </h3>
            <p className="text-gray-700">
              You can enroll by visiting the course page of your desired level and clicking "Enroll Now".
              Follow the instructions to complete your registration.
            </p>
          </div>

          <div className="bg-white shadow-md rounded-lg p-6">
            <h3 className="font-semibold text-xl text-[#002452] mb-2">
              5. What is the difference between N4 and N2 levels?
            </h3>
            <p className="text-gray-700">
              N4 focuses on basic grammar and vocabulary for everyday conversation, while N2 covers
              more complex structures, advanced reading, and comprehension skills for professional use.
            </p>
          </div>

          <div className="bg-white shadow-md rounded-lg p-6">
            <h3 className="font-semibold text-xl text-[#002452] mb-2">
              6. Are certificates provided after completing a course?
            </h3>
            <p className="text-gray-700">
              Yes, students who successfully complete a course will receive a certificate indicating
              their level of proficiency.
            </p>
          </div>

          <div className="bg-white shadow-md rounded-lg p-6">
            <h3 className="font-semibold text-xl text-[#002452] mb-2">
              7. Do I need prior knowledge of Japanese?
            </h3>
            <p className="text-gray-700">
              No prior knowledge is required for Basic Japanese. For advanced courses, prior experience
              or completion of lower-level courses is recommended.
            </p>
          </div>

          <div className="bg-white shadow-md rounded-lg p-6">
            <h3 className="font-semibold text-xl text-[#002452] mb-2">
              8. How can I practice speaking Japanese outside class?
            </h3>
            <p className="text-gray-700">
              We provide online language exchange partners, conversation clubs, and guided practice exercises
              to help students improve their speaking skills.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
