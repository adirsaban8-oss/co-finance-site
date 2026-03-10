import GoldDivider from "@/components/GoldDivider";

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#252e55] text-white py-10 md:py-[70px] text-center">
        <h1 className="text-[18pt] md:text-[25pt] font-bold uppercase">Services</h1>
      </section>

      <div className="w-full">
        {/* Section 1 - Comprehensive - dark */}
        <section className="bg-[#252e55] text-white pt-8 md:pt-[45px] pb-8 md:pb-[50px]">
          <div className="max-w-6xl mx-auto px-4 md:px-6">
            <div className="border-l-[5px] border-white pl-4 md:pl-5 mb-4 md:mb-6">
              <h2 className="text-[18pt] md:text-[25pt] font-bold">Comprehensive Services</h2>
              <p className="text-[12pt] md:text-[17pt] mt-2">We customize a blend of financial services for:</p>
            </div>
            <ul className="text-[12pt] md:text-[17pt] pl-6 md:pl-8 list-disc space-y-1 md:space-y-2">
              <li>Startup and incubator companies, from seed phase to maturity</li>
              <li>Multinational companies and local branches</li>
              <li>Publicly traded companies</li>
              <li>Industrial, commercial and retail businesses</li>
            </ul>
          </div>
          <div className="mt-6 md:mt-8"><GoldDivider /></div>
        </section>

        {/* Section 2 - CFO - white/even */}
        <section className="bg-white text-[#252e55] pt-8 md:pt-[45px] pb-8 md:pb-[50px]">
          <div className="max-w-6xl mx-auto px-4 md:px-6">
            <div className="border-l-[5px] border-[#252e55] pl-4 md:pl-5 mb-4 md:mb-6">
              <h2 className="text-[18pt] md:text-[25pt] font-bold">CFO Services</h2>
              <p className="text-[12pt] md:text-[17pt] mt-2">The CFO serves as a global executive managing your organization&apos;s financial strategy, responsibilities and actions.</p>
            </div>
            <ul className="text-[12pt] md:text-[17pt] pl-6 md:pl-8 list-disc space-y-1 md:space-y-2">
              <li>Financial relationship management: cultivating and nurturing bank and financer relationships</li>
              <li>Business and revenue modeling</li>
              <li>Capital market transactions</li>
              <li>Financial due diligence</li>
              <li>Involvement in tax planning</li>
              <li>Insurance coverage maintenance</li>
              <li>Company budget planning</li>
              <li>Financial planning and analysis</li>
              <li>Employee stock ownership plans, incentive plans and sales commissions</li>
              <li>Cap table management</li>
              <li>Participation in management and board meetings</li>
              <li>M&amp;A financial evaluation</li>
              <li>Establishing offshore subsidiaries: banking and financial processes</li>
              <li>Financial/commercial contract terms</li>
            </ul>
          </div>
          <div className="mt-6 md:mt-8"><GoldDivider /></div>
        </section>

        {/* Section 3 - Controlling - dark */}
        <section className="bg-[#252e55] text-white pt-8 md:pt-[45px] pb-8 md:pb-[50px]">
          <div className="max-w-6xl mx-auto px-4 md:px-6">
            <div className="border-l-[5px] border-white pl-4 md:pl-5 mb-4 md:mb-6">
              <h2 className="text-[18pt] md:text-[25pt] font-bold">Controlling Services</h2>
              <p className="text-[12pt] md:text-[17pt] mt-2">Our team brings your business extensive experience in corporate accounting and financial reporting functions. With CO-Finance&apos;s competence in controlling strategies, we are able to support end-to-end financial services, ensuring that your operations are running effectively and efficiently.</p>
            </div>
            <ul className="text-[12pt] md:text-[17pt] pl-6 md:pl-8 list-disc space-y-1 md:space-y-2">
              <li>Monthly, quarterly and annual reports (balance sheet, P&amp;L, cash flow analysis) and financial statements</li>
              <li>Annual tax reporting and filing</li>
              <li>Budget monitoring</li>
              <li>Israeli Innovation Authority / Horizon 2020 / BIRD financial management</li>
              <li>Purchasing cycles and billing processes</li>
              <li>Board presentations and reports to management and shareholders</li>
              <li>Internal guidelines for financial processes and administration</li>
              <li>SOX compliance</li>
            </ul>
          </div>
          <div className="mt-6 md:mt-8"><GoldDivider /></div>
        </section>

        {/* Section 4 - Bookkeeping - white/even */}
        <section className="bg-white text-[#252e55] pt-8 md:pt-[45px] pb-8 md:pb-[50px]">
          <div className="max-w-6xl mx-auto px-4 md:px-6">
            <div className="border-l-[5px] border-[#252e55] pl-4 md:pl-5 mb-4 md:mb-6">
              <h2 className="text-[18pt] md:text-[25pt] font-bold">Bookkeeping Services</h2>
              <p className="text-[12pt] md:text-[17pt] mt-2">We provide full-scope bookkeeping services, utilizing best practices and advanced methods for day-to-day and periodic processes, ensuring you always have an accurate grasp on your financial situation.</p>
            </div>
            <ul className="text-[12pt] md:text-[17pt] pl-6 md:pl-8 list-disc space-y-1 md:space-y-2">
              <li>Tracking and recording purchase orders, invoices, payments and receipts</li>
              <li>Credit card and bank reconciliation</li>
              <li>Reconciliation of accounts receivable and accounts payable</li>
              <li>VAT returns, preparation and submission</li>
              <li>Monthly reporting to tax authorities</li>
              <li>Managing accounts payable: preparation and execution of supplier payments</li>
            </ul>
          </div>
          <div className="mt-6 md:mt-8"><GoldDivider /></div>
        </section>

        {/* Section 5 - Payroll - dark */}
        <section className="bg-[#252e55] text-white pt-8 md:pt-[45px] pb-8 md:pb-[50px]">
          <div className="max-w-6xl mx-auto px-4 md:px-6">
            <div className="border-l-[5px] border-white pl-4 md:pl-5 mb-4 md:mb-6">
              <h2 className="text-[18pt] md:text-[25pt] font-bold">Payroll Services</h2>
              <p className="text-[12pt] md:text-[17pt] mt-2">CO-Finance&apos;s fully confidential payroll services are consistently up-to-date on legal and statutory requirements ensuring that your employees&apos; compensation is provided for according to regulations and beneficial compensation agreements.</p>
            </div>
            <ul className="text-[12pt] md:text-[17pt] pl-6 md:pl-8 list-disc space-y-1 md:space-y-2">
              <li>Personnel cost analysis and planning</li>
              <li>Strategic pay planning</li>
              <li>Pensions, savings and benefits schemes</li>
              <li>Designing and managing incentive compensation programs</li>
              <li>Payroll processing</li>
              <li>Social security, insurance, tax deductions</li>
            </ul>
          </div>
        </section>
      </div>
    </>
  );
}
