import { StreamVideoProvider } from "@/providers";

function Layout({ children }: { children: React.ReactNode }) {
  return <StreamVideoProvider>{children}</StreamVideoProvider>;
}
export default Layout;
