import { useState } from 'react';
import { MapPin, Factory, ShieldCheck } from 'lucide-react';
import { BANGLADESH_HUBS } from '../../constants/company';

export default function BangladeshMap({ compact = false }) {
  const [selectedHub, setSelectedHub] = useState(BANGLADESH_HUBS[0]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
      {/* Interactive Stylized Bangladesh Map */}
      <div className="lg:col-span-6">
        <div className="relative rounded-card border border-vyora-border bg-vyora-ivory p-6 sm:p-8">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-vyora-green">
              Bangladesh Manufacturing Clusters
            </span>
            <span className="text-[11px] text-vyora-muted">Click a hub to inspect</span>
          </div>

          <div className="relative w-full aspect-[4/4.5] max-w-[400px] mx-auto">
            {/* Clean Geometric Bangladesh Silhouette SVG */}
            <svg
              viewBox="0 0 100 110"
              className="w-full h-full drop-shadow-sm"
              role="img"
              aria-label="Map of Bangladesh garment manufacturing hubs"
            >
              <path
                d="M34,8 L45,10 L54,18 L66,22 L78,27 L82,36 L72,44 L69,54 L79,66 L86,82 L80,96 L73,90 L68,75 L61,68 L55,79 L44,82 L34,76 L26,65 L24,49 L18,36 L23,22 Z"
                fill="#3D5145"
                fillOpacity="0.14"
                stroke="#3D5145"
                strokeWidth="1.2"
              />
              {/* Subtle connecting supply routes to Chattogram Port */}
              {BANGLADESH_HUBS.filter((h) => h.id !== 'chattogram').map((hub) => (
                <line
                  key={`line-${hub.id}`}
                  x1={hub.x}
                  y1={hub.y}
                  x2={74}
                  y2={74}
                  stroke="#B99A5B"
                  strokeWidth="0.6"
                  strokeDasharray="2 2"
                  opacity={selectedHub.id === hub.id ? '0.95' : '0.35'}
                />
              ))}

              {/* Hub Pins */}
              {BANGLADESH_HUBS.map((hub) => {
                const isActive = selectedHub.id === hub.id;
                return (
                  <g
                    key={hub.id}
                    onClick={() => setSelectedHub(hub)}
                    className="cursor-pointer"
                  >
                    {isActive && (
                      <circle
                        cx={hub.x}
                        cy={hub.y}
                        r="5.5"
                        fill="#B99A5B"
                        fillOpacity="0.28"
                      />
                    )}
                    <circle
                      cx={hub.x}
                      cy={hub.y}
                      r={isActive ? '3.1' : '2.2'}
                      fill={isActive ? '#B99A5B' : '#111111'}
                      stroke="#FFFFFF"
                      strokeWidth="0.9"
                    />
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Hub Selector Pills */}
          <div className="mt-4 flex flex-wrap gap-2 justify-center">
            {BANGLADESH_HUBS.map((hub) => {
              const isActive = selectedHub.id === hub.id;
              return (
                <button
                  key={hub.id}
                  type="button"
                  onClick={() => setSelectedHub(hub)}
                  className={`rounded-btn px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.1em] transition-colors ${
                    isActive
                      ? 'bg-vyora-black text-white'
                      : 'bg-white text-vyora-black/75 border border-vyora-border hover:border-vyora-gold'
                  }`}
                >
                  {hub.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Selected Hub Details & Partner Positioning */}
      <div className="lg:col-span-6 space-y-6">
        {!compact && (
          <div>
            <span className="eyebrow mb-3">Bangladesh Sourcing Network</span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold uppercase leading-[1.08]">
              Bangladesh.
              <br />
              Our Sourcing Ground.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-vyora-muted leading-relaxed">
              Connecting global buyers with selected, audited manufacturing partners across
              Bangladesh’s premier textile and garment export clusters.
            </p>
          </div>
        )}

        {/* Active Hub Card */}
        <div className="rounded-card border border-vyora-border bg-white p-6 shadow-editorial">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-vyora-gold">
                <MapPin className="w-3.5 h-3.5" />
                Active Hub
              </span>
              <h3 className="mt-1 font-display text-2xl font-bold text-vyora-black">
                {selectedHub.name}
              </h3>
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-vyora-green mt-0.5">
                {selectedHub.role}
              </p>
            </div>
            <div className="p-2.5 rounded-card bg-vyora-ivory text-vyora-black">
              <Factory className="w-5 h-5" />
            </div>
          </div>
          <p className="mt-4 text-sm text-vyora-muted leading-relaxed">
            {selectedHub.specialization}
          </p>
        </div>

        {/* Verified Partner Transparency Note */}
        <div className="rounded-card bg-vyora-ivory/80 border border-vyora-border px-5 py-4 flex items-start gap-3.5">
          <ShieldCheck className="w-5 h-5 text-vyora-green shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-vyora-muted leading-relaxed">
            <strong className="text-vyora-black font-semibold">Transparent Partner Model:</strong>{' '}
            Vyora Global operates as an independent sourcing & export partner — matching each order
            to specialized, verified Bangladeshi factories. Detailed factory profiles and audit
            documentation are shared directly with qualified buyers upon enquiry.
          </p>
        </div>
      </div>
    </div>
  );
}

