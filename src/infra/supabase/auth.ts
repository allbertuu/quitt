import { AuthService } from "@/domain/use-cases/auth";
import { supabaseClient } from "./client";

export default class SupabaseAuthService implements AuthService {
  async signIn() {
    const {
      data: { user },
    } = await supabaseClient.auth.getUser();

    if (!user) {
      const { error } = await supabaseClient.auth.signInAnonymously();

      if (error) {
        throw new Error(error.message);
      }
    }
  }
}
