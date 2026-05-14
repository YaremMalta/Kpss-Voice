import { Platform } from "react-native";

const tintColorLight = "#6C5CE7";
const tintColorDark = "#6C5CE7";

export const Colors = {
  light: {
    text: "#660012",
    background: "#FFFFFF",

    tint: tintColorLight,
    icon: "#660012",
    tabIconDefault: "#A0A0A0",
    tabIconSelected: tintColorLight,

    // CUSTOM COLORS
    historyCard: "#FFCCD5",
    primary: "#6C5CE7",
    wrong: "#FF6B6B",
    border: "#E0E0E0",
  },

  dark: {
    text: "#FFFFFF",
    background: "#181051",

    tint: tintColorDark,
    icon: "#FFFFFF",
    tabIconDefault: "#A0A0A0",
    tabIconSelected: tintColorDark,

    // CUSTOM COLORS
    historyCard: "#FFCCD5",
    primary: "#6C5CE7",
    wrong: "#FF6B6B",
    border: "#2A2A5A",
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: "system-ui",
    serif: "ui-serif",
    rounded: "ui-rounded",
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded:
      "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});