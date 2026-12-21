import { Nav } from "./Nav";
import { Footer } from "./Footer";
import { Dock } from "./Dock";
import { Touch } from "./Touch";

export function Shell({ children }: { children: React.ReactNode }) {
  return (<><Touch /><Nav /><main id="main">{children}</main><Footer /><Dock /></>);
}
