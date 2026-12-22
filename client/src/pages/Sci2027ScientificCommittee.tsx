import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import Sci2027Footer from "@/components/Sci2027Footer";
import Sci2027Header from "@/components/Sci2027Header";
import { sci2027Content } from "@/data/sci2027Content";
import { sci2027ScientificCommittee } from "@/data/sci2027ScientificCommittee";

export default function Sci2027ScientificCommittee() {
  const { tracks } = sci2027Content;
  const { title, chairRole, chairMemberId, members } = sci2027ScientificCommittee;
  const chair = members.find((member) => member.id === chairMemberId);

  return (
    <div className="min-h-screen bg-[#fffdf8] text-[#17374f]">
      <Sci2027Header />
      <main>
        <section className="relative overflow-hidden bg-[#063760] text-white">
          <div className="absolute inset-0 sci-network opacity-35" aria-hidden="true" />
          <div className="container relative py-16 md:py-20">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[#f0ca57] transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0ca57] focus-visible:ring-offset-2 focus-visible:ring-offset-[#063760]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to SCI 2027
            </Link>
            <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.7fr)] lg:items-end">
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#f0ca57]">
                  Faculty of Science · Cairo University
                </p>
                <h1 className="mt-4 max-w-4xl break-words font-serif text-5xl font-bold leading-[1.02] tracking-[-0.04em] sm:text-6xl">
                  {title}
                </h1>
              </div>
              {chair && (
                <aside className="min-w-0 border-l-4 border-[#d3a725] bg-white/10 p-6 backdrop-blur-sm">
                  {chair.portrait && (
                    <img
                      src={chair.portrait.url}
                      width={chair.portrait.width}
                      height={chair.portrait.height}
                      alt={chair.portrait.alt}
                      loading="eager"
                      className="mb-4 h-24 w-24 rounded-full border border-[#d3a725] bg-[#f7f2e7] object-contain sm:h-28 sm:w-28"
                    />
                  )}
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#f0ca57]">{chairRole}</p>
                  <p className="mt-4 break-words font-serif text-2xl font-bold leading-tight">{chair.name}</p>
                  <p className="mt-3 break-words text-sm leading-6 text-[#d8e5eb]">{chair.expertise}</p>
                  <a
                    href={`#scientific-member-${chair.id}`}
                    className="mt-5 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.1em] text-[#f0ca57] transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0ca57] focus-visible:ring-offset-2 focus-visible:ring-offset-[#063760]"
                  >
                    View committee profile <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </aside>
              )}
            </div>
          </div>
        </section>

        <section className="border-b border-[#063760]/10 bg-[#f7f2e7] py-14 md:py-18">
          <div className="container">
            <div className="flex flex-wrap gap-3" aria-label="Scientific Committee tracks">
              {tracks.map((track) => (
                <a
                  key={track.number}
                  href={`#scientific-track-${track.number}`}
                  className="rounded-full border border-[#063760]/15 bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-[0.1em] text-[#063760] transition hover:border-[#d3a725] hover:text-[#ad8618] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#063760] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f7f2e7]"
                >
                  Track {track.number}
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28">
          <div className="container space-y-20 md:space-y-24">
            {tracks.map((track) => {
              const trackMembers = members.filter((member) => member.track === track.number);

              return (
                <section
                  key={track.number}
                  id={`scientific-track-${track.number}`}
                  aria-labelledby={`scientific-track-${track.number}-title`}
                  className="scroll-mt-28"
                >
                  <div className="max-w-3xl">
                    <p className="sci-eyebrow">Track {track.number}</p>
                    <h2
                      id={`scientific-track-${track.number}-title`}
                      className="mt-4 break-words font-serif text-4xl font-bold leading-[1.04] tracking-[-0.035em] text-[#063760] sm:text-5xl"
                    >
                      {track.en}
                    </h2>
                  </div>
                  <div className="mt-10 grid min-w-0 gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {trackMembers.map((member) => {
                      const isChair = member.id === chairMemberId;
                      const memberTitleId = `scientific-member-${member.id}-name`;

                      return (
                        <article
                          key={member.id}
                          id={`scientific-member-${member.id}`}
                          aria-labelledby={memberTitleId}
                          className="min-w-0 overflow-hidden break-words border border-[#063760]/10 bg-white shadow-sm scroll-mt-28"
                        >
                          <div className="border-t-4 border-[#d3a725] p-5 sm:p-6">
                            {member.portrait && (
                              <img
                                src={member.portrait.url}
                                width={member.portrait.width}
                                height={member.portrait.height}
                                alt={member.portrait.alt}
                                loading="lazy"
                                className="mb-4 h-24 w-24 rounded-full border border-[#d3a725] bg-[#f7f2e7] object-contain"
                              />
                            )}
                            {isChair && (
                              <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#ad8618]">{chairRole}</p>
                            )}
                            <h3 id={memberTitleId} className="mt-1 break-words font-serif text-xl font-bold leading-tight text-[#063760]">
                              {member.name}
                            </h3>
                            <p className="mt-3 break-words text-xs font-extrabold uppercase tracking-[0.12em] leading-5 text-[#0d638b]">
                              {member.department}
                            </p>
                            {member.expertise && (
                              <p className="mt-3 break-words text-sm leading-6 text-[#617986]">{member.expertise}</p>
                            )}
                            {member.additionalRole && (
                              <p className="mt-4 border-t border-[#063760]/10 pt-3 break-words text-xs font-semibold leading-5 text-[#456374]">
                                {member.additionalRole}
                              </p>
                            )}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        </section>
      </main>
      <Sci2027Footer />
    </div>
  );
}
