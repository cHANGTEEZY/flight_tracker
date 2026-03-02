import React from "react";
import { View } from "react-native";
import { useColorScheme as useNativewindColorScheme, vars } from "nativewind";

type Theme = "light" | "dark" | "system";

type ThemeContextValue = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  isDark: boolean;
};

const ThemeContext = React.createContext<ThemeContextValue | undefined>(
  undefined
);

type ThemeProviderProps = {
  children: React.ReactNode;
};

// Mirror the values defined in global.css — these are the native equivalents
// since CSS :root / .dark selectors don't work in React Native.
const lightThemeVars = vars({
  "--background": "0 0% 100%",
  "--foreground": "240 10% 3.9%",
  "--card": "0 0% 100%",
  "--card-foreground": "240 10% 3.9%",
  "--popover": "0 0% 100%",
  "--popover-foreground": "240 10% 3.9%",
  "--primary": "240 5.9% 10%",
  "--primary-foreground": "0 0% 98%",
  "--secondary": "240 4.8% 95.9%",
  "--secondary-foreground": "240 5.9% 10%",
  "--muted": "240 4.8% 95.9%",
  "--muted-foreground": "240 3.8% 45%",
  "--accent": "240 4.8% 95.9%",
  "--accent-foreground": "240 5.9% 10%",
  "--destructive": "0 84.2% 60.2%",
  "--destructive-foreground": "0 0% 98%",
  "--border": "240 5.9% 90%",
  "--input": "240 5.9% 90%",
  "--ring": "240 5% 64.9%",
});

const darkThemeVars = vars({
  "--background": "240 10% 3.9%",
  "--foreground": "0 0% 98%",
  "--card": "240 10% 3.9%",
  "--card-foreground": "0 0% 98%",
  "--popover": "240 10% 3.9%",
  "--popover-foreground": "0 0% 98%",
  "--primary": "0 0% 98%",
  "--primary-foreground": "240 5.9% 10%",
  "--secondary": "240 3.7% 15.9%",
  "--secondary-foreground": "0 0% 98%",
  "--muted": "240 3.7% 15.9%",
  "--muted-foreground": "240 5% 64.9%",
  "--accent": "240 3.7% 15.9%",
  "--accent-foreground": "0 0% 98%",
  "--destructive": "0 62.8% 30.6%",
  "--destructive-foreground": "0 0% 98%",
  "--border": "240 3.7% 15.9%",
  "--input": "240 3.7% 15.9%",
  "--ring": "240 4.9% 83.9%",
});

export function ThemeProvider({ children }: ThemeProviderProps) {
  const { colorScheme, setColorScheme } = useNativewindColorScheme();
  const [theme, setThemeState] = React.useState<Theme>("system");

  React.useEffect(() => {
    setColorScheme(theme);
  }, [theme, setColorScheme]);

  const effectiveScheme =
    theme === "system" ? (colorScheme ?? "light") : theme;

  const value = React.useMemo(
    () => ({
      theme,
      setTheme: setThemeState,
      isDark: effectiveScheme === "dark",
    }),
    [theme, effectiveScheme]
  );

  return (
    <ThemeContext.Provider value={value}>
      <View
        style={[
          { flex: 1 },
          effectiveScheme === "dark" ? darkThemeVars : lightThemeVars,
        ]}
      >
        {children}
      </View>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = React.useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return ctx;
}
