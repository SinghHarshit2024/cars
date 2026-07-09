import React from 'react';
import { motion } from 'motion/react';

export default function StatsSection() {
  const stats = [
    { value: '60', label: 'Year Experienced', delay: 0.1 },
    { value: '1,090', label: 'Total Cars', delay: 0.2 },
    { value: '2,590', label: 'Happy Customers', delay: 0.3 },
    { value: '67', label: 'Total Branches', delay: 0.4 }
  ];

  return (
    <section className="bg-[#f8f9fa] py-16 px-6 sm:py-20" id="stats-section">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 sm:gap-8 text-left max-w-lg sm:max-w-none mx-auto sm:mx-0">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: stat.delay, ease: 'easeOut' }}
              className="flex flex-col items-start gap-1"
            >
              <span className="text-[44px] sm:text-[48px] font-sans font-bold text-[#017bfd] tracking-tight leading-none">
                {stat.value}
              </span>
              <span className="text-sm sm:text-base text-gray-500 font-sans tracking-wide">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
