import {
  Sparkles, Rocket, Users, TrendingUp, Target, Award, Lightbulb, Globe,
  Network, Brain, Zap, Compass, Mic, Layers, UserCheck, Handshake,
} from "lucide-react"

/**
 * Icons selectable for admin-managed list items (Benefit.icon, stored as the
 * lucide icon name). Add a name here and it becomes available in the admin
 * icon picker and on the public site.
 */
const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Sparkles, Rocket, Users, TrendingUp, Target, Award, Lightbulb, Globe,
  Network, Brain, Zap, Compass, Mic, Layers, UserCheck, Handshake,
}

export const ICON_NAMES = Object.keys(ICONS)

export function BenefitIcon({ name, className }: { name?: string | null; className?: string }) {
  const Icon = (name && ICONS[name]) || Sparkles
  return <Icon className={className} />
}
