export const tagColors = {
  laravel: "orange",
  php: "orange",
  react: "orange",
  "next.js": "yellow",
  js: "yellow",
  css: "purple",
  tailwind: "cyan",
  mysql: "gray",
  luau: "blue",
  roblox: "green",
  python: "orange",
  vercel: "gray",
  "d3.js": "purple",
  whiteboard: "blue",
  test: "cyan",
  idk: "gray",
  "i'm a tag :d": "yellow",
  lua: "light-blue",
  love2d: "pink",
  didzis: "pink",
  "no clue": "pink" 
};

export function tagColor(label) {
  return tagColors[label.toLowerCase()] ?? "gray";
}