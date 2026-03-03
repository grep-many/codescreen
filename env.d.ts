declare namespace NodeJS {
  interface ProcessEnv {
    readonly NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: string;
    readonly CLERK_SECRET_KEY: string;
    readonly NEXT_PUBLIC_STREAM_API_KEY: string;
    readonly STREAM_SECRET_KEY: string;
    readonly CONVEX_DEPLOYMENT: string;
    readonly NEXT_PUBLIC_CONVEX_URL: string;
    readonly NEXT_PUBLIC_CONVEX_SITE_URL: string;
    readonly CONVEX_TMPDIR: string;
    readonly CLERK_ISSUER: string;
    readonly CLERK_WEBHOOK_SECRET: string;
  }
}
