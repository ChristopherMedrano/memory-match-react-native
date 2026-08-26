import { createNativeStackNavigator } from "@react-navigation/native-stack";
import type { NativeStackNavigationOptions } from "@react-navigation/native-stack";
import { DefaultTheme } from "@react-navigation/native";
import type { Theme } from "@react-navigation/native";
import { GameScreen } from "../games/memory/screens/GameScreen";
import { CharacterDetailScreen } from "../screens/CharacterDetailScreen";
import { DeckSelectScreen } from "../screens/DeckSelectScreen";
import { GalleryScreen } from "../screens/GalleryScreen";
import { HomeScreen } from "../screens/HomeScreen";

export type RootStackParamList = {
  Home: undefined;
  DeckSelect: undefined;
  Game: { deckId: string; levelId: string; deckTitle?: string };
  Gallery: undefined;
  CharacterDetail: { characterId: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const transparentNavigationTheme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: "transparent",
  },
};

export const transparentNavigationScreenOptions: NativeStackNavigationOptions = {
  contentStyle: { backgroundColor: "transparent" },
  // We render our own nav bar inside each screen (see ScreenHeader) so the back
  // button lives in normal layout flow — no native-header clipping or chrome.
  // The skin gradient shows through because the content background is transparent.
  headerShown: false,
};

export const homeNavigationScreenOptions: NativeStackNavigationOptions = {
  headerShown: false,
  title: "Home",
};

export function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={transparentNavigationScreenOptions}>
      <Stack.Screen name="Home" options={homeNavigationScreenOptions}>
        {({ navigation }) => (
          <HomeScreen
            onGallery={() => navigation.navigate("Gallery")}
            onPlay={() => navigation.navigate("DeckSelect")}
          />
        )}
      </Stack.Screen>
      <Stack.Screen name="DeckSelect" options={{ title: "Choose Level" }}>
        {({ navigation }) => (
          <DeckSelectScreen
            onBack={() => navigation.goBack()}
            onSelectLevel={(deckId, levelId, deckTitle) =>
              navigation.navigate("Game", { deckId, levelId, deckTitle })
            }
          />
        )}
      </Stack.Screen>
      <Stack.Screen name="Game" options={{ title: "Memory" }}>
        {({ navigation, route }) => (
          <GameScreen onBack={() => navigation.goBack()} route={route} />
        )}
      </Stack.Screen>
      <Stack.Screen name="Gallery" options={{ title: "Gallery" }}>
        {({ navigation }) => (
          <GalleryScreen
            onBack={() => navigation.goBack()}
            onOpenCharacter={(characterId) =>
              navigation.navigate("CharacterDetail", { characterId })
            }
          />
        )}
      </Stack.Screen>
      <Stack.Screen name="CharacterDetail" options={{ title: "Character" }}>
        {({ navigation, route }) => (
          <CharacterDetailScreen onBack={() => navigation.goBack()} route={route} />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
}
