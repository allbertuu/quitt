import { QueryClientProvider } from "@/infra/react-query/client";
import { Stack } from "expo-router";
import "../presentation/styles/globals.css";
import Auth from "@/domain/use-cases/auth";
import SupabaseAuthService from "@/infra/supabase/auth";

export default function RootLayout() {
  const auth = new Auth(new SupabaseAuthService());
  auth.signIn()

  return (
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
  );
}
