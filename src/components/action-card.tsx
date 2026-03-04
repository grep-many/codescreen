import { QuickActionType } from "@/constants";
import { Card } from "./ui/card";

// some weird tw bug, but this is how it works
// from-orange-500/10 via-orange-500/5 to-transparent
// from-blue-500/10 via-blue-500/5 to-transparent
// from-purple-500/10 via-purple-500/5 to-transparent
// from-primary/10 via-primary/5 to-transparent

export function ActionCard({ action, onClick }: { action: QuickActionType; onClick: () => void }) {
  return (
    <Card
      className="group hover:border-primary/50 relative cursor-pointer overflow-hidden transition-all duration-300 hover:shadow-lg"
      onClick={onClick}
    >
      {/* ACTION GRADIENT */}
      <div
        className={`absolute inset-0 bg-linear-to-br ${action.gradient} opacity-100 transition-opacity group-hover:opacity-50`}
      />

      {/* ACTION CONTENT WRAPPER */}
      <div className="relative size-full p-6">
        <div className="space-y-3">
          {/* ACTION ICON */}
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-full bg-${action.color}/10 transition-transform group-hover:scale-110`}
          >
            <action.icon className={`h-6 w-6 text-${action.color}`} />
          </div>

          {/* ACTION DETAILS */}
          <div className="space-y-1">
            <h3 className="group-hover:text-primary text-xl font-semibold transition-colors">
              {action.title}
            </h3>
            <p className="text-muted-foreground text-sm">{action.description}</p>
          </div>
        </div>
      </div>
    </Card>
  );
}
