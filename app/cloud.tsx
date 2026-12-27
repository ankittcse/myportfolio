import { Cloud, Database, Terminal, GitBranch } from "lucide-react";
import { useState } from "react";

const nodes = [
  [111, 92, Terminal, "Backend", "FastAPI · Express.js · REST APIs"],
  [485, 114, Cloud, "Cloud", "AWS · Azure · Terraform"],
  [85, 335, Database, "Data", "Redis Streams · MySQL · Supabase"],
  [500, 363, GitBranch, "DevOps", "Docker · GitHub Actions · Ansible"],
] as const;

export default function Diagram() {
  const [active, set] = useState(-1);
  return (
    <div className="art" role="group" aria-label="Explore my engineering stack">
      <svg viewBox="0 0 600 480" aria-hidden="true">
        <defs>
          <pattern
            id="grid"
            width="52"
            height="30"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 0L52 30M52 0L0 30"
              stroke="#628ed9"
              strokeOpacity=".22"
              strokeWidth=".75"
            />
            <circle r="1.4" cx="26" cy="15" fill="#70a6fb" opacity=".45" />
          </pattern>
          <radialGradient id="fade">
            <stop offset=".36" stopColor="white" />
            <stop offset="1" />
          </radialGradient>
          <mask id="mask">
            <ellipse cx="300" cy="240" rx="320" ry="265" fill="url(#fade)" />
          </mask>
          <linearGradient id="arc" x2="100%" y2="80%">
            <stop stopColor="#7bdcff" />
            <stop offset=".45" stopColor="#3667ec" stopOpacity=".25" />
            <stop offset="1" stopColor="#8dbdff" />
          </linearGradient>
        </defs>
        <rect width="600" height="480" fill="url(#grid)" mask="url(#mask)" />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={"rotate(" + [-23, 24, 0][i] + " 300 241)"}>
            <ellipse
              cx="300"
              cy="241"
              rx={i === 2 ? 256 : 288}
              ry={i === 2 ? 192 : 125}
              fill="none"
              stroke="url(#arc)"
              strokeWidth={i === 2 ? 1 : 1.25}
              opacity={i === 2 ? 0.35 : 0.7}
              strokeDasharray={i === 2 ? "3 6" : undefined}
            />
            {i !== 2 && (
              <g className="orbiter">
                <circle cx="0" cy="0" r="3" fill="#ccf6ff" />
              </g>
            )}
          </g>
        ))}
        {Array.from({ length: 60 }, (_, i) => (
          <circle
            key={i}
            cx={42 + ((i * 67) % 516)}
            cy={38 + ((i * i * 23) % 400)}
            r={i % 6 === 0 ? 1.7 : 0.86}
            opacity={0.24 + (i % 5) * 0.13}
            fill="#82bdff"
          />
        ))}
      </svg>
      <img
        className="chip"
        alt="AK monogram on a floating stack of blue processors"
        src="/ak-chip.webp"
        width="960"
        height="960"
        fetchPriority="high"
      />
      {nodes.map(([x, y, Icon, label], i) => (
        <button
          key={label}
          type="button"
          className="satellite"
          style={{ left: x / 6 + "%", top: y / 4.8 + "%" }}
          aria-pressed={active === i}
          onMouseEnter={() => set(i)}
          onMouseLeave={() => set(-1)}
          onClick={() => set(i)}
          onFocus={() => set(i)}
          onBlur={() => set(-1)}
          onKeyDown={(e) => {
            if (e.key === "Escape") set(-1);
          }}
        >
          <Icon />
          <span>{label}</span>
        </button>
      ))}
      <div role="status">{active >= 0 && nodes[active][4]}</div>
    </div>
  );
}
