"use client";
import React, { useState, useEffect } from "react";
import { Phone, Mail, MapPin } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
const Contact = () => {
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const res = await fetch("https://propickproperty.in/property-apis/contact-us", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (res.ok) {
        toast.success(data.message);
        // setStatus({ type: "success", text: data.message });
        setForm({ full_name: "", email: "", phone: "", message: "" });
      } else {
        // setStatus({ type: "error", text: data.error });
        toast.error(data.error);
      }
    } catch (err) {
      // setStatus({ type: "error", text: "Something went wrong. Try again later." });
      toast.error("Something went wrong. Try again later.");
    }

    setLoading(false);
  };

  // auto-hide status after 3s
  useEffect(() => {
    if (status) {
      const timer = setTimeout(() => setStatus(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [status]);

  return (
    <div className="min-h-screen bg-gray-50 relative">
      <Toaster position="top-right" reverseOrder={false} />
      {/* ✅ Toast Notification */}
      {status && (
        <div
          className={`fixed top-5 right-5 px-4 py-3 rounded-lg shadow-lg text-white font-medium transition-all ${
            status.type === "success" ? "bg-green-600" : "bg-red-600"
          }`}
        >
          {status.text}
        </div>
      )}

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white py-16">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Get In Touch</h1>
          <p className="text-lg max-w-xl mx-auto">
            Whether you&apos;re looking to buy, sell, or just explore—our team is ready to assist you.
          </p>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="container mx-auto py-16 px-4 grid md:grid-cols-2 gap-12">
        {/* Contact Details */}
        <div>
          <h2 className="text-2xl font-semibold mb-6">Contact Information</h2>
          <div className="space-y-4">
            <p className="flex items-center gap-3">
              <Phone className="text-indigo-600" /> +91 98765 43210
            </p>
            <p className="flex items-center gap-3">
              <Mail className="text-indigo-600" /> support@realestate.com
            </p>
            <p className="flex items-center gap-3">
              <MapPin className="text-indigo-600" /> HIG C-123, Baramunda Housing Board Colony, Baramunda, Bhubaneswar, Odisha, 751003
            </p>
          </div>
          <div className="mt-8">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3011.504640168545!2d85.79135557417021!3d20.281534481187297!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1909e8afd4ec75%3A0xbe6f9cb3d93c3f10!2sC123%20bhb%20colony!5e1!3m2!1sen!2sin!4v1756202652831!5m2!1sen!2sin"
              width="100%"
              height="250"
              allowFullScreen
              loading="lazy"
              className="rounded-xl shadow"
            ></iframe>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white p-8 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-semibold mb-6">Send Us a Message</h2>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <input
              type="text"
              name="full_name"
              value={form.full_name}
              onChange={handleChange}
              placeholder="Full Name"
              className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email Address"
              className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
            <input
              type="text"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Phone Number (optional)"
              className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <textarea
              rows="4"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Your Message"
              className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Contact;
