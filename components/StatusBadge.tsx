import clsx from "clsx";
import {  CalendarOff, CalendarRange, ClipboardClock } from "lucide-react";
import React from "react";

const StatusBadge = ({ status }: { status: Status }) => {
  const getIcon = (status: Status) => {
    switch (status) {
      case "scheduled":
        return <CalendarRange className="w-6 h-6 text-white" />;
      case "pending":
        return <ClipboardClock className="w-6 h-6 text-white" />;

      case "cancelled":
        return <CalendarOff className="w-6 h-6  text-white" />;
    }
  };

  return (
    <div
      className={clsx("status-badge", {
        "bg-green-600": status === "scheduled",
        "bg-blue-600": status === "pending",
        "bg-red-600": status === "cancelled",
      })}
    >
      {getIcon(status)}
    </div>
  );
};

export default StatusBadge;
