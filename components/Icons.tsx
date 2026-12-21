import { Landmark, Sprout, Snowflake, Gamepad2, MessagesSquare, Clapperboard, Plus, CircleAlert, FlaskConical, Lightbulb, ArrowRight, Menu, X, House, LayoutGrid, Flag, Users, Share2, Check, Sun, Moon, type LucideIcon } from "lucide-react";

const MAP: Record<string, LucideIcon> = {
  fintech: Landmark, agritech: Sprout, preservation: Snowflake, gaming: Gamepad2, socials: MessagesSquare, entertainment: Clapperboard,
  more: Plus, problem: CircleAlert, test: FlaskConical, idea: Lightbulb, arrow: ArrowRight, menu: Menu, close: X,
  home: House, build: LayoutGrid, road: Flag, users: Users, share: Share2, check: Check, sun: Sun, moon: Moon,
};

/** Icons come from Lucide (lucide.dev). */
export function Icon({ name, size = 24 }: { name: string; size?: number }) {
  const I = MAP[name]; if (!I) return null;
  return <I width={size} height={size} strokeWidth={2} aria-hidden />;
}
