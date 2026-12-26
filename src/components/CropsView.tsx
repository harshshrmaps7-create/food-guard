import { ArrowRight } from 'lucide-react';
import {
  CROPS,
  DISEASES,
  type CropId,
  type SymptomId,
} from '../data/fieldData';
import { DiseaseImage } from './DiseaseImage';

interface CropsViewProps {
  onSelectCropToCheck: (crop: CropId, symptom: SymptomId) => void;
}

export function CropsView({ onSelectCropToCheck }: CropsViewProps) {
  return (
    <div className="flex flex-col gap-6 anim-fade-rise">
      <div className="flex flex-col gap-1">
        <span className="font-body text-label-md text-[#005127]">
          Crop Directory
        </span>
        <h1 className="font-display text-[32px] leading-[38px] sm:text-display-md text-[#161E13] text-balance">
          All Crops
        </h1>
        <p className="font-body text-body-lg text-[#404940] max-w-prose">
          Pick a crop to see where early signs appear first and jump straight to a live check.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CROPS.map((crop) => {
          const disease = DISEASES[crop.defaultSymptom];
          return (
            <article
              key={crop.id}
              className="bg-white rounded-[16px] border border-[#BFC9BD] overflow-hidden flex flex-col"
            >
              <DiseaseImage
                src={disease.image}
                alt={`${crop.label} showing ${disease.title}`}
                title={crop.label}
                className="w-full h-44 object-cover border-b border-[#BFC9BD]"
              />
              <div className="p-5 flex-1 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-headline text-headline-md text-[#161E13]">
                    {crop.label}
                  </h2>
                  <span className="font-mono text-mono-sm text-[#404940] tabular-nums">
                    {crop.riskWindow}
                  </span>
                </div>

                <div className="text-body-md text-[#404940] flex flex-col gap-1">
                  <p>
                    <span className="font-bold text-[#161E13]">Main watch:</span> {crop.mainDisease}
                  </p>
                  <p>
                    <span className="font-bold text-[#161E13]">Inspect first:</span> {crop.checkPart}
                  </p>
                </div>

                <div className="bg-[#EDF7E5] rounded-[12px] p-3 text-body-md text-[#404940]">
                  {crop.tip}
                </div>

                <div className="mt-auto pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectCropToCheck(crop.id, crop.defaultSymptom)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[10px] bg-[#005127] text-white hover:bg-[#1B6B3A] font-body text-label-lg transition-colors cursor-pointer"
                  >
                    <span>Check {crop.label}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
