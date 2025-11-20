import { ReactNode } from "react";

interface GradientCardProps {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  children?: ReactNode;
  gradient?: "orange" | "blue" | "purple";
}

export function GradientCard({
  title,
  subtitle,
  icon,
  children,
  gradient = "orange",
}: GradientCardProps) {
  const gradientClasses = {
    orange: "bg-gradient-to-r from-orange-500 to-red-500",
    blue: "bg-gradient-to-r from-blue-500 to-cyan-500",
    purple: "bg-gradient-to-r from-fuchsia-500 to-purple-500",
  };

  return (
    <div
      className={`${gradientClasses[gradient]} rounded-3xl p-6 shadow-lg text-white`}
    >
      {icon && <div className="mb-4">{icon}</div>}
      <h3 className="text-2xl font-bold mb-2">{title}</h3>
      {subtitle && <p className="text-white/90 mb-4">{subtitle}</p>}
      {children && <div>{children}</div>}
    </div>
  );
}

