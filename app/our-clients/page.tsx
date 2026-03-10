const namedClients = [
  "Babylon", "Bee.io", "BlueTree", "CanNegev", "CDM", "Dreamers",
  "Ella Therapeutics", "FOODTECH Millennium", "Fresh Start", "Pigmentum",
  "GreenOnyx", "PMEC", "Scentech Medical", "Valiber", "Amphenol Bar-Tech",
];

export default function OurClientsPage() {
  return (
    <>
      <section className="bg-[#252e55] text-white py-10 md:py-[70px] text-center">
        <h1 className="text-[18pt] md:text-[25pt] font-bold uppercase">OUR CLIENTS</h1>
      </section>

      <section className="py-12 md:py-[100px] px-4 md:px-6">
        <div className="max-w-6xl mx-auto flex flex-wrap">
          {namedClients.map((name) => (
            <div
              key={name}
              className="w-[48%] sm:w-[31%] md:w-[23%] m-[1%] border border-[#ddd] p-3 md:p-5 flex items-center justify-center min-h-[60px] md:min-h-[80px]"
            >
              <span className="text-[#6d6e71] text-xs md:text-sm font-bold text-center">{name}</span>
            </div>
          ))}
          {Array.from({ length: 18 }).map((_, i) => (
            <div
              key={`placeholder-${i}`}
              className="w-[48%] sm:w-[31%] md:w-[23%] m-[1%] border border-[#ddd] p-3 md:p-5 flex items-center justify-center min-h-[60px] md:min-h-[80px]"
            >
              <span className="text-[#ddd] text-xs text-center">Client Logo</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
