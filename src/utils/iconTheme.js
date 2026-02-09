export function iconTheme(name) {
  // تم‌های دستی برای آیکون‌های مهم
  const MAP = {
    Leaf:   { accent: "#22c55e", light1: "#bbf7d0", light2: "#4ade80", dark1: "#16a34a", dark2: "#166534" },
    Flame:  { accent: "#f97316", light1: "#ffedd5", light2: "#fdba74", dark1: "#f97316", dark2: "#c2410c" },
    Sun:    { accent: "#eab308", light1: "#fef9c3", light2: "#fde047", dark1: "#eab308", dark2: "#a16207" },
    Moon:   { accent: "#6366f1", light1: "#e0e7ff", light2: "#a5b4fc", dark1: "#6366f1", dark2: "#3730a3" },
    Cloud:  { accent: "#38bdf8", light1: "#e0f2fe", light2: "#7dd3fc", dark1: "#38bdf8", dark2: "#0369a1" },
    Heart:  { accent: "#fb7185", light1: "#ffe4e6", light2: "#fda4af", dark1: "#fb7185", dark2: "#be123c" },
    Gem:    { accent: "#a78bfa", light1: "#f3e8ff", light2: "#c4b5fd", dark1: "#a78bfa", dark2: "#6d28d9" },
    Zap:    { accent: "#facc15", light1: "#fef9c3", light2: "#fde68a", dark1: "#facc15", dark2: "#a16207" },
    Fish:   { accent: "#06b6d4", light1: "#cffafe", light2: "#67e8f9", dark1: "#06b6d4", dark2: "#155e75" },
    Bug:    { accent: "#84cc16", light1: "#ecfccb", light2: "#bef264", dark1: "#84cc16", dark2: "#3f6212" },
    Crown:  { accent: "#f59e0b", light1: "#fffbeb", light2: "#fcd34d", dark1: "#f59e0b", dark2: "#92400e" },
  };

  if (MAP[name]) return MAP[name];

  // fallback: از روی اسم یک رنگ پایدار بساز (برای بقیه آیکون‌ها)
  const palette = [
    { accent: "#22c55e", light1:"#dcfce7", light2:"#86efac", dark1:"#22c55e", dark2:"#166534" },
    { accent: "#38bdf8", light1:"#e0f2fe", light2:"#7dd3fc", dark1:"#38bdf8", dark2:"#075985" },
    { accent: "#a78bfa", light1:"#f3e8ff", light2:"#c4b5fd", dark1:"#a78bfa", dark2:"#6d28d9" },
    { accent: "#fb7185", light1:"#ffe4e6", light2:"#fda4af", dark1:"#fb7185", dark2:"#be123c" },
    { accent: "#f97316", light1:"#ffedd5", light2:"#fdba74", dark1:"#f97316", dark2:"#c2410c" },
    { accent: "#f59e0b", light1:"#fffbeb", light2:"#fcd34d", dark1:"#f59e0b", dark2:"#92400e" },
  ];

  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return palette[h % palette.length];
}
