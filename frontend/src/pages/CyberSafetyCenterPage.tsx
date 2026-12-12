import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { MainLayout } from '../layouts/MainLayout';
import {
  CYBER_SAFETY_TOPICS,
  TRUSTED_RESOURCES,
  type CyberSafetyTopic,
} from '../utilities/safetyContent';

const TONE_BADGES: Record<CyberSafetyTopic['accentTone'], string> = {
  lavender: 'bg-[#EEF2FF] border-[#E0E7FF]',
  blue: 'bg-[#EFF6FF] border-[#DBEAFE]',
  mint: 'bg-[#F0FDFA] border-[#CCFBF1]',
  pink: 'bg-[#FDF2F8] border-[#FCE7F3]',
};

export function CyberSafetyCenterPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'fake-internship-offers': true,
  });

  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return CYBER_SAFETY_TOPICS;
    return CYBER_SAFETY_TOPICS.filter(
      (topic) =>
        topic.title.toLowerCase().includes(q) ||
        topic.category.toLowerCase().includes(q) ||
        topic.explanation.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const toggleTopic = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const expandAll = () => {
    const next: Record<string, boolean> = {};
    filteredTopics.forEach((t) => {
      next[t.id] = true;
    });
    setExpandedIds(next);
  };

  const collapseAll = () => {
    setExpandedIds({});
  };

  return (
    <MainLayout
      pageTitle="Cyber Safety Center"
      breadcrumbs={[
        { label: 'Resources', to: '/safety' },
        { label: 'Cyber Safety Center' },
      ]}
    >
      <div className="space-y-7">
        {/* Header & Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-[#1E293B]">
              Cyber Safety Center
            </h2>
            <p className="mt-1 text-sm text-[#64748B] leading-relaxed">
              Practical cybersecurity guides tailored for students, fresh graduates, and jobseekers
              navigating internships, scholarships, and early-career offers.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative min-w-[220px] flex-1 sm:flex-initial">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Filter cyber safety topics"
                placeholder="Filter safety topics..."
                className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3.5 py-2 text-sm text-[#1E293B] placeholder:text-slate-400 focus:border-[#6366F1] focus:outline-none focus:ring-2 focus:ring-[#6366F1]/20"
              />
            </div>

            <button
              type="button"
              onClick={expandAll}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-[#334155] hover:bg-[#F1F5F9] transition-colors whitespace-nowrap"
            >
              Expand All
            </button>
            <button
              type="button"
              onClick={collapseAll}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-[#334155] hover:bg-[#F1F5F9] transition-colors whitespace-nowrap"
            >
              Collapse All
            </button>
          </div>
        </div>

        {/* 12 Expandable Topic Cards */}
        <section aria-label="Cybersecurity educational topics">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
            {filteredTopics.map((topic) => {
              const isExpanded = Boolean(expandedIds[topic.id]);
              return (
                <article
                  key={topic.id}
                  className={`rounded-2xl border p-5 transition-all ${TONE_BADGES[topic.accentTone]}`}
                >
                  <button
                    type="button"
                    onClick={() => toggleTopic(topic.id)}
                    aria-expanded={isExpanded}
                    className="w-full flex items-start justify-between gap-3 text-left focus-visible:outline-2 focus-visible:outline-[#6366F1] rounded-lg"
                  >
                    <div>
                      <p className="text-xs font-medium text-[#64748B]">{topic.category}</p>
                      <h3 className="mt-1 text-base font-semibold text-[#1E293B] capitalize">
                        {topic.title}
                      </h3>
                    </div>
                    <span className="mt-1 rounded-lg bg-white/80 p-1.5 text-[#334155] border border-slate-200/70 shrink-0">
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  <p className="mt-2.5 text-sm text-[#334155] leading-relaxed">
                    {topic.explanation}
                  </p>

                  {isExpanded && (
                    <div className="mt-4 pt-4 border-t border-slate-200/80 space-y-4">
                      <div>
                        <p className="text-xs font-semibold text-[#1E293B] flex items-center gap-1.5">
                          <AlertTriangle className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                          <span>Common Warning Signs</span>
                        </p>
                        <ul className="mt-2 space-y-1.5 text-xs sm:text-sm text-[#334155] list-disc pl-5">
                          {topic.warningSigns.map((sign) => (
                            <li key={sign}>{sign}</li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <p className="text-xs font-semibold text-[#1E293B] flex items-center gap-1.5">
                          <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                          <span>Preventive Actions</span>
                        </p>
                        <ul className="mt-2 space-y-1.5 text-xs sm:text-sm text-[#334155] list-disc pl-5">
                          {topic.preventiveActions.map((action) => (
                            <li key={action}>{action}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        {/* Official Public Resource Links */}
        <section className="rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6 space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-[#1E293B]">
              Trusted Official Portals &amp; Advisories
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-[#64748B]">
              External public government resources for verifying jobs, scholarships, and reporting
              cyber incidents. NoticeProof is an independent educational tool and is not officially
              affiliated with these agencies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {TRUSTED_RESOURCES.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-slate-200/90 bg-[#F8FAFC] p-4 hover:border-[#C7D2FE] hover:bg-[#EEF2FF]/40 transition-colors focus-visible:outline-2 focus-visible:outline-[#6366F1]"
              >
                <p className="text-xs text-[#64748B]">{link.category}</p>
                <div className="mt-1 flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-[#1E293B] group-hover:text-[#4F46E5] transition-colors">
                    {link.name}
                  </span>
                  <ExternalLink
                    className="h-4 w-4 text-[#6366F1] shrink-0"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-1.5 text-xs text-[#64748B] leading-relaxed">{link.description}</p>
              </a>
            ))}
          </div>
        </section>
      </div>
    </MainLayout>
  );
}
