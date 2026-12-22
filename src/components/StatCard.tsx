import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: ReactNode;
  unit?: string;
  description?: string;
  progress?: number;
}

const StatCard = ({
  icon: Icon,
  label,
  value,
  unit,
  description,
  progress,
}: StatCardProps) => {
  return (
    <div className="stat-card">
      <div className="stat-label">
        <Icon size={19} />
        {label}
      </div>

      <strong>
        {value}

        {unit && <span>{unit}</span>}
      </strong>

      {progress !== undefined && (
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      )}

      {description && <small>{description}</small>}
    </div>
  );
};
export default StatCard;
