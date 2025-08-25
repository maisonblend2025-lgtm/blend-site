import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}","./pages/**/*.{js,ts,jsx,tsx,mdx}","./components/**/*.{js,ts,jsx,tsx,mdx}","./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { blendred:"#c9252b", blendcream:"#f8f3e6", ink:"#111111" } } },
  plugins: [],
};
export default config;