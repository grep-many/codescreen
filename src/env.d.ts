declare namespace NodeJs {
  interface ProcessEnv {
    readonly NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: string;
    readonly CLERK_SECRET_KEY: string;
  }
}
