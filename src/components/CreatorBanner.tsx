import { FadeInOnScroll } from "./FadeInOnScroll";

export function CreatorBanner() {
  return (
    <section className="bg-black py-24 px-4">
      <FadeInOnScroll>
        <div className="max-w-[980px] mx-auto overflow-hidden rounded-[2rem] border border-white/[0.08] bg-gradient-to-br from-[#1c1c1e] via-[#111113] to-[#0a0a0a] shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
          <div className="flex flex-col md:flex-row items-center gap-10 p-10 lg:p-14">
            <div className="flex-1">
              <h2 className="text-[28px] lg:text-[40px] font-semibold tracking-[-0.015em] text-white mb-4 leading-tight">
                Apple Creator Studio.<br/>A suite deal for any creator.
              </h2>
              <p className="text-[17px] text-[#86868b] font-medium mb-6 leading-[1.47]">
                Final Cut Pro is part of Apple Creator Studio, the essential collection of creative apps that includes Logic Pro, Pixelmator Pro and more.
              </p>
              <div className="flex items-center gap-5">
                <button className="bg-white text-black px-5 py-2 rounded-full text-sm font-semibold hover:bg-[#f5f5f7] active:scale-[0.98] transition-all cursor-pointer">
                  Try it free
                </button>
                <a href="#" className="text-apple-link text-sm font-medium hover:underline">
                  Learn more &gt;
                </a>
              </div>
            </div>
            <div className="flex-1 w-full flex justify-center">
              {/* App icon grid */}
              <div className="grid grid-cols-3 gap-4 w-fit">
                {[
                  { name: "Final Cut Pro", colors: "from-[#9b59b6] to-[#6c3483]", icon: "M3 9h18v11H3zM3 9l2-5 4 1-2 4m2-3 4 1-2 3m2-3 4 1-2 3" },
                  { name: "Logic Pro", colors: "from-[#2c3e50] to-[#3498db]", icon: "M4 10v4M8 6v12M12 3v18M16 7v10M20 10v4" },
                  { name: "Pixelmator", colors: "from-[#e74c3c] to-[#c0392b]", icon: "M14 4l6 6L9 21H3v-6zM12 6l6 6" },
                  { name: "Motion", colors: "from-[#8e44ad] to-[#6c3483]", icon: "M12 3l9 9-9 9-9-9zM12 8l4 4-4 4-4-4z" },
                  { name: "Compressor", colors: "from-[#27ae60] to-[#1e8449]", icon: "M12 3v6m-3-3 3 3 3-3M12 21v-6m-3 3 3-3 3 3M4 12h16" },
                  { name: "MainStage", colors: "from-[#2980b9] to-[#1a5276]", icon: "M3 5h18v14H3zM9 5v14M15 5v14M9 5v8M15 5v8" },
                ].map((app) => (
                  <div key={app.name} className="group flex flex-col items-center gap-2">
                    <div className={`w-16 h-16 rounded-[14px] bg-gradient-to-br ${app.colors} shadow-lg group-hover:scale-110 transition-transform duration-300 flex items-center justify-center`}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7 opacity-90" aria-hidden="true">
                        <path d={app.icon} />
                      </svg>
                    </div>
                    <span className="text-[11px] text-[#86868b] font-medium">{app.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </FadeInOnScroll>
    </section>
  );
}
