import { useEffect, useId, useState, type ReactNode } from "react";
import "../styles/original-works-reader-preferences.css";

const key = "anevum-original-works-reader";
const tones = ["dark", "light", "parchment"] as const;
const sizes = ["standard", "large", "largest"] as const;
const measures = ["standard", "narrow"] as const;
type Preferences = { tone: typeof tones[number]; size: typeof sizes[number]; measure: typeof measures[number] };
const defaults: Preferences = { tone: "dark", size: "standard", measure: "standard" };

function savedPreferences(): Preferences {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? "null") as Partial<Preferences> | null;
    return {
      tone: saved?.tone && tones.includes(saved.tone) ? saved.tone : defaults.tone,
      size: saved?.size && sizes.includes(saved.size) ? saved.size : defaults.size,
      measure: saved?.measure && measures.includes(saved.measure) ? saved.measure : defaults.measure,
    };
  } catch {
    return defaults;
  }
}

export default function OriginalWorksReaderPreferences({ children }: { children: ReactNode }) {
  const id = useId();
  const [preferences, setPreferences] = useState(savedPreferences);
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(preferences)); } catch { /* Reading works with storage disabled. */ }
  }, [preferences]);

  return <div className="ow-reader" data-tone={preferences.tone} data-size={preferences.size} data-measure={preferences.measure}>
    <details className="ow-reader-settings" onKeyDown={event => {
      if (event.key !== "Escape" || !event.currentTarget.open) return;
      event.currentTarget.open = false;
      event.currentTarget.querySelector("summary")?.focus();
    }}>
      <summary>Reading preferences</summary>
      <div className="ow-reader-controls">
        <label htmlFor={id + "-tone"}>Page color
          <select id={id + "-tone"} value={preferences.tone} onChange={event => {
            const tone = tones.find(value => value === event.target.value) ?? defaults.tone;
            setPreferences(current => ({ ...current, tone }));
          }}>
            <option value="dark">Dark</option><option value="light">Light</option><option value="parchment">Parchment</option>
          </select>
        </label>
        <label htmlFor={id + "-size"}>Text size
          <select id={id + "-size"} value={preferences.size} onChange={event => {
            const size = sizes.find(value => value === event.target.value) ?? defaults.size;
            setPreferences(current => ({ ...current, size }));
          }}>
            <option value="standard">Standard</option><option value="large">Large</option><option value="largest">Largest</option>
          </select>
        </label>
        <label htmlFor={id + "-measure"}>Line width
          <select id={id + "-measure"} value={preferences.measure} onChange={event => {
            const measure = measures.find(value => value === event.target.value) ?? defaults.measure;
            setPreferences(current => ({ ...current, measure }));
          }}>
            <option value="standard">Standard</option><option value="narrow">Narrow</option>
          </select>
        </label>
        <button type="button" onClick={() => setPreferences(defaults)}>Reset preferences</button>
      </div>
    </details>
    <div className="ow-reader-paper">{children}</div>
  </div>;
}
