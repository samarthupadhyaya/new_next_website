import React from 'react'

const Herosection = () => {
  return (
    <div className="bg-white py-14">
      <div className="text-center max-w-2xl mx-auto">
        <div>
          <h2 className="text-slate-900 md:text-4xl text-3xl font-bold mb-4 !leading-tight">Crafting Digital Elegance - Exploring <span className="text-indigo-600">Tailwind CSS</span> for Intuitive User Interfaces</h2>
          <p className="text-slate-600 mt-6 text-base leading-relaxed">Discover how to build clean, modern, and user-friendly interfaces using Tailwind CSS. This guide explores practical tips and design principles to help you create elegant digital experiences with ease.</p>

          <div className="grid sm:grid-cols-3 gap-6 items-center mt-12">
            <div className="flex flex-col items-center text-center">
              <h5 className="font-bold text-2xl text-indigo-600 mb-2">10+</h5>
              <p className="text-slate-600 text-base font-medium">Years Experience</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <h5 className="font-bold text-2xl text-indigo-600 mb-2">890</h5>
              <p className="text-slate-600 text-base font-medium">Cases Solved</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <h5 className="font-bold text-2xl text-indigo-600 mb-2">250</h5>
              <p className="text-slate-600 text-base font-medium">Business Partners</p>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap gap-x-6 gap-y-4 justify-center">
            <button type='button'
              className="bg-indigo-600 hover:bg-transparent hover:text-indigo-600 border border-indigo-600 transition-all text-white font-semibold text-base rounded-full cursor-pointer px-6 py-3">Start a free trial</button>
            <button type='button'
              className="bg-transparent text-slate-900 hover:bg-gray-900 hover:text-white border border-gray-900 transition-all font-semibold text-base rounded-full cursor-pointer px-6 py-3">API documentation</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Herosection