// src/utils/fixTailwindColors.js
export function fixTailwindColors(color) {
  const allowedColors = [
    "red", "blue", "green", "yellow", "purple", "pink",
    "gray", "indigo", "teal", "orange", "lime", "cyan"
  ];
  return allowedColors.includes(color) ? color : "gray"; // fallback to gray
}
