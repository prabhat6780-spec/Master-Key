import { useState } from 'react';
import { Wind, Droplets, ThermometerSnowflake, Fan, Info } from 'lucide-react';

const STEPS = [
  {
    id: 1,
    title: 'Warm Air Enters Through Cooling Pads',
    short: 'Step 1 · Air Intake',
    icon: Wind,
    description:
      'As the cooler fan draws air inward, warm ambient room air passes through 3-side or 4-side Honeycomb 7090 cooling pads.',
    hotspot: { x: '16%', y: '52%' },
  },
  {
    id: 2,
    title: 'Water Circulates Across Honeycomb Media',
    short: 'Step 2 · Circulation',
    icon: Droplets,
    description:
      'An internal water circulation pump lifts water from the bottom reservoir to the top distributor, saturating the fluted honeycomb channels evenly.',
    hotspot: { x: '50%', y: '76%' },
  },
  {
    id: 3,
    title: 'Evaporation Helps Reduce Air Temperature',
    short: 'Step 3 · Evaporation',
    icon: ThermometerSnowflake,
    description:
      'Warm air absorbs moisture from the wet honeycomb flutes, using natural latent heat of evaporation to drop the outgoing air temperature without chemical refrigerants.',
    hotspot: { x: '48%', y: '44%' },
  },
  {
    id: 4,
    title: 'The Fan Distributes Cooled Air',
    short: 'Step 4 · Air Throw',
    icon: Fan,
    description:
      'A 12" to 28" fan blade pushes the cooled breeze through automatic swing louvers to circulate fresh comfort across your room or workspace.',
    hotspot: { x: '80%', y: '40%' },
  },
];

