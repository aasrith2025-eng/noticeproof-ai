import { useMemo, useState } from 'react';
import { Calendar, Eye, History, ScanSearch, Search, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EmptyState } from '../components/EmptyState';
import { RiskBadge } from '../components/RiskBadge';
import { useToast } from '../hooks/useToast';
import { MainLayout } from '../layouts/MainLayout';
import type { AnalysisHistory, OpportunityType, RiskLevel } from '../types';
import { formatShortDate } from '../utilities/formatters';

const TYPE_OPTIONS: Array<'All' | OpportunityType> = [
  'All',
  'Internship',
  'Job',
  'Scholarship',
  'Training programme',
  'Certification course',
  'Other',
];

const RISK_OPTIONS: Array<'All' | RiskLevel> = [
  'All',
  'Low Risk',
  'Medium Risk',
  'High Risk',
  'Insufficient Evidence',
];

export function AnalysisHistoryPage() {
  const { showToast } = useToast();

  // Empty dataset by default: do not fabricate previous analyses
  const [records] = useState<AnalysisHistory[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<'All' | OpportunityType>('All');
  const [riskFilter, setRiskFilter] = useState<'All' | RiskLevel>('All');
  const [dateFilter, setDateFilter] = useState('');

  const filteredRecords = useMemo(() => {
    return records.filter((item) => {
      const matchesQuery =
        !searchQuery.trim() ||
        item.opportunityName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.organization.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = typeFilter === 'All' || item.opportunityType === typeFilter;
      const matchesRisk = riskFilter === 'All' || item.riskLevel === riskFilter;
      const matchesDate = !dateFilter || item.analyzedAt.startsWith(dateFilter);
      return matchesQuery && matchesType && matchesRisk && matchesDate;
    });
  }, [records, searchQuery, typeFilter, riskFilter, dateFilter]);

  const resetFilters = () => {
    setSearchQuery('');
    setTypeFilter('All');
    setRiskFilter('All');
    setDateFilter('');
  };

  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    typeFilter !== 'All' ||
    riskFilter !== 'All' ||
    Boolean(dateFilter);

  return (
    <MainLayout
      pageTitle="Analysis History"
      breadcrumbs={[
        { label: 'Workspace', to: '/dashboard' },
        { label: 'Analysis History' },
      ]}
    >
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#1E293B]">Analysis History</h2>
            <p className="mt-1 text-sm text-[#64748B]">
              Review previously analyzed opportunities and verification statuses once history storage
              is connected.
            </p>
          </div>
          <Link
            to="/scan"
            className="inline-flex items-center gap-2 rounded-xl bg-[#6366F1] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#4F46E5] transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
          >
            <ScanSearch className="h-4 w-4" aria-hidden="true" />
            <span>Scan Opportunity</span>
          </Link>
        </div>

        {/* Search & Filter Toolbar */}
        <section
          aria-label="Filter analysis history"
          className="rounded-2xl bg-white border border-slate-200/90 p-4 sm:p-5 space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {/* Search Bar */}
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search opportunities or organizations"
                placeholder="Search opportunity or org..."
                className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] pl-10 pr-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-slate-400 focus:border-[#6366F1] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6366F1]/20"
              />
            </div>

            {/* Opportunity Type Filter */}
            <select
              aria-label="Filter by opportunity type"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as 'All' | OpportunityType)}
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#1E293B] focus:border-[#6366F1] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6366F1]/20"
            >
              {TYPE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt === 'All' ? 'All Opportunity Types' : opt}
                </option>
              ))}
            </select>

            {/* Risk Level Filter */}
            <select
              aria-label="Filter by risk level"
              value={riskFilter}
              onChange={(e) => setRiskFilter(e.target.value as 'All' | RiskLevel)}
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#1E293B] focus:border-[#6366F1] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6366F1]/20"
            >
              {RISK_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt === 'All' ? 'All Risk Levels' : opt}
                </option>
              ))}
            </select>

            {/* Date Filter */}
            <div className="relative">
              <Calendar
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]"
                aria-hidden="true"
              />
              <input
                type="date"
                aria-label="Filter by analysis date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] pl-10 pr-3.5 py-2.5 text-sm text-[#1E293B] focus:border-[#6366F1] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6366F1]/20"
              />
            </div>
          </div>

          {hasActiveFilters && (
            <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
              <span className="text-[#64748B] np-tabular">
                Showing {filteredRecords.length} matching records
              </span>
              <button
                type="button"
                onClick={resetFilters}
                className="font-semibold text-[#6366F1] hover:text-[#4F46E5] transition-colors"
              >
                Reset Filters
              </button>
            </div>
          )}
        </section>

        {/* Data View: Desktop Table + Mobile Cards + Honest Empty State */}
        {filteredRecords.length === 0 ? (
          <div className="rounded-2xl bg-white border border-slate-200/90 p-6">
            <EmptyState
              icon={History}
              title={
                hasActiveFilters
                  ? 'No analysis records match your filters'
                  : 'No analysis history saved yet'
              }
              description={
                hasActiveFilters
                  ? 'Try clearing your search or filter selections.'
                  : 'This frontend prototype intentionally starts with an empty history table rather than fabricating past reports. Connect GET /api/history and DELETE /api/history/:id to populate user records.'
              }
              action={
                hasActiveFilters ? (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="rounded-xl bg-[#6366F1] px-4 py-2 text-xs font-semibold text-white hover:bg-[#4F46E5] transition-colors"
                  >
                    Clear Filters
                  </button>
                ) : (
                  <Link
                    to="/scan"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#6366F1] px-4 py-2 text-xs font-semibold text-white hover:bg-[#4F46E5] transition-colors"
                  >
                    <ScanSearch className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open Scanner</span>
                  </Link>
                )
              }
              secondaryAction={
                !hasActiveFilters ? (
                  <Link
                    to="/results?sample=true"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-[#334155] hover:bg-[#F1F5F9] transition-colors"
                  >
                    <Eye className="h-3.5 w-3.5 text-[#6366F1]" aria-hidden="true" />
                    <span>Inspect Sample Report Layout</span>
                  </Link>
                ) : undefined
              }
            />
          </div>
        ) : (
          <div className="space-y-4">
            {/* Desktop Table */}
            <div className="hidden md:block rounded-2xl bg-white border border-slate-200/90 overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-[#F8FAFC] text-xs font-semibold text-[#64748B]">
                    <th className="py-3.5 px-4">Opportunity Name</th>
                    <th className="py-3.5 px-4">Organization</th>
                    <th className="py-3.5 px-4">Type</th>
                    <th className="py-3.5 px-4">Analysis Date</th>
                    <th className="py-3.5 px-4">Risk Level</th>
                    <th className="py-3.5 px-4">Verification Status</th>
                    <th className="py-3.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {filteredRecords.map((record) => (
                    <tr key={record.id} className="hover:bg-[#F8FAFC]/80 transition-colors">
                      <td className="py-3.5 px-4 font-medium text-[#1E293B]">
                        {record.opportunityName}
                      </td>
                      <td className="py-3.5 px-4 text-[#334155]">{record.organization}</td>
                      <td className="py-3.5 px-4 text-[#64748B]">{record.opportunityType}</td>
                      <td className="py-3.5 px-4 text-[#64748B] np-tabular">
                        {formatShortDate(record.analyzedAt)}
                      </td>
                      <td className="py-3.5 px-4">
                        <RiskBadge level={record.riskLevel} />
                      </td>
                      <td className="py-3.5 px-4 text-[#334155]">{record.verificationStatus}</td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              showToast({
                                title: 'Backend integration pending',
                                description: 'GET /api/history/:id will load saved reports.',
                                variant: 'info',
                              })
                            }
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-[#1E293B] hover:bg-[#F1F5F9]"
                          >
                            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>View</span>
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              showToast({
                                title: 'Backend integration pending',
                                description: 'DELETE /api/history/:id will remove saved records.',
                                variant: 'warning',
                              })
                            }
                            className="inline-flex items-center gap-1 rounded-lg border border-rose-200 px-2.5 py-1.5 text-xs font-medium text-rose-700 hover:bg-rose-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="grid grid-cols-1 gap-3 md:hidden">
              {filteredRecords.map((record) => (
                <article
                  key={record.id}
                  className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-semibold text-[#1E293B]">
                        {record.opportunityName}
                      </h3>
                      <p className="text-xs text-[#64748B]">
                        {record.organization} · {record.opportunityType}
                      </p>
                    </div>
                    <RiskBadge level={record.riskLevel} />
                  </div>
                  <div className="flex items-center justify-between text-xs text-[#64748B] pt-2 border-t border-slate-100">
                    <span className="np-tabular">{formatShortDate(record.analyzedAt)}</span>
                    <span>{record.verificationStatus}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Pagination-ready Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white border border-slate-200/90 px-4 py-3 text-xs text-[#64748B]">
          <span className="np-tabular">
            Showing {filteredRecords.length} of {records.length} records
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled
              className="rounded-lg border border-slate-200 px-3 py-1.5 font-medium text-slate-400 cursor-not-allowed"
            >
              Previous
            </button>
            <span className="px-2 font-medium text-[#1E293B] np-tabular">Page 1 of 1</span>
            <button
              type="button"
              disabled
              className="rounded-lg border border-slate-200 px-3 py-1.5 font-medium text-slate-400 cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
