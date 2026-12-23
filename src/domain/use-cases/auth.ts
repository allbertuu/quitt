export interface AuthService {
  signIn: () => Promise<void>;
}

export default class Auth {
  constructor(private service: AuthService) {}

  async signIn() {
    try {
      await this.service.signIn();
    } catch (error) {
      throw new Error(String(error));
    }
  }
}
