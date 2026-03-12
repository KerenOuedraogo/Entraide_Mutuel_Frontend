import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { MouseEventHandler } from 'react';

interface AdminBackButtonProps {
  to: string;
  label?: string;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}

const AdminBackButton = ({ to, label = 'Retour', className = '', onClick }: AdminBackButtonProps) => {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`btn btn-sm md:btn-md btn-outline btn-secondary gap-2 mb-4 ${className}`.trim()}
    >
      <ArrowLeft size={16} />
      {label}
    </Link>
  );
};

export default AdminBackButton;
