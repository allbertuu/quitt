import Auth from "@/domain/use-cases/auth";
import { QueryClientProvider } from "@/infra/react-query/client";
import SupabaseAuthService from "@/infra/supabase/auth";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import "../presentation/styles/globals.css";

export default function RootLayout() {
  const auth = new Auth(new SupabaseAuthService());
  auth.signIn();

  return (
    <GestureHandlerRootView>
      <QueryClientProvider>
        <Stack>
          <Stack.Screen
            name="index"
            options={{
              headerShown: false,
            }}
          />
        </Stack>
      </QueryClientProvider>

      <StatusBar animated={true} style="auto" />
    </GestureHandlerRootView>
  );
}
