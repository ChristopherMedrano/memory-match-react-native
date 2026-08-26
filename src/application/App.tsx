import { Fredoka_500Medium } from "@expo-google-fonts/fredoka/500Medium";
import { Fredoka_600SemiBold } from "@expo-google-fonts/fredoka/600SemiBold";
import { Fredoka_700Bold } from "@expo-google-fonts/fredoka/700Bold";
import { Nunito_600SemiBold } from "@expo-google-fonts/nunito/600SemiBold";
import { Nunito_700Bold } from "@expo-google-fonts/nunito/700Bold";
import { Nunito_800ExtraBold } from "@expo-google-fonts/nunito/800ExtraBold";
import { NavigationContainer } from "@react-navigation/native";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { preloadBundledAssets } from "../content/preloadAssets";
import { SkinBackground } from "../ui/SkinBackground";
import { WebPresentationShell } from "../ui/WebPresentationShell";
import { AppNavigator, transparentNavigationTheme } from "./navigation";

void SplashScreen.preventAutoHideAsync();

export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    Fredoka_500Medium,
    Fredoka_600SemiBold,
    Fredoka_700Bold,
    Nunito_600SemiBold,
    Nunito_700Bold,
    Nunito_800ExtraBold,
  });

  useEffect(() => {
    void preloadBundledAssets().catch((error: unknown) => {
      console.warn("Unable to preload bundled assets", error);
    });
  }, []);

  useEffect(() => {
    if (fontsLoaded || fontError) {
      void SplashScreen.hideAsync();
    }
  }, [fontError, fontsLoaded]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <WebPresentationShell>
        <SkinBackground>
          <SafeAreaProvider>
            <NavigationContainer theme={transparentNavigationTheme}>
              <AppNavigator />
            </NavigationContainer>
          </SafeAreaProvider>
        </SkinBackground>
      </WebPresentationShell>
    </GestureHandlerRootView>
  );
}
