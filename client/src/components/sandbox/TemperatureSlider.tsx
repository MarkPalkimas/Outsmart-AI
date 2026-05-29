interface TemperatureSliderProps {
  value: number;
  onChange: (v: number) => void;
}

export default function TemperatureSlider({ value, onChange }: TemperatureSliderProps) {
  return (
    <div>
      <div className="flex justify-between items-center mb-1">
        <label className="text-sm font-bold text-text-secondary">Temperature</label>
        <span className="text-sm font-extrabold text-primary">{value.toFixed(1)}</span>
      </div>
      <input
        type="range"
        min={0}
        max={2}
        step={0.1}
        value={value}
        onChange={e => onChange(parseFloat(e.target.value))}
        className="w-full accent-primary"
      />
      <div className="flex justify-between text-xs text-text-secondary font-semibold mt-1">
        <span>Focused (0.0)</span>
        <span>Creative (2.0)</span>
      </div>
    </div>
  );
}
