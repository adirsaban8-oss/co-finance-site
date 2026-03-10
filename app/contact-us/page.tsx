"use client";

import { useState } from "react";

export default function ContactUsPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      alert("Please fill in all required fields.");
      return;
    }
    alert("Message sent! We'll get back to you shortly.");
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <>
      <section className="bg-[#252e55] text-white py-10 md:py-[70px] text-center">
        <h1 className="text-[18pt] md:text-[25pt] font-bold">Contact Us</h1>
      </section>

      <section className="py-8 md:py-[50px] px-4 md:px-6 text-[11pt] md:text-[13pt]">
        <div className="max-w-4xl mx-auto text-[#242e55]">
          <p className="font-bold mb-4">Reach out to us with any questions you have.</p>
          <p>
            Use the contact form below, send an email to{" "}
            <a href="mailto:oren@co-finance.co.il" className="text-[#242e55] underline hover:text-[#c7a008]">
              oren@co-finance.co.il
            </a>{" "}
            or call +972-54-6470945
          </p>

          <form onSubmit={handleSubmit} className="flex flex-wrap mt-6 md:mt-8">
            <div className="w-full md:w-1/3 p-2.5">
              <input
                type="text"
                placeholder="Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full py-1.5 border-0 border-b-2 border-[#242e55] text-[11pt] md:text-[12pt] focus:outline-none bg-transparent"
                required
              />
            </div>
            <div className="w-full md:w-1/3 p-2.5">
              <input
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full py-1.5 border-0 border-b-2 border-[#242e55] text-[11pt] md:text-[12pt] focus:outline-none bg-transparent"
                required
              />
            </div>
            <div className="w-full md:w-1/3 p-2.5">
              <input
                type="tel"
                placeholder="Phone"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full py-1.5 border-0 border-b-2 border-[#242e55] text-[11pt] md:text-[12pt] focus:outline-none bg-transparent"
              />
            </div>
            <div className="w-full p-2.5 mt-4">
              <textarea
                placeholder="Message"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full border-2 border-[#242e55] rounded-[10px] p-2.5 text-[11pt] md:text-[12pt] h-[100px] focus:outline-none bg-transparent resize-none"
                required
              />
            </div>
            <div className="p-2.5 w-full">
              <button
                type="submit"
                className="w-full sm:w-auto bg-[#242e55] text-white rounded-[5px] px-[30px] py-[10px] font-bold text-[12pt] md:text-[13pt] cursor-pointer hover:bg-[#0056b3] transition-colors"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
