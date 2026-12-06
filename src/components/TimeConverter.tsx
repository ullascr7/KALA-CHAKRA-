import { useState, useEffect, useRef } from 'react';
import { ArrowRightLeft, Calculator, AlertCircle } from 'lucide-react';
import { CONVERTER_UNITS } from '../data/cosmologyData';

function formatReadableScale(years: number): string {
  if (!Number.isFinite(years) || years <= 0) return '0 human years';
  if (years >= 1e12) {
    return `${(years / 1e12).toLocaleString('en-US', { maximumFractionDigits: 4 })} Trillion human years`;
  }
  if (years >= 1e9) {
    return `${(years / 1e9).toLocaleString('en-US', { maximumFractionDigits: 4 })} Billion human years`;
  }
  if (years >= 1e6) {
    return `${(years / 1e6).toLocaleString('en-US', { maximumFractionDigits: 4 })} Million human years`;
  }
  return `${years.toLocaleString('en-US', { maximumFractionDigits: 2 })} human years`;
}

export function TimeConverter() {
  const [selectedUnitId, setSelectedUnitId] = useState<string>('mahayuga');
  const [quantityInput, setQuantityInput] = useState<string>('1');
  const [animatedValue, setAnimatedValue] = useState<number>(4_320_000);
  const previousAnimatedRef = useRef<number>(4_320_000);

  const selectedUnit =
    CONVERTER_UNITS.find((u) => u.id === selectedUnitId) ?? CONVERTER_UNITS[0];

  const trimmed = quantityInput.trim();
  const parsedQuantity = trimmed === '' ? NaN : Number(trimmed);

  let validationError: string | null = null;
  if (trimmed === '') {
    validationError = 'Enter a numerical quantity to calculate equivalent human years.';
  } else if (Number.isNaN(parsedQuantity)) {
    validationError = 'Please enter a valid number (for example: 1, 2.5, or 10).';
  } else if (parsedQuantity <= 0) {
    validationError = 'Quantity must be greater than zero.';
  } else if (parsedQuantity > 1_000_000) {
    validationError = 'Maximum supported quantity is 1,000,000 units to preserve display precision.';
  }

  const targetYears = validationError
    ? 0
    : parsedQuantity * selectedUnit.humanYearsMultiplier;

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || validationError) {
      previousAnimatedRef.current = targetYears;
      setAnimatedValue(targetYears);
      return;
    }

    const startValue = previousAnimatedRef.current;
    const endValue = targetYears;
    const duration = 420;
    let startTime: number | null = null;
    let frameId = 0;

    const step = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = startValue + (endValue - startValue) * eased;
      setAnimatedValue(current);

      if (progress < 1) {
        frameId = window.requestAnimationFrame(step);
      } else {
        previousAnimatedRef.current = endValue;
        setAnimatedValue(endValue);
      }
    };

    frameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frameId);
  }, [targetYears, validationError]);

  const formattedExactAnimated = Math.round(animatedValue).toLocaleString('en-US');
  const formattedExactTarget = targetYears.toLocaleString('en-US', {
    maximumFractionDigits: 2,
  });

  const presets = [1, 2, 10, 14, 100];

  return (
    <section id="converter" className="relative z-10 py-20 lg:py-28 border-b border-amber-200/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-medium tracking-widest uppercase text-amber-300 mb-2">
            03. Cosmological Unit Engine
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-3" style={{ textWrap: 'balance' }}>
            Interactive Hindu-to-Human Time Converter
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Select any traditional Yuga or Brahma time unit, enter a quantity, and inspect the exact human-year equivalent alongside its underlying formula.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#0B1026]/95 p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Controls: Unit Selection & Quantity Input */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <label
                  htmlFor="unit-select"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2"
                >
                  1. Select Traditional Time Unit
                </label>
                <select
                  id="unit-select"
                  value={selectedUnitId}
                  onChange={(e) => setSelectedUnitId(e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-[#070B1E] px-4 py-3 text-sm font-medium text-white focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/40"
                >
                  {CONVERTER_UNITS.map((unit) => (
                    <option key={unit.id} value={unit.id}>
                      {unit.label} ({unit.humanYearsMultiplier.toLocaleString('en-US')} yrs)
                    </option>
                  ))}
                </select>
                <p className="mt-1.5 text-xs text-amber-300/85">
                  Sanskrit: {selectedUnit.sanskrit}
                </p>
              </div>

              <div>
                <label
                  htmlFor="quantity-input"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2"
                >
                  2. Enter Numerical Quantity
                </label>
                <input
                  id="quantity-input"
                  type="number"
                  inputMode="decimal"
                  min="0.01"
                  max="1000000"
                  step="any"
                  value={quantityInput}
                  onChange={(e) => setQuantityInput(e.target.value)}
                  placeholder="Enter quantity (e.g. 1)"
                  className="w-full rounded-lg border border-slate-700 bg-[#070B1E] px-4 py-3 font-mono-num text-lg text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/40"
                />

                {validationError && (
                  <p role="alert" className="mt-2 flex items-center gap-1.5 text-xs text-rose-300">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{validationError}</span>
                  </p>
                )}

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="text-xs text-slate-400 mr-1">Quick presets:</span>
                  {presets.map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setQuantityInput(String(val))}
                      className={`rounded-md border px-2.5 py-1 font-mono-num text-xs transition-colors cursor-pointer ${
                        quantityInput === String(val)
                          ? 'border-amber-400 bg-amber-400/15 text-amber-200'
                          : 'border-slate-700 bg-[#070B1E] text-slate-300 hover:border-slate-500'
                      }`}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick Unit Buttons Grid */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  Or pick a unit directly
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2">
                  {CONVERTER_UNITS.map((unit) => {
                    const active = unit.id === selectedUnit.id;
                    return (
                      <button
                        key={unit.id}
                        type="button"
                        onClick={() => setSelectedUnitId(unit.id)}
                        className={`rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors truncate cursor-pointer ${
                          active
                            ? 'border-amber-400/70 bg-amber-400/12 text-amber-200'
                            : 'border-slate-800 bg-[#070B1E] text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        {unit.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Output: Animated Counter, Formula, Explanation */}
            <div className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-amber-300/25 bg-[#070B1E] p-6 sm:p-8 space-y-6">
              <div>
                <div className="flex items-center justify-between gap-4 text-xs text-slate-400 mb-2">
                  <span className="inline-flex items-center gap-1.5 text-amber-300 font-medium">
                    <ArrowRightLeft className="h-3.5 w-3.5" />
                    <span>Equivalent Human / Earth Years</span>
                  </span>
                  <span className="font-mono-num">{selectedUnit.category} Scale</span>
                </div>

                {validationError ? (
                  <div className="py-6 text-slate-400 text-sm">
                    Adjust the quantity input to compute the cosmic conversion.
                  </div>
                ) : (
                  <>
                    <div
                      aria-live="polite"
                      className="font-mono-num text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-amber-300 break-all leading-tight"
                    >
                      {formattedExactAnimated}
                    </div>
                    <p className="mt-2 text-sm sm:text-base font-medium text-white">
                      {formatReadableScale(targetYears)}
                    </p>
                  </>
                )}
              </div>

              {/* Calculation Formula */}
              <div className="rounded-lg border border-slate-800 bg-[#0B112B] p-4 space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  <Calculator className="h-3.5 w-3.5 text-amber-300" />
                  <span>Calculation Formula</span>
                </div>
                <p className="font-mono-num text-xs sm:text-sm text-amber-100 leading-relaxed">
                  {validationError
                    ? selectedUnit.formulaNote
                    : `${parsedQuantity} × ${selectedUnit.humanYearsMultiplier.toLocaleString('en-US')} = ${formattedExactTarget} human years`}
                </p>
                <p className="text-xs text-slate-400">{selectedUnit.formulaNote}</p>
              </div>

              {/* Human-Readable Explanation */}
              <div className="space-y-3 border-t border-slate-800 pt-5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Human-Readable Context
                </h3>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                  {validationError
                    ? 'Select a valid positive number to read the contextual explanation.'
                    : selectedUnit.explanationTemplate(parsedQuantity, formattedExactTarget)}
                </p>

                {!validationError && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <div className="rounded-lg border border-slate-800/80 bg-[#060918] p-3">
                      <span className="block text-[11px] uppercase tracking-wider text-slate-400">
                        Human Centuries (100-yr spans)
                      </span>
                      <span className="font-mono-num text-sm font-semibold text-white">
                        {(targetYears / 100).toLocaleString('en-US', {
                          maximumFractionDigits: 2,
                        })}
                      </span>
                    </div>
                    <div className="rounded-lg border border-slate-800/80 bg-[#060918] p-3">
                      <span className="block text-[11px] uppercase tracking-wider text-slate-400">
                        Earth Days (approx. 365.25/yr)
                      </span>
                      <span className="font-mono-num text-sm font-semibold text-white">
                        {Math.round(targetYears * 365.25).toLocaleString('en-US')}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
