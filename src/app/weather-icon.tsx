type WeatherKind =
  | "sun"
  | "partly"
  | "cloud"
  | "fog"
  | "drizzle"
  | "rain"
  | "sleet"
  | "snow"
  | "thunder"
  | "unknown";

function weatherKind(code: number): WeatherKind {
  if (code === 0 || code === 1) {
    return "sun";
  }

  if (code === 2) {
    return "partly";
  }

  if (code === 3) {
    return "cloud";
  }

  if (code === 45 || code === 48) {
    return "fog";
  }

  if (code === 51 || code === 53 || code === 55) {
    return "drizzle";
  }

  if (code === 56 || code === 57 || code === 66 || code === 67) {
    return "sleet";
  }

  if (
    code === 61 ||
    code === 63 ||
    code === 65 ||
    code === 80 ||
    code === 81 ||
    code === 82
  ) {
    return "rain";
  }

  if (
    code === 71 ||
    code === 73 ||
    code === 75 ||
    code === 77 ||
    code === 85 ||
    code === 86
  ) {
    return "snow";
  }

  if (code === 95 || code === 96 || code === 99) {
    return "thunder";
  }

  return "unknown";
}

const KIND_CLASS: Record<WeatherKind, string> = {
  sun: "text-amber-500",
  partly: "text-amber-500",
  cloud: "text-zinc-400",
  fog: "text-zinc-400",
  drizzle: "text-sky-500",
  rain: "text-sky-600",
  sleet: "text-cyan-500",
  snow: "text-sky-300",
  thunder: "text-violet-500",
  unknown: "text-zinc-400",
};

function IconSvg({ kind }: { kind: WeatherKind }) {
  if (kind === "sun") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-full w-full">
        <circle cx="12" cy="12" r="4" fill="currentColor" />
        <path
          d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.1 5.1l1.6 1.6M17.3 17.3l1.6 1.6M18.9 5.1l-1.6 1.6M6.7 17.3l-1.6 1.6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (kind === "partly") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-full w-full">
        <circle cx="8.5" cy="8.5" r="3" fill="currentColor" />
        <path
          d="M8.5 3.2v1.4M3.2 8.5h1.4M4.7 4.7l1 1"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M8 18.5h9.2a3.3 3.3 0 0 0 .3-6.6 4.4 4.4 0 0 0-8.4-1.2A3.4 3.4 0 0 0 8 18.5Z"
          fill="currentColor"
          className="text-zinc-400"
        />
      </svg>
    );
  }

  if (kind === "cloud" || kind === "unknown") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-full w-full">
        <path
          d="M7.2 18.5h10a3.6 3.6 0 0 0 .3-7.2 4.8 4.8 0 0 0-9.2-1.3A3.7 3.7 0 0 0 7.2 18.5Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  if (kind === "fog") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-full w-full">
        <path
          d="M7.2 14.2h10a3.6 3.6 0 0 0 .3-7.2 4.8 4.8 0 0 0-9.2-1.3A3.7 3.7 0 0 0 7.2 14.2Z"
          fill="currentColor"
        />
        <path
          d="M5 17.2h14M7 20h10"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (kind === "drizzle" || kind === "rain") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-full w-full">
        <path
          d="M7.2 13.4h10a3.6 3.6 0 0 0 .3-7.2 4.8 4.8 0 0 0-9.2-1.3A3.7 3.7 0 0 0 7.2 13.4Z"
          fill="currentColor"
          className="text-zinc-400"
        />
        <path
          d={
            kind === "drizzle"
              ? "M9 16.2v2.4M12 16.8v2.4M15 16.2v2.4"
              : "M8.8 15.8 7.6 20.2M12 15.8 10.8 20.2M15.2 15.8 14 20.2"
          }
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (kind === "sleet" || kind === "snow") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-full w-full">
        <path
          d="M7.2 13.4h10a3.6 3.6 0 0 0 .3-7.2 4.8 4.8 0 0 0-9.2-1.3A3.7 3.7 0 0 0 7.2 13.4Z"
          fill="currentColor"
          className="text-zinc-400"
        />
        <path
          d="M9 16.8v3.2M12 16.2v3.6M15 16.8v3.2M8.1 18.4h1.8M11.1 18h1.8M14.1 18.4h1.8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-full w-full">
      <path
        d="M7.2 13h10a3.6 3.6 0 0 0 .3-7.2 4.8 4.8 0 0 0-9.2-1.3A3.7 3.7 0 0 0 7.2 13Z"
        fill="currentColor"
        className="text-zinc-400"
      />
      <path
        d="M12.4 13.8 10 17.8h2.2L11 21.2 15.2 16.2h-2.3l1.3-2.4Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function WeatherIcon({
  code,
  label,
  className = "h-5 w-5",
}: {
  code: number;
  label: string;
  className?: string;
}) {
  const kind = weatherKind(code);

  return (
    <span
      role="img"
      aria-label={label}
      title={label}
      className={`inline-flex shrink-0 ${KIND_CLASS[kind]} ${className}`}
    >
      <IconSvg kind={kind} />
    </span>
  );
}
