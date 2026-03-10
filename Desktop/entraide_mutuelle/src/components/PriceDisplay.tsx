import React from 'react';
import { useGetCommission, calculatePriceWithCommission } from '../hooks/useCommission';

interface PriceDisplayProps {
  basePrice: number;
  showCommission?: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const PriceDisplay: React.FC<PriceDisplayProps> = ({
  basePrice,
  showCommission = true,
  className = '',
  size = 'md'
}) => {
  const { commissionRate } = useGetCommission();

  const totalPrice = calculatePriceWithCommission(basePrice, commissionRate);
  const commissionAmount = totalPrice - basePrice;

  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg'
  };

  return (
    <div className={`flex flex-col ${className}`}>
      <span className={`font-bold text-secondary ${sizeClasses[size]}`}>
        {totalPrice.toLocaleString()} F.CFA
      </span>

      {showCommission && commissionRate > 0 && (
        <div className="flex flex-col text-xs text-gray-500">
          <span>Prix de base: {basePrice.toLocaleString()} F.CFA</span>
          <span>Commission ({commissionRate}%): +{commissionAmount.toLocaleString()} F.CFA</span>
        </div>
      )}
    </div>
  );
};

export default PriceDisplay;