import { ArrowLeft, ArrowRight, ArrowDown, ArrowUp, Pause, Space } from 'lucide-react';

export default function ControlsLegend() {
  const controls = [
    { icon: ArrowLeft, label: 'Move Left', key: '←' },
    { icon: ArrowRight, label: 'Move Right', key: '→' },
    { icon: ArrowDown, label: 'Soft Drop', key: '↓' },
    { icon: ArrowUp, label: 'Rotate', key: '↑' },
    { icon: Space, label: 'Hard Drop', key: 'SPACE' },
    { icon: Pause, label: 'Pause', key: 'P' },
  ];

  return (
    <div className="bg-gray-900 bg-opacity-80 p-4 rounded-lg border border-blue-400 shadow-[0_0_15px_rgba(0,128,255,0.3)]">
      <h3 className="text-blue-400 font-bold mb-3 text-center tracking-wider">CONTROLS</h3>
      <div className="space-y-2">
        {controls.map(({ icon: Icon, label, key }) => (
          <div key={label} className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-2">
              <Icon size={16} className="text-blue-300" />
              <span className="text-gray-300">{label}</span>
            </div>
            <span className="text-blue-300 font-mono text-xs bg-gray-800 px-2 py-1 rounded">
              {key}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}