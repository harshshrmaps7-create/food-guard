import { useMemo, useState } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import {
  DISEASE_LIST,
  type CropId,
  type DiseaseInfo,
  type RiskLevel,
  type SymptomId,
} from '../data/fieldData';
import { DiseaseImage } from './DiseaseImage';

interface DiseaseGuideViewProps {
  onInspectInIdentifier: (crop: CropId, symptom: SymptomId) => void;
}

type RiskFilter = 'All' | RiskLevel;
const RISK_FILTERS: RiskFilter[] = ['All', 'Spreads Fast', 'High Risk', 'Medium Risk'];

export function DiseaseGuideView({ onInspectInIdentifier }: DiseaseGuideViewProps) {
  const [riskFilter, setRiskFilter] = useState<RiskFilter>('All');
  const [query, setQuery] = useState('');
  const [selectedDisease, setSelectedDisease] = useState<DiseaseInfo | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DISEASE_LIST.filter((d) => {
      const matchesRisk = riskFilter === 'All' || d.meta === riskFilter;
      const matchesQuery =
        !q ||
        d.title.toLowerCase().includes(q) ||
        d.cropLabel.toLowerCase().includes(q) ||
        d.symptomTitle.toLowerCase().includes(q) ||
        d.scientificName.toLowerCase().includes(q);
      return matchesRisk && matchesQuery;
    });
  }, [riskFilter, query]);

  const riskTextClass = (risk: RiskLevel) =>
    risk === 'Spreads Fast'
      ? 'text-[#BA1A1A]'
      : risk === 'High Risk'
        ? 'text-[#A04100]'
        : 'text-[#1E6B43]';

  return (
    <div className="flex flex-col gap-6 anim-fade-rise">
      {/* Page Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="font-body text-label-md text-[#005127]">
            Field Reference
          </span>
          <h1 className="font-display text-[32px] leading-[38px] sm:text-display-md text-[#161E13] text-balance">
            Plant Diseases
          </h1>
          <p className="font-body text-body-lg text-[#404940] max-w-prose">
            Browse common crop signs, active temperatures, and simple field steps.
          </p>
        </div>

        <span className="font-mono text-mono-sm text-[#404940] tabular-nums">
          {filtered.length} of {DISEASE_LIST.length} listed
        </span>
      </div>

      {/* Filters & Search */}
      <div className="bg-white rounded-[16px] p-4 border border-[#BFC9BD] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by risk level">
          {RISK_FILTERS.map((level) => {
            const active = riskFilter === level;
            return (
              <button
                key={level}
                type="button"
                onClick={() => setRiskFilter(level)}
                aria-pressed={active}
                className={
                  active
                    ? 'px-4 py-2 rounded-full bg-[#005127] text-white font-body text-label-md whitespace-nowrap cursor-pointer transition-colors'
                    : 'px-4 py-2 rounded-full bg-[#EDF7E5] text-[#161E13] border border-[#BFC9BD] hover:bg-[#E8F1DF] font-body text-label-md whitespace-nowrap cursor-pointer transition-colors'
                }
              >
                {level}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search
            className="w-4 h-4 text-[#707A6F] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search crop or sign"
            aria-label="Search crop or sign"
            className="w-full pl-9 pr-3 py-2 rounded-[10px] border border-[#BFC9BD] bg-[#EDF7E5] text-[#161E13] placeholder:text-[#707A6F] font-body text-body-md focus:outline-none focus:border-[#005127] focus:bg-white transition-colors"
          />
        </div>
      </div>

      {/* Disease Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-[16px] p-10 border border-[#BFC9BD] text-center flex flex-col items-center gap-3">
          <p className="font-headline text-headline-md text-[#161E13]">
            No matching diseases
          </p>
          <p className="font-body text-body-md text-[#404940]">
            Try clearing your search or choosing another risk filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setRiskFilter('All');
            }}
            className="px-4 py-2 rounded-[10px] bg-[#005127] text-white font-body text-label-lg cursor-pointer hover:bg-[#1B6B3A] transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((disease) => (
            <article
              key={disease.id}
              className="bg-white rounded-[16px] border border-[#BFC9BD] overflow-hidden flex flex-col"
            >
              <DiseaseImage
                src={disease.image}
                alt={disease.imageAlt}
                title={disease.title}
                className="w-full h-48 object-cover border-b border-[#BFC9BD]"
              />
              <div className="p-5 flex-1 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2 text-label-sm">
                  <span className="font-body text-[#404940]">
                    {disease.cropLabel} · <span className={riskTextClass(disease.meta)}>{disease.meta}</span>
                  </span>
                  <span className="font-mono text-mono-sm text-[#404940] tabular-nums">
                    {disease.temp}
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <h2 className="font-headline text-headline-md text-[#161E13]">
                    {disease.title}
                  </h2>
                  <p className="font-body text-body-md text-[#404940]">
                    {disease.symptomTitle} — {disease.symptomSub.toLowerCase()}.
                  </p>
                </div>

                <div className="mt-auto pt-3 border-t border-[#BFC9BD] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedDisease(disease)}
                    className="font-body text-label-lg text-[#005127] hover:underline cursor-pointer whitespace-nowrap"
                  >
                    Read Guide
                  </button>
                  <button
                    type="button"
                    onClick={() => onInspectInIdentifier(disease.crop, disease.id)}
                    className="inline-flex items-center gap-1 font-body text-label-md text-[#161E13] hover:text-[#005127] cursor-pointer whitespace-nowrap transition-colors"
                  >
                    <span>Open Tool</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Detail Modal */}
      {selectedDisease && (
        <div
          className="fixed inset-0 z-50 bg-[#161E13]/45 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="disease-detail-title"
          onClick={() => setSelectedDisease(null)}
        >
          <div
            className="bg-white rounded-[24px] border border-[#BFC9BD] max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 flex flex-col gap-5 anim-fade-rise"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-body text-label-md text-[#404940]">
                  {selectedDisease.cropLabel} ·{' '}
                  <span className={riskTextClass(selectedDisease.meta)}>
                    {selectedDisease.meta}
                  </span>{' '}
                  · <span className="font-mono tabular-nums">{selectedDisease.temp}</span>
                </span>
                <h2
                  id="disease-detail-title"
                  className="font-headline text-headline-lg text-[#161E13]"
                >
                  {selectedDisease.title}
                </h2>
                <span className="font-body text-body-md italic text-[#707A6F]">
                  {selectedDisease.scientificName}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDisease(null)}
                aria-label="Close guide"
                className="p-2 rounded-[10px] text-[#404940] hover:bg-[#EDF7E5] hover:text-[#161E13] cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <DiseaseImage
              src={selectedDisease.image}
              alt={selectedDisease.imageAlt}
              title={selectedDisease.title}
              className="w-full h-56 object-cover rounded-[16px] border border-[#BFC9BD]"
            />

            <div className="flex flex-col gap-2">
              <p className="font-body text-body-lg text-[#161E13]">
                {selectedDisease.detailedSummary}
              </p>
              <p className="font-body text-body-md text-[#404940]">
                {selectedDisease.spreadNote} Peak window: {selectedDisease.seasonPeak}.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-[#EDF7E5] rounded-[12px] p-4 flex flex-col gap-1">
                <span className="font-body text-label-md text-[#161E13]">1. Do today</span>
                <span className="font-body text-body-md text-[#404940]">
                  {selectedDisease.immediate}
                </span>
              </div>
              <div className="bg-[#EDF7E5] rounded-[12px] p-4 flex flex-col gap-1">
                <span className="font-body text-label-md text-[#161E13]">2. Safe spray</span>
                <span className="font-body text-body-md text-[#404940]">
                  {selectedDisease.treatment}
                </span>
              </div>
              <div className="bg-[#EDF7E5] rounded-[12px] p-4 flex flex-col gap-1">
                <span className="font-body text-label-md text-[#161E13]">3. Next season</span>
                <span className="font-body text-body-md text-[#404940]">
                  {selectedDisease.prevention}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-[#BFC9BD]">
              <button
                type="button"
                onClick={() => setSelectedDisease(null)}
                className="px-4 py-2 rounded-[10px] border border-[#707A6F] text-[#161E13] hover:bg-[#EDF7E5] font-body text-label-lg cursor-pointer transition-colors"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const { crop, id } = selectedDisease;
                  setSelectedDisease(null);
                  onInspectInIdentifier(crop, id);
                }}
                className="px-5 py-2 rounded-[10px] bg-[#005127] text-white hover:bg-[#1B6B3A] font-body text-label-lg cursor-pointer transition-colors"
              >
                Open in Identifier
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
