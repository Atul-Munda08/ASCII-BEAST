const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

const newSettings = `  const [settings, setSettings] = useState({
    resolution: 90,
    speed: 1,
    colorMode: 'rgb' as 'rgb' | 'matrix' | 'monochrome' | 'amber' | 'cyberpunk' | 'custom' | 'vaporwave' | 'heatmap',
    effect: 'wave' as 'wave' | 'glitch' | 'none' | 'edges',
    customChars: "Ñ@#W$9876543210?!abc;:+=-,._ ",
    customColor: '#00ff00',
    audioReactive: false,
    contrast: 1,
    brightness: 1,
    crtMode: false,
    interactive: false,
    depth3D: false,
    layerMode: 'solid' as 'solid' | 'transparent' | 'original' | 'custom',
    bgImageUrl: "",
    bgOpacity: 0.3,
    motionBlur: false,
    bloomIntensity: 0,
  });

  const DEFAULT_PRESETS: Record<string, typeof settings> = {
    "Default": {
      resolution: 90, speed: 1, colorMode: 'rgb', effect: 'wave', customChars: "Ñ@#W$9876543210?!abc;:+=-,._ ", customColor: '#00ff00', audioReactive: false, contrast: 1, brightness: 1, crtMode: false, interactive: false, depth3D: false, layerMode: 'solid', bgImageUrl: "", bgOpacity: 0.3, motionBlur: false, bloomIntensity: 0
    },
    "Cyber Terminal": {
      resolution: 120, speed: 1, colorMode: 'cyberpunk', effect: 'none', customChars: "01", customColor: '#00ff00', audioReactive: true, contrast: 1.2, brightness: 1.2, crtMode: true, interactive: false, depth3D: true, layerMode: 'solid', bgImageUrl: "", bgOpacity: 0.3, motionBlur: true, bloomIntensity: 5
    }
  };

  const [savedPresets, setSavedPresets] = useState<Record<string, typeof settings>>(() => {
    try {
      const saved = localStorage.getItem('ascii_presets');
      return saved ? JSON.parse(saved) : DEFAULT_PRESETS;
    } catch {
      return DEFAULT_PRESETS;
    }
  });
  const [activePreset, setActivePreset] = useState<string>('Default');

  const handleSavePreset = () => {
     const name = prompt("Enter preset name:");
     if (name) {
        const updated = { ...savedPresets, [name]: settings };
        setSavedPresets(updated);
        localStorage.setItem('ascii_presets', JSON.stringify(updated));
        setActivePreset(name);
     }
  };

  const loadPreset = (name: string) => {
     if (savedPresets[name]) {
        setSettings(savedPresets[name]);
        setActivePreset(name);
     }
  };`;

code = code.replace(/const \[settings, setSettings\] = useState\(\{[\s\S]*?bgOpacity: 0\.3,\n  \}\);/, newSettings);
fs.writeFileSync('src/App.tsx', code);
