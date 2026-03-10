import GoldDivider from "@/components/GoldDivider";

export default function HighlightsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#252e55] text-white py-10 md:py-[70px] text-center">
        <h1 className="text-[18pt] md:text-[25pt] font-bold uppercase">HIGHLIGHTS</h1>
      </section>

      <div className="w-full">
        {/* Section 1 - Multinational Companies - dark */}
        <section className="bg-[#252e55] text-white pt-8 md:pt-[45px] pb-8 md:pb-[50px]">
          <div className="max-w-6xl mx-auto px-4 md:px-6">
            <div className="flex justify-center mb-4 md:mb-6">
              <svg className="w-12 h-12 md:w-16 md:h-16" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
              </svg>
            </div>
            <div className="border-l-[5px] border-white pl-4 md:pl-5 mb-4 md:mb-6">
              <h2 className="text-[18pt] md:text-[25pt] font-bold">Multinational Companies</h2>
              <p className="text-[12pt] md:text-[17pt] mt-2">CO-Finance offers a full financial services package for multinational businesses operating with branches in Israel. Rest assured that your local activities are compliant with regulations at every stage of your business operations.</p>
            </div>
            <ul className="text-[12pt] md:text-[17pt] pl-6 md:pl-8 list-disc space-y-1 md:space-y-2">
              <li>VAT representation</li>
              <li>Foreign employees in Israel</li>
              <li>Compliance with local laws and regulations</li>
              <li>Financial management, controlling and accounting, bookkeeping and payroll services</li>
              <li>Monthly financial reporting package</li>
              <li>Budget planning and monitoring</li>
              <li>Cash flow projection</li>
              <li>Communication with independent auditor</li>
              <li>Tax services</li>
            </ul>
          </div>
          <div className="mt-6 md:mt-8"><GoldDivider /></div>
        </section>

        {/* Section 2 - High-Tech - white/even */}
        <section className="bg-white text-[#252e55] pt-8 md:pt-[45px] pb-8 md:pb-[50px]">
          <div className="max-w-6xl mx-auto px-4 md:px-6">
            <div className="flex justify-center mb-4 md:mb-6">
              <svg className="w-12 h-12 md:w-16 md:h-16" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z"/>
              </svg>
            </div>
            <div className="border-l-[5px] border-[#252e55] pl-4 md:pl-5 mb-4 md:mb-6">
              <h2 className="text-[18pt] md:text-[25pt] font-bold">High-Tech &amp; Innovation Grants</h2>
              <p className="text-[12pt] md:text-[17pt] mt-2">With government funding in hand, your innovation is on the path to success! Maintaining funding from the Israel Innovation Authority, Horizon 2020, BIRD or other government grants, requires your organization to comply with specific conditions for financial management. CO-Finance accompanies innovators large and small in meeting the budgetary, accounting and reporting standards set out by government funding programs.</p>
            </div>
          </div>
          <div className="mt-6 md:mt-8"><GoldDivider /></div>
        </section>

        {/* Section 3 - Accounting Policy - dark/odd */}
        <section className="bg-[#252e55] text-white pt-8 md:pt-[45px] pb-8 md:pb-[50px]">
          <div className="max-w-6xl mx-auto px-4 md:px-6">
            <div className="flex justify-center mb-4 md:mb-6">
              <svg className="w-12 h-12 md:w-16 md:h-16" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/>
              </svg>
            </div>
            <div className="border-l-[5px] border-white pl-4 md:pl-5 mb-4 md:mb-6">
              <h2 className="text-[18pt] md:text-[25pt] font-bold">Accounting and Finance Policy</h2>
              <p className="text-[12pt] md:text-[17pt] mt-2">Your business success, potential and growth rely on healthy and effective accounting and finance policies. CO-Finance serves as your partner in designing policies that give you a strategic advantage and a strong basis to manage your finances and funds.</p>
            </div>
          </div>
          <div className="mt-6 md:mt-8"><GoldDivider /></div>
        </section>

        {/* Section 4 - Funding & M&A - white/even */}
        <section className="bg-white text-[#252e55] pt-8 md:pt-[45px] pb-8 md:pb-[50px]">
          <div className="max-w-6xl mx-auto px-4 md:px-6">
            <div className="flex justify-center mb-4 md:mb-6">
              <svg className="w-12 h-12 md:w-16 md:h-16" fill="currentColor" viewBox="0 0 24 24">
                <path d="M16.48 10.41c-.39.39-1.04.39-1.43 0l-4.47-4.46-7.05 7.04-.66-.63a3 3 0 010-4.24l4.24-4.24a3 3 0 014.24 0L16.48 9a1 1 0 010 1.41zm2.12 2.12a1 1 0 00-1.41 0l-4.47 4.46-7.05-7.04-.66.63a3 3 0 000 4.24l4.24 4.24a3 3 0 004.24 0l5.11-5.12a1 1 0 000-1.41z"/>
              </svg>
            </div>
            <div className="border-l-[5px] border-[#252e55] pl-4 md:pl-5 mb-4 md:mb-6">
              <h2 className="text-[18pt] md:text-[25pt] font-bold">Funding and M&amp;A Processes</h2>
              <p className="text-[12pt] md:text-[17pt] mt-2">As your company approaches significant milestones through funding rounds, mergers or acquisition, CO-Finance supports you in designing the groundwork and accompanying you through financial due diligence and closing processes. Our competent team will draw up solid financial projections, and apply proven financial models.</p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
