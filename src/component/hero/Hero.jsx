
import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';

function Hero() {


  return (
    // <div className="flex items-center justify-center min-h-screen bg-gray-300 p-6">
    //   <div className="bg-white rounded-[40px] shadow-sm p-12 flex flex-col md:flex-row items-center max-w-5xl w-full border border-slate-100">

    //     <div className="md:w-3/5 space-y-6">
    //       <p className="text-xl font-medium text-slate-600">Hi, I'm 👋</p>
    //       <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight">
    //         Sara Mohammadi
    //       </h1>
    //       <p className="text-2xl font-bold text-indigo-600">Frontend Developer</p>
    //       <p className="text-slate-500 leading-relaxed text-lg max-w-md">
    //         I'm a frontend developer who loves building beautiful and user-friendly web applications. 
    //         I enjoy turning ideas into real products.
    //       </p>


    //       <div className="flex space-x-5 text-slate-500 text-2xl pt-2">
    //         <FaGithub className="hover:text-slate-900 cursor-pointer transition-colors" />
    //         <FaLinkedin className="hover:text-blue-700 cursor-pointer transition-colors" />
    //         <FaTwitter className="hover:text-blue-400 cursor-pointer transition-colors" />
    //         <FaEnvelope className="hover:text-rose-500 cursor-pointer transition-colors" />
    //       </div>


    //       <div className="flex space-x-4 pt-6">
    //         <button className="bg-indigo-600 text-white px-8 py-3.5 rounded-2xl font-semibold hover:bg-indigo-700 transition-all shadow-md shadow-indigo-200">
    //           View Projects
    //         </button>
    //         <button className="border-2 border-indigo-100 text-indigo-600 px-8 py-3.5 rounded-2xl font-semibold hover:bg-indigo-50 transition-all">
    //           Contact Me
    //         </button>
    //       </div>
    //     </div>




    //   </div>
    // </div>

    <div class="portfolio-container">
      <div class="profile-card">

        <div class="profile-content">
          <p class="greeting-text">Hi, I'm 👋</p>
          <h1 class="name-title">Sara Mohammadi</h1>
          <p class="job-title">Frontend Developer</p>
          <p class="description">
            I'm a frontend developer who loves building beautiful and user-friendly web applications.
            I enjoy turning ideas into real products.
          </p>

          <div class="social-links">
            <FaGithub class="fab fa-github social-icon" />
            <FaLinkedin class="fab fa-linkedin social-icon" />
            <FaTwitter class="fab fa-twitter social-icon" />
            <FaEnvelope class="fas fa-envelope social-icon" />

          </div>

          <div class="button-group">
            <button class="btn btn-primary">View Projects</button>
            <button class="btn btn-secondary">Contact Me</button>
          </div>
        </div>


        <div class="profile-image">
          <img class="imgsrc" src="https://gapgpt.cloud/server_files/b658e4c5-bed0-4cf1-a9c9-1360fed6ad99.png" alt="Sara" />
        </div>

      </div>
    </div>

  );
};

export default Hero



