import { useState } from 'react';
import { Leaf, RotateCcw, Menu, X } from 'lucide-react';
import {
  CROP_DEFAULT_SYMPTOM,
  type CropId,
  type NavView,
  type PlantPartId,
  type SymptomId,
} from './data/fieldData';
import { IdentifierView } from './components/IdentifierView';
import { DiseaseGuideView } from './components/DiseaseGuideView';
import { CropsView } from './components/CropsView';
import { PreventionView } from './components/PreventionView';
import { ExpertView } from './components/ExpertView';

const NAV_ITEMS: { id: NavView; label: string }[] = [
  { id: 'diseases', label: 'Plant Diseases' },
  { id: 'crops', label: 'All Crops' },
  { id: 'prevention', label: 'How to Prevent' },
  { id: 'expert', label: 'Ask an Expert' },
];

export default function App() {
  const [activeView, setActiveView] = useState<NavView>('identifier');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [selectedCrop, setSelectedCrop] = useState<CropId>('tomato');
  const [selectedPart, setSelectedPart] = useState<PlantPartId>('leaves');
  const [selectedSymptom, setSelectedSymptom] = useState<SymptomId>('water-soaked');

  const handleSelectCrop = (crop: CropId) => {
    setSelectedCrop(crop);
    setSelectedSymptom(CROP_DEFAULT_SYMPTOM[crop]);
  };

  const handleResetIdentifier = () => {
    setSelectedPart('leaves');
    setSelectedCrop('tomato');
    setSelectedSymptom('water-soaked');
    setActiveView('identifier');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (view: NavView) => {
    setActiveView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInspectDisease = (crop: CropId, symptom: SymptomId) => {
    setSelectedCrop(crop);
    setSelectedPart('leaves');
    setSelectedSymptom(symptom);
    handleNavigate('identifier');
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-clip bg-[#F3FCEA] text-[#161E13]">
      {/* Subtle Animated Botanical Background */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <svg
          className="absolute -top-12 -right-12 w-80 h-80 text-[#005127] opacity-[0.06] anim-breeze-slow"
          viewBox="0 0 240 240"
          fill="none"
        >
          <path
            d="M205 205C120 185 65 120 35 35C118 55 185 110 205 205Z"
            fill="currentColor"
          />
        </svg>
      </div>

      {/* Top Site Navigation */}
      <header className="sticky top-0 z-30 bg-[#F3FCEA] border-b border-[#BFC9BD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-6">
          {/* Brand Zone */}
          <button
            type="button"
            onClick={() => handleNavigate('identifier')}
            className="inline-flex items-center gap-2 text-[#005127] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005127] rounded-[8px] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="w-9 h-9 rounded-[10px] bg-[#005127] text-white inline-flex items-center justify-center shrink-0">
              <Leaf className="w-[18px] h-[18px]" aria-hidden="true" />
            </span>
            <span className="font-headline text-headline-md text-[#161E13]">
              FieldGuard
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={
                    active
                      ? 'font-body text-label-lg text-[#005127] underline underline-offset-8 decoration-2 whitespace-nowrap shrink-0 cursor-pointer'
                      : 'font-body text-label-lg text-[#404940] hover:text-[#005127] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer'
                  }
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Primary Action + Mobile Menu Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleResetIdentifier}
              className="hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2 rounded-[10px] bg-[#005127] text-white hover:bg-[#1B6B3A] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005127] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-[18px] h-[18px]" aria-hidden="true" />
              <span className="font-body text-label-lg">Start Over</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center p-2 rounded-[10px] border border-[#BFC9BD] bg-white text-[#161E13] cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-[#BFC9BD] bg-[#F3FCEA] px-4 py-3 flex flex-col gap-1"
          >
            <button
              type="button"
              onClick={() => handleNavigate('identifier')}
              className={`text-left px-3 py-2.5 rounded-[10px] font-body text-label-lg cursor-pointer ${
                activeView === 'identifier'
                  ? 'bg-[#DBE5D9] text-[#005127]'
                  : 'text-[#161E13] hover:bg-[#EDF7E5]'
              }`}
            >
              Check Sick Crop
            </button>
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`text-left px-3 py-2.5 rounded-[10px] font-body text-label-lg cursor-pointer ${
                  activeView === item.id
                    ? 'bg-[#DBE5D9] text-[#005127]'
                    : 'text-[#161E13] hover:bg-[#EDF7E5]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={handleResetIdentifier}
              className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[10px] bg-[#005127] text-white font-body text-label-lg cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Start Over</span>
            </button>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6">
        {activeView === 'identifier' && (
          <IdentifierView
            selectedCrop={selectedCrop}
            selectedPart={selectedPart}
            selectedSymptom={selectedSymptom}
            onSelectCrop={handleSelectCrop}
            onSelectPart={setSelectedPart}
            onSelectSymptom={setSelectedSymptom}
            onReset={handleResetIdentifier}
            onOpenAllDiseases={() => handleNavigate('diseases')}
          />
        )}

        {activeView === 'diseases' && (
          <DiseaseGuideView onInspectInIdentifier={handleInspectDisease} />
        )}

        {activeView === 'crops' && (
          <CropsView onSelectCropToCheck={handleInspectDisease} />
        )}

        {activeView === 'prevention' && <PreventionView />}

        {activeView === 'expert' && <ExpertView />}
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-[#BFC9BD] bg-[#EDF7E5] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Leaf className="w-[18px] h-[18px] text-[#005127]" aria-hidden="true" />
            <span className="font-body text-body-md text-[#404940]">
              FieldGuard · Crop Health
            </span>
          </div>
          <span className="font-mono text-mono-sm text-[#404940] tabular-nums">
            Dec 2026
          </span>
        </div>
      </footer>
    </div>
  );
}
