import RetroScreen from "./RetroScreen";

const MAC_VISUALS = new Set(["mac1", "macpaint", "macos9", "hypercard"]);

export default function Crt({ visual, title, year, className = "" }: { visual: string; title: string; year: number; className?: string }) {
  return (
    <div className={"crt " + (MAC_VISUALS.has(visual) ? "mac " : "") + className}>
      <div className="glass">
        <RetroScreen visual={visual} title={title} year={year} />
      </div>
    </div>
  );
}

