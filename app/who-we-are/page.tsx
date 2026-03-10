import GoldDivider from "@/components/GoldDivider";

export default function WhoWeArePage() {
  return (
    <>
      <section className="bg-[#252e55] text-white py-10 md:py-[70px] text-center">
        <h1 className="text-[18pt] md:text-[25pt] font-bold uppercase">Who We Are</h1>
      </section>

      <section className="py-8 md:py-[50px] px-4 md:px-6 text-[11pt] md:text-[13pt]">
        <div className="max-w-5xl mx-auto text-[#242e55] leading-relaxed space-y-4">
          <p>CO-Finance provides an extensive range of expert financial management services for international, multinational and public companies, startups and VCs engaged in diverse industries and business sectors. We offer a wide range of CFO, controlling and accounting, bookkeeping, and payroll services, all customized to meet your evolving needs.</p>
          <p>Our clients enjoy the advantages of a long-term relationship with CO-Finance, built on trust in our expertise and commitment to each client&apos;s business growth.</p>
        </div>
      </section>

      <GoldDivider />

      <section className="py-8 md:py-[50px] px-4 md:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="border-l-[5px] border-[#252e55] pl-4 md:pl-5">
            <h2 className="text-[18pt] md:text-[25pt] font-bold text-[#252e55]">Oren Attiya, CPA</h2>
            <p className="text-[13pt] md:text-[17pt] font-bold text-[#c7a008] mt-1">CO-Finance Founder and CEO</p>
          </div>
          <p className="text-[#242e55] mt-4 md:mt-6 leading-relaxed text-[11pt] md:text-[13pt]">
            Oren manages CO-Finance with a solid commitment to the customer&apos;s financial growth, to building trusting relationships, ensuring availability and time-sensitive service, and providing professional guidance. He has vast experience in financial management, budgeting and controlling, cash flow management, financial infrastructure development, accounting reporting, and taxation. Before founding CO-Finance, Oren served as Audit Manager at PwC Israel, where he provided services to public, private, and international companies; and as CFO for Israel branches of global companies and for high tech startups. Oren has specialized in accompanying public companies listed on the Tel-Aviv Stock Exchange (TASE), financial management, controlling and accounting, SOX compliance, and internal controls.
          </p>
        </div>
      </section>
    </>
  );
}
