import clsx from "clsx";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  type: "appointments" | "pending" | "cancelled";
  count: number;
  label: string;
  icon: LucideIcon;
}

const StatCard = ({ type, count = 0, label, icon: Icon }: StatCardProps) => {
  const iconColers = {
    appointments: "text-yellow-300",
    pending: "text-indigo-900",
    cancelled: "text-rose-500",
  }
 
  return (
    <div
      className={clsx("stat-card", {
        "bg-appointments": type === "appointments",
        "bg-pending": type === "pending",
        "bg-cancelled": type === "cancelled",
      })}
    >
      <div className="flex items-center gap-4">
       <Icon className={clsx("w-18 h-18", iconColers[type])} />
        <h2 className="text-32-bold text-white">{count}</h2>
      </div>
      <p className="text-16-semibold text-white">{label}</p>
    </div>
  );
};

export default StatCard;