export default function ScienceOfCool() {
  const [activeStep, setActiveStep] = useState(1);
  const current = STEPS.find((s) => s.id === activeStep) || STEPS[0];

  return (
    <div className="rounded-3xl border border-[#082B78]/15 bg-gradient-to-br from-[#FFFFFF] via-[#EAF7FF]/55 to-[#FFFFFF] p-6 sm:p-10">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold tracking-wider text-[#082B78] uppercase">
          Interactive Cooling Technology
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#071526] sm:text-4xl">
          The Science of Cool
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
          Explore the four-stage evaporative cooling cycle inside Master Key Honeycomb 7090 air
          coolers. Select any step or hotspot below.
        </p>
      </div>

      <div className="mt-8 grid items-center gap-8 lg:grid-cols-12">
        {/* Interactive Diagram */}
        <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-7">
          <svg
            viewBox="0 0 640 360"
            className="h-auto w-full"
            role="img"
            aria-label="Interactive diagram illustrating how Master Key evaporative cooling pads, water pump, and fan work together"
          >
            {/* Outer cabinet frame */}
            <rect
              x="170"
              y="34"
              width="300"
              height="292"
              rx="20"
              fill="#F5F7FA"
              stroke="#082B78"
              strokeWidth="2.5"
            />
            {/* Top distributor tray */}
            <rect
              x="195"
              y="54"
              width="250"
              height="24"
              rx="8"
              fill="#EAF7FF"
              stroke="#082B78"
              strokeWidth="1.5"
            />
            {/* Honeycomb pad cross-section */}
            <rect
              x="198"
              y="88"
              width="58"
              height="150"
              rx="6"
              fill={activeStep === 1 || activeStep === 3 ? '#BAE6FD' : '#E2E8F0'}
              stroke="#082B78"
              strokeWidth="1.5"
            />
            <path
              d="M206 104 L248 122 M206 132 L248 150 M206 160 L248 178 M206 188 L248 206"
              stroke="#082B78"
              strokeOpacity="0.35"
              strokeWidth="2"
            />

            {/* Water Reservoir */}
            <rect
              x="195"
              y="250"
              width="250"
              height="56"
              rx="10"
              fill={activeStep === 2 ? '#7DD3FC' : '#BAE6FD'}
              stroke="#082B78"
              strokeWidth="1.5"
            />
            {/* Pump rise pipe */}
            <path
              d="M320 278 L320 66 L227 66"
              fill="none"
              stroke={activeStep === 2 ? '#082B78' : '#64748B'}
              strokeWidth="4"
              strokeDasharray="6 4"
            />

            {/* Fan Blade Housing */}
            <circle
              cx="365"
              cy="163"
              r="58"
              fill={activeStep === 4 ? '#EAF7FF' : '#FFFFFF'}
              stroke="#082B78"
              strokeWidth="2.5"
            />
            <circle cx="365" cy="163" r="10" fill="#082B78" />
            <path
              d="M365 118 C385 130, 385 150, 365 163 C345 150, 345 130, 365 118 Z M410 163 C398 183, 378 183, 365 163 C378 143, 398 143, 410 163 Z M365 208 C345 196, 345 176, 365 163 C385 176, 385 196, 365 208 Z M320 163 C332 143, 352 143, 365 163 C352 183, 332 183, 320 163 Z"
              fill="#082B78"
              fillOpacity={activeStep === 4 ? '0.9' : '0.45'}
            />

            {/* Warm Air Entry Arrows */}
            <path
              d="M42 130 L165 130 M42 165 L165 165 M42 200 L165 200"
              stroke={activeStep === 1 ? '#C8102E' : '#94A3B8'}
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <text x="38" y="114" fontSize="12" fontWeight="700" fill="#C8102E">
              Warm Air In
            </text>

            {/* Cooled Air Exit Arrows */}
            <path
              d="M480 130 L602 115 M480 163 L610 163 M480 196 L602 211"
              stroke={activeStep === 4 || activeStep === 3 ? '#082B78' : '#38BDF8'}
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <text x="492" y="96" fontSize="12" fontWeight="700" fill="#082B78">
              Cooled Breeze Out
            </text>
            <text x="275" y="283" fontSize="12" fontWeight="700" fill="#071526">
              Water Tank & Pump
            </text>
          </svg>

          {/* Interactive Hotspots */}
          {STEPS.map((step) => {
            const active = step.id === activeStep;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveStep(step.id)}
                aria-label={`Inspect ${step.title}`}
                style={{ left: step.hotspot.x, top: step.hotspot.y }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold shadow-md transition ${
                  active
                    ? 'scale-110 bg-[#C8102E] text-white ring-4 ring-[#C8102E]/25'
                    : 'bg-[#082B78] text-white hover:scale-105'
                }`}
              >
                {step.id}
              </button>
            );
          })}
        </div>

        {/* Step Controls & Active Description */}
        <div className="space-y-3 lg:col-span-5">
          {STEPS.map((step) => {
            const Icon = step.icon;
            const active = step.id === activeStep;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveStep(step.id)}
                aria-expanded={active}
                className={`w-full rounded-2xl border p-4 text-left transition ${
                  active
                    ? 'border-[#082B78] bg-white shadow-sm'
                    : 'border-slate-200/80 bg-white/60 hover:bg-white'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                      active ? 'bg-[#082B78] text-white' : 'bg-[#EAF7FF] text-[#082B78]'
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold tracking-wider text-[#082B78] uppercase">
                      {step.short}
                    </p>
                    <h3 className="mt-0.5 text-sm font-bold text-[#071526]">{step.title}</h3>
                    {active && (
                      <p className="mt-2 text-xs leading-relaxed text-slate-600">
                        {step.description}
                      </p>
                    )}
                  </div>
                </div>
              </button>
            );
          })}

          <div className="flex items-start gap-2.5 rounded-2xl border border-[#082B78]/15 bg-[#EAF7FF] p-4 text-xs leading-relaxed text-[#071526]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#082B78]" aria-hidden="true" />
            <p>
              <strong>Honest Performance Note:</strong> {current.id ? '' : ''}Evaporative air
              coolers are not refrigerant air conditioners. They deliver optimal comfort in suitable
              humidity conditions and well-ventilated spaces with an open window or door for
              cross-ventilation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
