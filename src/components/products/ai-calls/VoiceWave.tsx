const BARS = [0, 1, 2, 3, 4, 5] as const;

export function VoiceWave({ active, label }: { active: boolean; label: string }) {
  return (
    <span className={active ? "ac-wave is-on" : "ac-wave"} role="img" aria-label={label}>
      {BARS.map((bar) => (
        <i key={bar} />
      ))}
    </span>
  );
}
