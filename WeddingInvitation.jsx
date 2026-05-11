export default function WeddingInvitation() {
  return (
    <div className="min-h-screen bg-[#efe7df] overflow-hidden relative font-serif flex items-center justify-center p-6">
      {/* Floating Flowers */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-10 left-10 text-4xl animate-bounce opacity-40">🌸</div>
        <div className="absolute top-32 right-12 text-3xl animate-pulse opacity-30">🤍</div>
        <div className="absolute bottom-20 left-16 text-4xl animate-bounce opacity-30">🌷</div>
      </div>

      <div className="max-w-md w-full bg-[#f8f2ec] rounded-[40px] shadow-2xl overflow-hidden border border-[#d8c8bb] animate-fade-in">
        {/* Cover */}
        <div className="relative h-64 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop"
            alt="Wedding"
            className="w-full h-full object-cover scale-105"
          />

          <div className="absolute inset-0 bg-black/35" />

          <div className="absolute bottom-7 left-1/2 -translate-x-1/2 text-center text-white px-4 w-full">
            <p className="tracking-[0.5em] text-xs uppercase">
              Wedding Invitation
            </p>

            <h1 className="text-4xl mt-3 font-light leading-tight">
              Mohamed & Nouran
            </h1>
          </div>
        </div>

        {/* Content */}
        <div className="px-8 py-10 text-center text-[#6e5d52]">
          <p className="uppercase tracking-[0.3em] text-xs mb-5">
            Together With Their Families
          </p>

          <p className="text-lg leading-8">
            Request the pleasure of your presence
            <br />
            at their wedding celebration
          </p>

          {/* Date */}
          <div className="my-8">
            <div className="w-20 h-[1px] bg-[#c7b7aa] mx-auto mb-5" />

            <h2 className="text-3xl font-light">
              11 August 2026
            </h2>

            <p className="mt-4 text-sm tracking-[0.25em] uppercase">
              Save The Date
            </p>

            <div className="w-20 h-[1px] bg-[#c7b7aa] mx-auto mt-5" />
          </div>

          {/* Quote */}
          <div className="mt-8">
            <p className="italic text-xl leading-8 text-[#7b695d]">
              "We are just kids when we fell in love"
            </p>

            <p className="mt-3 text-sm tracking-wide">
              — Our Love Story
            </p>
          </div>

          {/* Countdown */}
          <div className="mt-10 grid grid-cols-4 gap-3 text-center">
            {[
              ['92', 'Days'],
              ['14', 'Hours'],
              ['25', 'Min'],
              ['09', 'Sec']
            ].map((item, i) => (
              <div key={i} className="bg-[#efe3d8] rounded-2xl py-4 shadow-sm">
                <div className="text-2xl">{item[0]}</div>
                <div className="text-xs uppercase tracking-wider mt-1">
                  {item[1]}
                </div>
              </div>
            ))}
          </div>

          {/* Location */}
          <div className="mt-10 bg-[#efe3d8] rounded-3xl p-6 text-center">
            <h3 className="text-2xl mb-3">📍 Wedding Location</h3>

            <p className="leading-7 text-base font-semibold">
              Celina Hall Askar Group
            </p>

            <p className="leading-7 text-sm mt-2">
              Kornish, Maadi, Cairo Governorate
            </p>

            <a
              href="https://maps.app.goo.gl/7SebRSDrNaehvfAT7?g_st=ac"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-5 bg-[#b79d8a] hover:bg-[#a88d79] transition-all text-white px-6 py-3 rounded-full shadow-lg"
            >
              Open Location
            </a>
          </div>

          {/* Message Box */}
          <div className="mt-10 text-left">
            <h3 className="text-center text-2xl mb-5">
              Leave Us A Message 🤍
            </h3>

            <textarea
              placeholder="Write your lovely wishes here..."
              className="w-full h-36 rounded-3xl border border-[#d8c8bb] bg-[#fffdfb] p-5 outline-none resize-none text-[#6e5d52]"
            />

            <button className="w-full mt-5 bg-[#b79d8a] hover:bg-[#a88d79] transition-all text-white py-4 rounded-full shadow-lg tracking-wide">
              Send Message
            </button>
          </div>
        </div>

        {/* Music */}
        <audio autoPlay loop controls className="w-full">
          <source
            src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
            type="audio/mpeg"
          />
        </audio>
      </div>
    </div>
  );
}