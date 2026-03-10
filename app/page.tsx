"use client";

import GoldDivider from "@/components/GoldDivider";
import Link from "next/link";
import { useState, FormEvent } from "react";

export default function HomePage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      alert("Please fill in Name, Email, and Message.");
      return;
    }
    setSubmitted(true);
  };

  const namedClients = [
    "Babylon",
    "Bee.io",
    "BlueTree",
    "CanNegev",
    "CDM",
    "Dreamers",
    "Ella Therapeutics",
    "FOODTECH Millennium",
    "Fresh Start",
    "Pigmentum",
    "GreenOnyx",
    "PMEC",
    "Scentech Medical",
    "Valiber",
    "Amphenol Bar-Tech",
  ];

  return (
    <main>
      {/* ===== HERO SECTION ===== */}
      <section className="bg-[#252e55] text-white py-10 md:py-[70px] min-h-0 md:min-h-[270px]">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h1 className="text-[16pt] md:text-[25pt] font-bold leading-[28px] md:leading-[42px]">
            Personal attention. Experience. Commitment.
          </h1>
          <p className="text-[13pt] md:text-[20pt] mt-3 md:mt-4">
            Accounting services for international, multinational and public
            companies, startups and VCs
          </p>
          <p className="text-[13pt] md:text-[20pt] mt-3 md:mt-4">
            Our clients enjoy the advantages of a long-term relationship with
            CO-Finance, a relationship built on trust in our expertise and
            commitment to each client&apos;s business growth.
          </p>
        </div>
      </section>
      <GoldDivider />

      {/* ===== HIGHLIGHTS SECTION ===== */}
      <section className="bg-[#252e55] text-white py-8 md:py-[50px] text-center">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h2 className="uppercase text-[18pt] md:text-[25pt] font-bold mb-2">HIGHLIGHTS</h2>
          <p className="text-[13pt] md:text-[20pt] text-center">
            Knowledge is power, and with a strong knowledge base CO-Finance
            manages specific areas of tax and accounting with advantageous
            insight.
          </p>
          <GoldDivider />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mt-6 md:mt-8">
            <Link href="/highlights" className="flex items-center gap-3 justify-center py-2">
              <div className="w-[40px] md:w-[60px] flex-shrink-0 text-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-[40px] h-[40px] md:w-[60px] md:h-[60px] text-white">
                  <circle cx="12" cy="12" r="10" />
                  <ellipse cx="12" cy="12" rx="4" ry="10" />
                  <path d="M2 12h20" />
                  <path d="M4.5 6.5h15" />
                  <path d="M4.5 17.5h15" />
                </svg>
              </div>
              <span className="text-[12pt] md:text-[17pt] font-bold text-white text-left">Multinational Companies</span>
            </Link>

            <Link href="/highlights" className="flex items-center gap-3 justify-center py-2">
              <div className="w-[40px] md:w-[60px] flex-shrink-0 text-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-[40px] h-[40px] md:w-[60px] md:h-[60px] text-white">
                  <path d="M9 21h6" />
                  <path d="M12 17v4" />
                  <path d="M12 2a7 7 0 0 1 7 7c0 2.5-1.5 4.5-3 6-.5.5-1 1.5-1 2H9c0-.5-.5-1.5-1-2-1.5-1.5-3-3.5-3-6a7 7 0 0 1 7-7z" />
                  <path d="M9 17h6" />
                </svg>
              </div>
              <span className="text-[12pt] md:text-[17pt] font-bold text-white text-left">High-Tech &amp; Innovation Grants</span>
            </Link>

            <Link href="/highlights" className="flex items-center gap-3 justify-center py-2">
              <div className="w-[40px] md:w-[60px] flex-shrink-0 text-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-[40px] h-[40px] md:w-[60px] md:h-[60px] text-white">
                  <path d="M3 22V6l4-4h10l4 4v16H3z" />
                  <path d="M7 2v4H3" />
                  <path d="M6 12h12" />
                  <path d="M6 8h6" />
                  <path d="M6 16h8" />
                  <path d="M18 22V10l-3-3" />
                </svg>
              </div>
              <span className="text-[12pt] md:text-[17pt] font-bold text-white text-left">Accounting and Finance Policy</span>
            </Link>

            <Link href="/highlights" className="flex items-center gap-3 justify-center py-2">
              <div className="w-[40px] md:w-[60px] flex-shrink-0 text-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-[40px] h-[40px] md:w-[60px] md:h-[60px] text-white">
                  <path d="M7 11c-2.5 0-5-1-5-3.5S4.5 4 7 4c1.5 0 3 .5 4 1.5" />
                  <path d="M17 11c2.5 0 5-1 5-3.5S19.5 4 17 4c-1.5 0-3 .5-4 1.5" />
                  <path d="M12 5.5v6" />
                  <path d="M7 11l5 5 5-5" />
                  <path d="M4 18h16" />
                  <path d="M6 21h12" />
                </svg>
              </div>
              <span className="text-[12pt] md:text-[17pt] font-bold text-white text-left">Funding and M&amp;A Processes</span>
            </Link>
          </div>
        </div>
      </section>
      <GoldDivider />

      {/* ===== SERVICES SECTION ===== */}
      <section className="bg-white py-8 md:py-[50px] text-center">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h2 className="uppercase text-[18pt] md:text-[25pt] font-bold text-[#252e55] mb-2">
            SERVICES
          </h2>
          <p className="text-[13pt] md:text-[20pt] text-[#252e55] text-center">
            Accounting and financial management services designed to assist
            companies wishing to outsource these functions without compromising
            on dedication.
          </p>
          <GoldDivider />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6 mt-6 md:mt-8">
            <Link href="/services" className="flex items-center gap-3 justify-center py-2">
              <div className="w-[40px] md:w-[60px] flex-shrink-0 text-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#252e55" strokeWidth="1.5" className="w-[40px] h-[40px] md:w-[60px] md:h-[60px]">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <path d="M9 3v18" />
                  <path d="M3 9h18" />
                  <path d="M3 15h6" />
                </svg>
              </div>
              <span className="text-[12pt] md:text-[17pt] font-bold text-[#252e55]">Comprehensive Services</span>
            </Link>

            <Link href="/services" className="flex items-center gap-3 justify-center py-2">
              <div className="w-[40px] md:w-[60px] flex-shrink-0 text-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#252e55" strokeWidth="1.5" className="w-[40px] h-[40px] md:w-[60px] md:h-[60px]">
                  <circle cx="12" cy="7" r="4" />
                  <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
                  <path d="M15 11l2 2 4-4" />
                </svg>
              </div>
              <span className="text-[12pt] md:text-[17pt] font-bold text-[#252e55]">CFO Services</span>
            </Link>

            <Link href="/services" className="flex items-center gap-3 justify-center py-2">
              <div className="w-[40px] md:w-[60px] flex-shrink-0 text-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#252e55" strokeWidth="1.5" className="w-[40px] h-[40px] md:w-[60px] md:h-[60px]">
                  <path d="M3 3v18h18" />
                  <path d="M7 16l4-6 4 4 5-8" />
                </svg>
              </div>
              <span className="text-[12pt] md:text-[17pt] font-bold text-[#252e55]">Controlling Services</span>
            </Link>

            <Link href="/services" className="flex items-center gap-3 justify-center py-2">
              <div className="w-[40px] md:w-[60px] flex-shrink-0 text-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#252e55" strokeWidth="1.5" className="w-[40px] h-[40px] md:w-[60px] md:h-[60px]">
                  <path d="M4 4h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z" />
                  <path d="M8 2v4" />
                  <path d="M7 10h10" />
                  <path d="M7 14h7" />
                  <path d="M7 18h4" />
                </svg>
              </div>
              <span className="text-[12pt] md:text-[17pt] font-bold text-[#252e55]">Bookkeeping Services</span>
            </Link>

            <Link href="/services" className="flex items-center gap-3 justify-center py-2">
              <div className="w-[40px] md:w-[60px] flex-shrink-0 text-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#252e55" strokeWidth="1.5" className="w-[40px] h-[40px] md:w-[60px] md:h-[60px]">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="M12 8v8" />
                  <path d="M9 10h6" />
                  <path d="M9 14h6" />
                </svg>
              </div>
              <span className="text-[12pt] md:text-[17pt] font-bold text-[#252e55]">Payroll Services</span>
            </Link>
          </div>
        </div>
      </section>
      <GoldDivider />

      {/* ===== CTA SECTION ===== */}
      <section className="bg-[#252e55] text-white py-6 md:py-[30px] text-center">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <p className="font-bold text-[16pt] md:text-[25pt] leading-[28px] md:leading-[39px]">
            Committed to each client&apos;s business growth.
          </p>
          <p className="font-bold text-[16pt] md:text-[25pt]">Personally.</p>
          <div className="mt-4 md:mt-6 flex flex-col sm:flex-row gap-4 md:gap-6 justify-center items-center">
            <Link
              href="/who-we-are"
              className="w-full sm:w-auto text-center text-white uppercase font-bold text-[12pt] md:text-[15pt] rounded-[7px] border-2 border-white px-6 py-2 hover:bg-white hover:text-[#252e55] transition"
            >
              Tell me more
            </Link>
            <Link
              href="/contact-us"
              className="w-full sm:w-auto text-center text-white uppercase font-bold text-[12pt] md:text-[15pt] rounded-[7px] border-2 border-white px-6 py-2 hover:bg-white hover:text-[#252e55] transition"
            >
              Contact CO-Finance
            </Link>
          </div>
        </div>
      </section>
      <GoldDivider />

      {/* ===== OUR CLIENTS SECTION ===== */}
      <section className="bg-white py-8 md:py-[50px]">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h2 className="uppercase text-[18pt] md:text-[25pt] font-bold text-center text-[#242e55]">
            OUR CLIENTS
          </h2>
          <GoldDivider />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4 mt-6 md:mt-8">
            {namedClients.map((client) => (
              <div
                key={client}
                className="border border-[#ddd] p-3 md:p-5 flex items-center justify-center text-[#6d6e71] text-xs md:text-sm font-semibold text-center min-h-[60px] md:min-h-[80px]"
              >
                {client}
              </div>
            ))}
            {Array.from({ length: 18 }).map((_, i) => (
              <div
                key={`placeholder-${i}`}
                className="border border-[#ddd] p-3 md:p-5 flex items-center justify-center text-[#6d6e71] text-xs md:text-sm min-h-[60px] md:min-h-[80px]"
              >
                &nbsp;
              </div>
            ))}
          </div>
        </div>
      </section>
      <GoldDivider />

      {/* ===== LET'S TALK / CONTACT SECTION ===== */}
      <section className="bg-white py-8 md:py-[50px]">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h2 className="uppercase text-[18pt] md:text-[25pt] font-bold text-center text-[#242e55]">
            LET&apos;S TALK
          </h2>
          <p className="text-center text-[#6d6e71] mt-2 text-[11pt] md:text-base">
            We&apos;ll get right back to you.
          </p>
          <GoldDivider />

          {submitted ? (
            <div className="text-center mt-8">
              <p className="text-[16pt] md:text-[20pt] text-[#242e55] font-bold">
                Thank you for reaching out!
              </p>
              <p className="text-[#6d6e71] mt-2">
                We&apos;ll get right back to you.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-wrap max-w-4xl mx-auto mt-6 md:mt-8"
            >
              <div className="w-full md:w-1/3 px-2.5 py-2.5">
                <input
                  type="text"
                  placeholder="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border-0 border-b-2 border-[#242e55] text-[11pt] md:text-[12pt] py-2 focus:outline-none bg-transparent"
                />
              </div>
              <div className="w-full md:w-1/3 px-2.5 py-2.5">
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border-0 border-b-2 border-[#242e55] text-[11pt] md:text-[12pt] py-2 focus:outline-none bg-transparent"
                />
              </div>
              <div className="w-full md:w-1/3 px-2.5 py-2.5">
                <input
                  type="tel"
                  placeholder="Phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full border-0 border-b-2 border-[#242e55] text-[11pt] md:text-[12pt] py-2 focus:outline-none bg-transparent"
                />
              </div>
              <div className="w-full mt-4 px-2.5">
                <textarea
                  placeholder="Message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full border-2 border-[#242e55] rounded-[10px] p-2.5 h-[100px] text-[11pt] md:text-[12pt] focus:outline-none resize-none"
                />
              </div>
              <div className="w-full mt-4 px-2.5">
                <button
                  type="submit"
                  className="w-full sm:w-auto bg-[#242e55] text-white rounded-[5px] px-[30px] py-[10px] font-bold text-[12pt] md:text-[13pt] cursor-pointer hover:bg-[#0056b3] transition"
                >
                  Submit
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
