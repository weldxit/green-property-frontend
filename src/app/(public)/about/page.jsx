"use client";
import React from "react";
import { Building2, Users, Target, Gem } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">About Us</h1>
          <p className="text-lg max-w-2xl mx-auto">
            We are a futuristic real estate platform dedicated to transforming the way people
            discover, buy, and experience properties.
          </p>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="py-16 container mx-auto px-4 grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-3xl font-semibold mb-4 flex items-center gap-2">
            <Target className="w-6 h-6 text-indigo-600" /> Our Mission
          </h2>
          <p className="text-gray-600 leading-relaxed">
            To empower property seekers with smart tools, transparent data, and futuristic
            experiences—making real estate decisions effortless.
          </p>
        </div>
        <div>
          <h2 className="text-3xl font-semibold mb-4 flex items-center gap-2">
            <Gem className="w-6 h-6 text-indigo-600" /> Our Vision
          </h2>
          <p className="text-gray-600 leading-relaxed">
            To be the most trusted digital-first real estate ecosystem that connects people with
            properties, lifestyle, and communities.
          </p>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-semibold mb-12">Meet Our Team</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((member) => (
              <div
                key={member}
                className="p-6 rounded-2xl bg-gray-50 shadow hover:shadow-lg transition"
              >
                <img
                  src={`https://randomuser.me/api/portraits/men/${member + 10}.jpg`}
                  alt="team"
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-semibold">John Doe {member}</h3>
                <p className="text-gray-500">Property Specialist</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
