"use client";

export default function Home() {
  return (
    <div className="bg-gray-50 text-gray-800">
      {/* Navbar */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center p-5">
          <h1 className="text-2xl font-bold text-indigo-600">Sheeza Consulting</h1>
          <ul className="flex space-x-6 font-medium">
            <li><a href="#home" className="hover:text-indigo-600">Home</a></li>
            <li><a href="#services" className="hover:text-indigo-600">Services</a></li>
            <li><a href="#about" className="hover:text-indigo-600">About</a></li>
            <li><a href="#team" className="hover:text-indigo-600">Team</a></li>
            <li><a href="#contact" className="hover:text-indigo-600">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="bg-indigo-600 text-white text-center py-24 px-6">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Empowering Businesses for the Future</h2>
        <p className="max-w-2xl mx-auto text-lg">
          Sheeza Consulting provides world-class business strategies, digital solutions, 
          and leadership training to help companies grow and succeed.
        </p>
        <button className="mt-6 px-6 py-3 bg-white text-indigo-600 rounded-lg font-semibold hover:bg-gray-100">
          Get Started
        </button>
      </section>

      {/* Services */}
      <section id="services" className="py-20 max-w-7xl mx-auto px-6">
        <h3 className="text-3xl font-bold text-center mb-12">Our Services</h3>
        <div className="grid md:grid-cols-3 gap-10">
          <div className="bg-white p-6 shadow rounded-lg">
            <h4 className="text-xl font-semibold mb-3">Business Strategy</h4>
            <p className="text-gray-600">Helping companies design effective business models and growth plans for a competitive edge.</p>
          </div>
          <div className="bg-white p-6 shadow rounded-lg">
            <h4 className="text-xl font-semibold mb-3">Digital Transformation</h4>
            <p className="text-gray-600">Guiding businesses to adopt modern digital tools, AI, and cloud solutions to scale globally.</p>
          </div>
          <div className="bg-white p-6 shadow rounded-lg">
            <h4 className="text-xl font-semibold mb-3">Leadership Training</h4>
            <p className="text-gray-600">Empowering leaders and teams with essential skills for decision-making and innovation.</p>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section id="about" className="bg-gray-100 py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-6">About Us</h3>
          <p className="text-gray-700 leading-relaxed">
            Founded in 2020, Sheeza Consulting has worked with 200+ businesses worldwide.
            Our mission is to help organizations unlock their true potential through innovative
            strategies, cutting-edge technology, and expert advisory services. We believe that 
            every business, whether small or large, deserves the opportunity to thrive in a 
            fast-changing digital world.
          </p>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="py-20 max-w-7xl mx-auto px-6">
        <h3 className="text-3xl font-bold text-center mb-12">Meet Our Team</h3>
        <div className="grid md:grid-cols-3 gap-10 text-center">
          <div className="bg-white p-6 shadow rounded-lg">
            <h4 className="text-xl font-semibold">Sheeza Fatima</h4>
            <p className="text-gray-600">Founder & CEO</p>
          </div>
          <div className="bg-white p-6 shadow rounded-lg">
            <h4 className="text-xl font-semibold">Ali Khan</h4>
            <p className="text-gray-600">Head of Strategy</p>
          </div>
          <div className="bg-white p-6 shadow rounded-lg">
            <h4 className="text-xl font-semibold">Ayesha Ahmed</h4>
            <p className="text-gray-600">Lead Consultant</p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-indigo-600 text-white py-20 px-6 text-center">
        <h3 className="text-3xl font-bold mb-6">Get in Touch</h3>
        <p className="mb-6">We’d love to hear from you. Fill out the form below and our team will reach out to you shortly.</p>
        <form className="max-w-xl mx-auto">
          <input type="text" placeholder="Your Name" className="w-full p-3 rounded mb-4 text-black"/>
          <input type="email" placeholder="Your Email" className="w-full p-3 rounded mb-4 text-black"/>
          <textarea placeholder="Your Message" rows={4} className="w-full p-3 rounded mb-4 text-black"></textarea>
          <button className="w-full bg-white text-indigo-600 py-3 font-semibold rounded hover:bg-gray-100">
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-6 text-center">
        <p>© 2025 Sheeza Consulting. All rights reserved.</p>
      </footer>
    </div>
  );
}
