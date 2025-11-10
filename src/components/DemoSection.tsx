import React from "react";

const DemoSection = () => {
  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center gap-12 px-6">
        
        {/* 📝 Left Side: Content */}
        <div className="w-full lg:w-1/2">
          <h2 className="text-4xl font-bold text-gray-800 mb-6 leading-tight">
            Build Your <span className="text-blue-600">Dream Website</span> with
            Modern Design & Powerful Features 🚀
          </h2>

          <p className="text-gray-600 text-lg mb-8 leading-relaxed">
            Welcome to <strong>Webify Studio</strong> — where creativity meets
            technology. We help you craft responsive, stunning, and high-performing
            websites that leave a lasting impression on your audience.  
            From <span className="font-semibold text-blue-500">portfolio sites</span> to 
            <span className="font-semibold text-blue-500"> business platforms</span>, 
            we bring your digital dreams to life.
          </p>

          <ul className="space-y-3 text-gray-700 mb-8">
            <li>✅ Responsive & Mobile Friendly Layout</li>
            <li>✅ Built with React, Next.js & TailwindCSS</li>
            <li>✅ Lightning-Fast Performance & SEO Ready</li>
          </ul>

          <button className="px-6 py-3 bg-blue-600 text-white font-medium rounded-full shadow-md hover:bg-blue-700 transition-all">
            Get Started Now
          </button>
        </div>

        {/* 📸 Right Side: Image */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1741851374540-c64860d3bcb7?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870"
            alt="Demo Website"
            className="rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300"
          />
        </div>
      </div>
    </section>
  );
};

export default DemoSection;
