import { useEffect, useState, type FormEvent } from 'react';
import { Phone, Clock, ChevronDown, CheckCircle2, Trash2 } from 'lucide-react';
import { CROPS, EXPERT_FAQS, HELPLINE_NUMBER } from '../data/fieldData';

interface FieldNote {
  id: string;
  crop: string;
  location: string;
  note: string;
  createdAt: string;
}

const STORAGE_KEY = 'fieldguard_expert_notes_v1';

export function ExpertView() {
  const [openFaqId, setOpenFaqId] = useState<string>(EXPERT_FAQS[0].id);
  const [crop, setCrop] = useState('Tomato');
  const [location, setLocation] = useState('');
  const [note, setNote] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [savedNotes, setSavedNotes] = useState<FieldNote[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedNotes));
    } catch {
      // ignore storage errors
    }
  }, [savedNotes]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedNote = note.trim();
    if (!trimmedNote) {
      setErrorMsg('Please describe what you see on the plant before saving.');
      return;
    }

    const entry: FieldNote = {
      id: `${Date.now()}`,
      crop,
      location: location.trim() || 'Field plot',
      note: trimmedNote,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    setSavedNotes((prev) => [entry, ...prev]);
    setNote('');
    setLocation('');
    setErrorMsg('');
    setSubmittedNotice(true);
    window.setTimeout(() => setSubmittedNotice(false), 3500);
  };

  const removeNote = (id: string) => {
    setSavedNotes((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="flex flex-col gap-6 anim-fade-rise">
      <div className="flex flex-col gap-1">
        <span className="font-body text-label-md text-[#005127]">
          Field Helpline
        </span>
        <h1 className="font-display text-[32px] leading-[38px] sm:text-display-md text-[#161E13] text-balance">
          Ask an Expert
        </h1>
        <p className="font-body text-body-lg text-[#404940] max-w-prose">
          Call the crop helpline directly or prepare a quick field note before you speak with an advisor.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Helpline + Form */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          {/* Helpline Card */}
          <div className="bg-white rounded-[16px] p-6 border border-[#BFC9BD] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="font-body text-label-md text-[#005127]">
                Toll-Free Crop Support
              </span>
              <p className="font-mono text-[26px] leading-[32px] font-semibold text-[#161E13] tabular-nums">
                {HELPLINE_NUMBER}
              </p>
              <p className="inline-flex items-center gap-1.5 font-body text-body-md text-[#404940]">
                <Clock className="w-4 h-4 text-[#707A6F]" aria-hidden="true" />
                <span>Mon–Sat, 6:00 AM – 8:00 PM</span>
              </p>
            </div>
            <a
              href={`tel:${HELPLINE_NUMBER.replace(/[^0-9]/g, '')}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[10px] bg-[#005127] text-white hover:bg-[#1B6B3A] font-body text-label-lg whitespace-nowrap shrink-0 transition-colors"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call Helpline</span>
            </a>
          </div>

          {/* Field Question Note Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-[16px] p-6 border border-[#BFC9BD] flex flex-col gap-4"
            noValidate
          >
            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-headline-md text-[#161E13]">
                Prepare a Field Note
              </h2>
              <p className="font-body text-body-md text-[#404940]">
                Save details from your plot so you have them ready when speaking with your extension officer. Notes stay saved on this device.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-body text-label-md text-[#161E13]">Crop</span>
                <select
                  value={crop}
                  onChange={(e) => setCrop(e.target.value)}
                  className="px-3 py-2.5 rounded-[10px] border border-[#BFC9BD] bg-[#EDF7E5] text-[#161E13] font-body text-body-md focus:outline-none focus:border-[#005127] focus:bg-white"
                >
                  {CROPS.map((c) => (
                    <option key={c.id} value={c.label}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-body text-label-md text-[#161E13]">
                  Plot or village
                </span>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="North edge, Plot 2"
                  className="px-3 py-2.5 rounded-[10px] border border-[#BFC9BD] bg-[#EDF7E5] text-[#161E13] placeholder:text-[#707A6F] font-body text-body-md focus:outline-none focus:border-[#005127] focus:bg-white"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-body text-label-md text-[#161E13]">
                What signs do you see?
              </span>
              <textarea
                rows={4}
                value={note}
                onChange={(e) => {
                  setNote(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="Dark wet spots on lower leaves after two cool mornings..."
                className="px-3 py-2.5 rounded-[10px] border border-[#BFC9BD] bg-[#EDF7E5] text-[#161E13] placeholder:text-[#707A6F] font-body text-body-md focus:outline-none focus:border-[#005127] focus:bg-white resize-y"
              />
            </label>

            {errorMsg && (
              <p className="font-body text-body-md text-[#BA1A1A]" role="alert">
                {errorMsg}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="submit"
                className="px-5 py-2.5 rounded-[10px] bg-[#005127] text-white hover:bg-[#1B6B3A] font-body text-label-lg cursor-pointer transition-colors"
              >
                Save Note
              </button>
              {submittedNotice && (
                <span className="inline-flex items-center gap-1.5 font-body text-label-md text-[#0B3D23] bg-[#D2F4DF] px-3 py-1.5 rounded-full">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>Note saved on this device</span>
                </span>
              )}
            </div>
          </form>

          {/* Saved Notes */}
          {savedNotes.length > 0 && (
            <div className="bg-white rounded-[16px] p-6 border border-[#BFC9BD] flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-headline-md text-[#161E13]">
                  Saved Field Notes
                </h2>
                <span className="font-mono text-mono-sm text-[#404940] tabular-nums">
                  {savedNotes.length} saved
                </span>
              </div>

              <div className="flex flex-col gap-3">
                {savedNotes.map((entry) => (
                  <div
                    key={entry.id}
                    className="bg-[#EDF7E5] rounded-[12px] p-4 flex items-start justify-between gap-3"
                  >
                    <div className="flex flex-col gap-1 min-w-0">
                      <span className="font-body text-label-sm text-[#005127]">
                        {entry.crop} · {entry.location} · {entry.createdAt}
                      </span>
                      <p className="font-body text-body-md text-[#161E13] whitespace-pre-wrap">
                        {entry.note}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeNote(entry.id)}
                      aria-label="Delete field note"
                      className="p-1.5 rounded-[8px] text-[#707A6F] hover:text-[#BA1A1A] hover:bg-white transition-colors shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: Common Questions */}
        <aside className="lg:col-span-5 bg-white rounded-[24px] p-6 border border-[#BFC9BD] flex flex-col gap-4">
          <h2 className="font-headline text-headline-md text-[#161E13]">
            Common Questions
          </h2>
          <div className="flex flex-col divide-y divide-[#BFC9BD]">
            {EXPERT_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="py-3 first:pt-0 last:pb-0">
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left flex items-center justify-between gap-3 py-1 cursor-pointer"
                  >
                    <span className="font-body text-title-md text-[#161E13]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#404940] shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="pt-2 font-body text-body-md text-[#404940]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
}
