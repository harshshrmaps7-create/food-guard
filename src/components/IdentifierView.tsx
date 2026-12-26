import {
  Leaf,
  Sprout,
  Apple,
  GitBranch,
  RefreshCw,
} from 'lucide-react';
import {
  CROPS,
  DISEASES,
  DISEASE_LIST,
  HELPLINE_NUMBER,
  PLANT_PARTS,
  type CropId,
  type PlantPartId,
  type SymptomId,
} from '../data/fieldData';
import { DiseaseImage } from './DiseaseImage';

interface IdentifierViewProps {
  selectedCrop: CropId;
  selectedPart: PlantPartId;
  selectedSymptom: SymptomId;
  onSelectCrop: (crop: CropId) => void;
  onSelectPart: (part: PlantPartId) => void;
  onSelectSymptom: (symptom: SymptomId) => void;
  onReset: () => void;
  onOpenAllDiseases: () => void;
}

const PART_ICONS: Record<PlantPartId, typeof Leaf> = {
  leaves: Leaf,
  stem: Sprout,
  fruit: Apple,
  roots: GitBranch,
};

export function IdentifierView({
  selectedCrop,
  selectedPart,
  selectedSymptom,
  onSelectCrop,
  onSelectPart,
  onSelectSymptom,
  onReset,
  onOpenAllDiseases,
}: IdentifierViewProps) {
  const activeCropInfo = CROPS.find((c) => c.id === selectedCrop) ?? CROPS[0];
  const activePartInfo = PLANT_PARTS.find((p) => p.id === selectedPart) ?? PLANT_PARTS[0];
  const disease = DISEASES[selectedSymptom];
  const isLikelyMatch = disease.crop === selectedCrop;

  const riskColorClass =
    disease.meta === 'Spreads Fast'
      ? 'text-[#BA1A1A]'
      : disease.meta === 'High Risk'
        ? 'text-[#A04100]'
        : 'text-[#1E6B43]';

  const summaryText =
    selectedPart === 'leaves' ? disease.summary : disease.partNotes[selectedPart];

  return (
    <div className="flex flex-col gap-6 anim-fade-rise">
      {/* Page Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="font-body text-label-md text-[#005127]">
            Quick Plant Check
          </span>
          <h1 className="font-display text-[32px] leading-[38px] sm:text-display-md text-[#161E13] text-balance">
            Check Sick Crop
          </h1>
          <p className="font-body text-body-lg text-[#404940] text-pretty max-w-prose">
            Tap crop signs
          </p>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-[10px] border border-[#707A6F] bg-white text-[#005127] hover:bg-[#EDF7E5] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005127] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" aria-hidden="true" />
          <span className="font-body text-label-lg">Start Over</span>
        </button>
      </div>

      {/* Two-Column Identifier Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: 3-Step Symptom Selector */}
        <section
          className="lg:col-span-7 flex flex-col gap-4"
          aria-label="Symptom selection steps"
        >
          {/* Step 1: Select Crop */}
          <div className="bg-white rounded-[16px] p-6 border border-[#BFC9BD] flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-headline text-headline-md text-[#161E13]">
                1. Pick Crop
              </h2>
              <span className="font-mono text-mono-sm text-[#005127] tabular-nums">
                {activeCropInfo.label}
              </span>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Select crop">
              {CROPS.map((crop) => {
                const active = crop.id === selectedCrop;
                return (
                  <button
                    key={crop.id}
                    type="button"
                    onClick={() => onSelectCrop(crop.id)}
                    aria-pressed={active}
                    className={
                      active
                        ? 'px-4 py-2 rounded-full bg-[#005127] text-white font-body text-label-md transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005127] whitespace-nowrap shrink-0 cursor-pointer'
                        : 'px-4 py-2 rounded-full bg-[#EDF7E5] text-[#161E13] border border-[#BFC9BD] hover:bg-[#E8F1DF] font-body text-label-md transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005127] whitespace-nowrap shrink-0 cursor-pointer'
                    }
                  >
                    {crop.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Affected Plant Part */}
          <div className="bg-white rounded-[16px] p-6 border border-[#BFC9BD] flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-headline text-headline-md text-[#161E13]">
                2. Sick Part
              </h2>
              <span className="font-mono text-mono-sm text-[#005127]">
                {activePartInfo.displayLabel}
              </span>
            </div>

            <div
              className="grid grid-cols-2 sm:grid-cols-4 gap-4"
              role="group"
              aria-label="Affected plant part"
            >
              {PLANT_PARTS.map((part) => {
                const active = part.id === selectedPart;
                const Icon = PART_ICONS[part.id];
                return (
                  <button
                    key={part.id}
                    type="button"
                    onClick={() => onSelectPart(part.id)}
                    aria-pressed={active}
                    className={
                      active
                        ? 'flex flex-col items-start gap-1.5 p-4 rounded-[12px] bg-[#DBE5D9] border border-[#005127] text-[#161E13] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005127] cursor-pointer'
                        : 'flex flex-col items-start gap-1.5 p-4 rounded-[12px] bg-[#EDF7E5] border border-[#BFC9BD] text-[#161E13] hover:bg-[#E8F1DF] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005127] cursor-pointer'
                    }
                  >
                    <Icon
                      className={`w-[18px] h-[18px] ${active ? 'text-[#005127]' : 'text-[#404940]'}`}
                      aria-hidden="true"
                    />
                    <span className="font-body text-label-lg whitespace-nowrap">
                      {part.buttonLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Visual Symptoms */}
          <div className="bg-white rounded-[16px] p-6 border border-[#BFC9BD] flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-headline text-headline-md text-[#161E13]">
                {activePartInfo.stepHeading}
              </h2>
              <span className="font-body text-label-sm text-[#404940]">
                Updates live
              </span>
            </div>

            <div
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              role="group"
              aria-label="Visual symptoms"
            >
              {DISEASE_LIST.map((item) => {
                const active = item.id === selectedSymptom;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectSymptom(item.id)}
                    aria-pressed={active}
                    className={
                      active
                        ? 'text-left p-4 rounded-[12px] bg-[#DBE5D9] border border-[#005127] flex flex-col gap-1 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005127] cursor-pointer'
                        : 'text-left p-4 rounded-[12px] bg-[#EDF7E5] border border-[#BFC9BD] hover:bg-[#E8F1DF] flex flex-col gap-1 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005127] cursor-pointer'
                    }
                  >
                    <span className="font-body text-title-md text-[#161E13]">
                      {item.symptomTitle}
                    </span>
                    <span className="font-body text-body-md text-[#404940]">
                      {item.symptomSub}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Right Column: Live Diagnosis & Treatment Output */}
        <aside
          className="lg:col-span-5 bg-white rounded-[24px] p-6 border border-[#BFC9BD] flex flex-col gap-4 lg:sticky lg:top-24"
          aria-label="Diagnosis result"
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className={
                isLikelyMatch
                  ? 'px-4 py-1 rounded-full bg-[#D2F4DF] text-[#0B3D23] font-body text-label-md whitespace-nowrap'
                  : 'px-4 py-1 rounded-full bg-[#FFDBCB] text-[#562000] font-body text-label-md whitespace-nowrap'
              }
            >
              {isLikelyMatch ? 'Likely Match' : 'Possible Match'}
            </span>
            <span className="font-mono text-mono-sm text-[#404940] tabular-nums whitespace-nowrap">
              {disease.temp}
            </span>
          </div>

          <DiseaseImage
            src={disease.image}
            alt={disease.imageAlt}
            title={disease.title}
            className="w-full h-52 object-cover rounded-[16px] border border-[#BFC9BD]"
          />

          <div className="flex flex-col gap-1">
            <span className={`font-body text-label-md ${riskColorClass}`}>
              {disease.meta}
            </span>
            <h2 className="font-headline text-headline-lg text-[#161E13]">
              {disease.title}
            </h2>
            <p className="font-body text-body-md text-[#404940]">
              {summaryText}
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <div className="bg-[#EDF7E5] rounded-[12px] p-4 flex flex-col gap-1">
              <span className="font-body text-label-md text-[#161E13]">
                1. Do today
              </span>
              <p className="font-body text-body-md text-[#404940]">
                {disease.immediate}
              </p>
            </div>

            <div className="bg-[#EDF7E5] rounded-[12px] p-4 flex flex-col gap-1">
              <span className="font-body text-label-md text-[#161E13]">
                2. Safe spray
              </span>
              <p className="font-body text-body-md text-[#404940]">
                {disease.treatment}
              </p>
            </div>

            <div className="bg-[#EDF7E5] rounded-[12px] p-4 flex flex-col gap-1">
              <span className="font-body text-label-md text-[#161E13]">
                3. Next season
              </span>
              <p className="font-body text-body-md text-[#404940]">
                {disease.prevention}
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-[#BFC9BD] flex items-center justify-between gap-4">
            <a
              href={`tel:${HELPLINE_NUMBER.replace(/[^0-9]/g, '')}`}
              className="font-body text-label-sm text-[#404940] hover:text-[#005127] tabular-nums transition-colors whitespace-nowrap"
            >
              Help: {HELPLINE_NUMBER}
            </a>
            <button
              type="button"
              onClick={onOpenAllDiseases}
              className="font-body text-label-lg text-[#005127] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005127] whitespace-nowrap cursor-pointer"
            >
              All Diseases
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
