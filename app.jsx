export default function CyberBusinessPortfolio() {
  const milestones = [
    {
      title: "IBM Cybersecurity Certification",
      period: "Achievement",
      description:
        "Earned an IBM cybersecurity certification demonstrating foundational knowledge in cyber defense, security principles, and professional development in the cybersecurity field.",
    },
    {
      title: "Cybersecurity Foundations",
      period: "Starting Point",
      description:
        "Built a strong base in digital safety, online risk awareness, and core cybersecurity principles.",
    },
    {
      title: "Hands-On Learning",
      period: "Growth Phase",
      description:
        "Expanded into practical cyber work through labs, tools, research, and structured self-development.",
    },
    {
      title: "Professional Positioning",
      period: "Current Focus",
      description:
        "Turning cyber progress into a personal brand, business portfolio, and professional online presence.",
    },
  ];

  const recordings = [
    {
      title: "Motivation Audio",
      description:
        "A personal motivation recording that shares my mindset, ambition, and drive in tech and cybersecurity.",
      src: "/InFusion on Long.m4a",
    },
    {
      title: "Cyber Journey Story",
      description:
        "A recording sharing my progress, focus areas, and goals in cyber.",
      src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    },
  ];

  const gallery = [
    {
      title: "Professional Portrait",
      subtitle: "Replace with your best business headshot.",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Work & Growth",
      subtitle: "Use an image that represents your cyber study or workspace.",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Cyber Progress",
      subtitle: "Show achievements, certifications, labs, or project snapshots.",
      image:
        "https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&w=1200&q=80",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.18),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(59,130,246,0.14),transparent_28%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-2 md:px-10 lg:px-12 lg:py-24">
          <div className="flex flex-col justify-center">
            <div className="mb-4 inline-flex w-fit items-center rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1 text-sm tracking-wide text-cyan-200">
              BSc IT Student • Cybersecurity Brand
            </div>
            <h1 className="max-w-2xl text-4xl font-bold leading-tight md:text-6xl">
              Tebo
              <span className="block bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
                Cybersecurity Portfolio
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-300 md:text-lg">
              A polished online portfolio designed to present my student profile,
              cybersecurity progress, personal story, and professional links in
              one strong digital presence.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#about"
                className="rounded-2xl bg-cyan-400 px-5 py-3 font-semibold text-slate-950 shadow-lg transition hover:scale-[1.02]"
              >
                Explore Portfolio
              </a>
              <a
                href="https://www.linkedin.com/in/tebogo-van-rooyen-15a9973a3"
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl border border-white/15 bg-white/5 px-5 py-3 font-semibold text-white backdrop-blur transition hover:bg-white/10"
              >
                LinkedIn Profile
              </a>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2 overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-3 shadow-2xl backdrop-blur">
              <img
                src={gallery[0].image}
                alt={gallery[0].title}
                className="h-80 w-full rounded-2xl object-cover"
              />
              <div className="p-4">
                <h2 className="text-xl font-semibold">{gallery[0].title}</h2>
                <p className="mt-1 text-sm text-slate-300">{gallery[0].subtitle}</p>
              </div>
            </div>
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-3 backdrop-blur">
              <img
                src={gallery[1].image}
                alt={gallery[1].title}
                className="h-48 w-full rounded-2xl object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold">{gallery[1].title}</h3>
                <p className="mt-1 text-sm text-slate-300">{gallery[1].subtitle}</p>
              </div>
            </div>
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-3 backdrop-blur">
              <img
                src={gallery[2].image}
                alt={gallery[2].title}
                className="h-48 w-full rounded-2xl object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold">{gallery[2].title}</h3>
                <p className="mt-1 text-sm text-slate-300">{gallery[2].subtitle}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl">
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">About</p>
            <h2 className="mt-3 text-3xl font-bold">Professional Identity</h2>
            <p className="mt-4 leading-7 text-slate-300">
              I am Tebo, currently studying BSc IT at Richfield, while building a
              focused professional presence around cybersecurity, digital growth,
              and future-ready business opportunities. This portfolio highlights
              who I am, what I am building, and how my cyber journey continues to evolve.
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl lg:col-span-2">
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">Highlights</p>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
                <div className="text-3xl font-bold text-cyan-300">01</div>
                <p className="mt-3 font-semibold">Cyber Growth</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  A clear timeline of progress, learning, and personal development in cyber.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
                <div className="text-3xl font-bold text-cyan-300">02</div>
                <p className="mt-3 font-semibold">Business Presence</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  A polished presentation suitable for recruiters, clients, and partners.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
                <div className="text-3xl font-bold text-cyan-300">03</div>
                <p className="mt-3 font-semibold">Professional Links</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Space for LinkedIn, contact details, and your broader personal brand.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-4 md:px-10 lg:px-12">
        <div className="rounded-[2rem] border border-cyan-400/20 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 p-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">Professional Link</p>
              <h2 className="mt-2 text-2xl font-bold">LinkedIn & Brand Presence</h2>
              <p className="mt-2 max-w-2xl text-slate-300">
                Connect your verified professional identity here so visitors can
                view your experience, network, and business credibility.
              </p>
            </div>
            <a
              href="https://www.linkedin.com/in/tebogo-van-rooyen-15a9973a3"
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border border-cyan-300/30 bg-cyan-400 px-5 py-3 font-semibold text-slate-950 shadow-lg transition hover:scale-[1.02]"
            >
              Open LinkedIn
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-12">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">Journey</p>
          <h2 className="mt-3 text-3xl font-bold">My Progress in Cyber</h2>
          <p className="mt-3 max-w-3xl text-slate-300">
            This section turns your cybersecurity development into a visual story
            that shows growth, discipline, and direction.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {milestones.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg transition hover:-translate-y-1"
            >
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">
                {item.period}
              </p>
              <h3 className="mt-3 text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 leading-7 text-slate-300">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-4 md:px-10 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl">
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">Image Story</p>
            <h2 className="mt-3 text-3xl font-bold">Photos That Show Your Brand</h2>
            <p className="mt-4 leading-7 text-slate-300">
              Replace the sample images with your own headshots, workspace photos,
              event appearances, certificates, screenshots, or progress visuals
              to make the site truly yours.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {gallery.map((item) => (
                <div
                  key={item.title}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900/70"
                >
                  <img src={item.image} alt={item.title} className="h-36 w-full object-cover" />
                  <div className="p-4">
                    <p className="font-semibold">{item.title}</p>
                    <p className="mt-1 text-sm text-slate-300">{item.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl">
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">Audio Recordings</p>
            <h2 className="mt-3 text-3xl font-bold">Voice, Story, and Presence</h2>
            <p className="mt-4 leading-7 text-slate-300">
              Include audio clips to introduce yourself, explain your cyber
              journey, or speak directly to potential clients and collaborators.
            </p>
            <div className="mt-6 space-y-5">
              {recordings.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-slate-900/70 p-5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold">{item.title}</h3>
                      <p className="mt-1 text-sm text-slate-300">{item.description}</p>
                    </div>
                    <div className="rounded-full border border-cyan-300/30 px-3 py-1 text-xs text-cyan-200">
                      Audio
                    </div>
                  </div>
                  <audio className="mt-4 w-full" controls>
                    <source src={item.src} type="audio/mpeg" />
                    Your browser does not support the audio element.
                  </audio>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-12">
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl">
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">Contact</p>
              <h2 className="mt-3 text-3xl font-bold">Let’s Build Something Professional</h2>
              <p className="mt-4 leading-7 text-slate-300">
                Use this final section for business contact, partnership opportunities,
                collaboration requests, or recruiter outreach.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
                <p className="text-sm text-slate-400">Email</p>
                <p className="mt-2 font-semibold">t3bzafx@icloud.com</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
                <p className="text-sm text-slate-400">LinkedIn</p>
                <p className="mt-2 font-semibold">
                  www.linkedin.com/in/tebogo-van-rooyen-15a9973a3
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-5 sm:col-span-2">
                <p className="text-sm text-slate-400">Brand Statement</p>
                <p className="mt-2 leading-7 text-slate-300">
                  Cyber-focused. Business-minded. Growth-driven. Building a trusted
                  digital identity with skill, discipline, and professionalism.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
