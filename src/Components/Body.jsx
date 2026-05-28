import React from "react";

const Body = () => {
  return (
    <main>
      <section className="hero dark:bg-gray-800 dark:text-white min-h-screen" id="home">
        <div className="container mx-auto px-4 py-20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            {/* Left Side - Text Content */}
            <div className="md:w-1/2 text-center md:text-left">
            <p className="text-sl md:text-2xl font-small mb-3">Welcome to my portfolio</p>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Elizabeth
              </h1>
              <p className="text-1xl md:text-2xl font-small mb-4">Frontend developer | Graphic Designer</p>
              <p className="text-sl mb-8">
                I build fast, user-friendly web apps with React and Tailwind CSS, and I bring a graphic designer's eye for typography, color, and layout to every project.
              </p>
            </div>

            {/* Right Side - Image */}
            <div className="md:w-1/2 flex justify-center">
              <img
                src="/mypic.jpg"
                alt="Profile"
                className="rounded-full w-64 h-64 md:w-80 md:h-80 object-cover shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>
      <section
        id="about"
        className="p-8  bg-gray-100 dark:bg-gray-500 dark:text-white min-h-screen flex flex-col items-center justify-center text-center space-y-6 "
      >
        <div className="p-8  bg-gray-100min-h-screen flex flex-col items-center justify-center text-center space-y-6 ">
          <h2 className="text-3xl font-bold mb-4">About Me</h2>
          <p className="text-lg mb-4">
            I am a creative and detail-oriented frontend developer and graphic designer 
            passionate about turning ideas into visually appealing and meaningful web experiences. 
            With experience in React, Tailwind CSS, branding, and digital design, I focus on building 
            applications that are both functional and aesthetically engaging.
          </p>
          <p className="text-lg mb-4">
           My goal is to help brands and individuals communicate their message clearly 
           through modern, responsive interfaces. I enjoy exploring new design trends, 
           learning creative development techniques, and bringing unique concepts to life. 
           Every project I work on is approached with creativity, professionalism, and a 
           strong attention to detail — from design to deployment.
          </p>
        </div>
      </section>

      <section
        id="skills"
        className="p-8 min-h-screen flex dark:bg-gray-800 dark:text-white flex-col items-center justify-center text-center space-y-6"
      >
        <h2 className="text-3xl font-bold mb-4">Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-50 w-full max-w-4xl">
          <div className=" p-6 dark:bg-gray-600 bg-gray-100 rounded-lg shadow-md">
            <img src="/web1.png"  alt="webproject" className=" w-60% h-90px md:w-80 md:h-50 object-cover br-5px mb-10 "></img>
            <h3 className="text-xl font-semibold mb-2">Frontend Development</h3>
            <p className="mb-3">Click the button below to check out some of my work.</p>
            <button className="bg-black text-white text-center hover:bg-gray-500 rounded-lg px-5 py-2.5 font-medium transition duration-200"><a href="https://elizabeta22.github.io/My-portfolio/">See more</a></button>
          </div>
          <div className=" p-6 dark:bg-gray-600 bg-gray-100 rounded-lg shadow-md">
            <img src="/design.png" alt="designproject" className=" w-60% h-80px md:w-80 md:h-50 object-cover br-5px mb-10"></img>
            <h3 className="text-xl font-semibold mb-2">Graphic Design</h3>
            <p className="mb-3">Click the button below to check out some of my work.</p>
            <button className="bg-black text-white text-center hover:bg-gray-500 rounded-lg px-5 py-2.5 font-medium transition duration-200"><a href="https://www.instagram.com/bethdesign_">See more</a></button>
          </div>
        </div>
      </section>

      {/* <section className="p-8 min-h-screen flex flex-col items-center justify-center text-center space-y-6">
        <p className="">Click here to see some of my work</p>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-2">Web Development</h3>
          <p>
            Experienced in developing brand identities, including logo design,
            color schemes, and typography.
          </p>
        </div>
      </section> */}
   
      <section
        id="contact"
        className="p-8 min-h-screen dark:bg-gray-800 dark:text-white flex flex-col items-center justify-center text-center space-y-6"
      >
        <h2 className="text-3xl font-bold mb-4">Reach out to me:</h2>
        <p>
          Whatsapp:{" "}
          <a
            href="https://wa.me/+2349034789917"
            className="hover:text-gray-300"
          >
            {" "}
            +2349034789917
          </a>
        </p>
        <p>
          {" "}
          Email:{" "}
          <a
            href="mailto:owoeyeelizabeth22@gmail.com"
            className="hover:text-gray-300"
          >
            owoeyeelizabeth22@gmail.com
          </a>
        </p>
        <p>10, Nulge Building, Ogooluwa Area, Osogbo, Osun State, Nigeria</p>
        <p className="text-lg">Feel free to reach out to me!</p>
      </section>
    </main>
  );
};

export default Body;
