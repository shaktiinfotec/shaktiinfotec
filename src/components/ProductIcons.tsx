import React, { useState } from 'react';
import {
  ShieldCheck,
  Smartphone,
  Globe,
  FileSignature,
  Lock,
  FolderArchive,
  PieChart,
  Truck,
  Repeat,
  UserCheck,
  Printer,
  Scale,
  MonitorCheck,
  BarChart3,
  Handshake,
  MessageSquare,
  Calculator,
  TicketCheck,
  Landmark,
} from 'lucide-react';

interface ProductIconProps {
  iconKey: string;
  className?: string;
}

const CustomProductImageIcon: React.FC<{
  src: string;
  className: string;
  fallback: React.ReactNode;
}> = ({ src, className, fallback }) => {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return <>{fallback}</>;
  }
  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${className} object-contain`}
    />
  );
};

export const ProductIcon: React.FC<ProductIconProps> = ({
  iconKey,
  className = 'w-8 h-8 text-[#056674] stroke-[1.6]',
}) => {
  switch (iconKey) {
    case 'complaint':
      return <TicketCheck className={className} />;
    case 'cyber':
      return (
        <CustomProductImageIcon
          src="/assets/aistudio/Comprehensive_Cyber_Security_Framework_As_per_RBI_Guideline__ff856e38.png"
          className={className}
          fallback={<ShieldCheck className={className} />}
        />
      );
    case 'recon':
      return (
        <CustomProductImageIcon
          src="/assets/aistudio/ATM_Reconciliation_IMPS_POS_ATM_UPI_NEFT_RTGS__60710c8e.png"
          className={className}
          fallback={<Calculator className={className} />}
        />
      );
    case 'whatsapp':
      return (
        <CustomProductImageIcon
          src="/assets/aistudio/Whatsapp_chatbot_for_bank_2960c96d.png"
          className={className}
          fallback={<MessageSquare className={className} />}
        />
      );
    case 'insurance':
      return (
        <CustomProductImageIcon
          src="/assets/aistudio/Insurance_management_system_f16a24fa.png"
          className={className}
          fallback={<Handshake className={className} />}
        />
      );
    case 'mis':
      return <BarChart3 className={className} />;
    case 'cts':
      return <MonitorCheck className={className} />;
    case 'aml':
      return <Scale className={className} />;
    case 'chequePrint':
      return <Printer className={className} />;
    case 'kyc':
      return <UserCheck className={className} />;
    case 'delivery':
      return <Truck className={className} />;
    case 'nachMms':
      return <Repeat className={className} />;
    case 'pdfSigner':
      return <FileSignature className={className} />;
    case 'encryption':
      return <Lock className={className} />;
    case 'dms':
      return <FolderArchive className={className} />;
    case 'share':
      return <PieChart className={className} />;
    case 'mobileBanking':
      return <Smartphone className={className} />;
    case 'internetBanking':
      return <Globe className={className} />;
    default:
      return <Landmark className={className} />;
  }
};

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#f0f7f8] via-slate-50 to-slate-100 border border-slate-200 p-8 text-center ${className}`}
      >
        <Landmark className="w-12 h-12 text-[#056674] stroke-[1.5] mb-3" />
        <p className="font-display font-semibold text-slate-900 text-base">
          {fallbackTitle}
        </p>
        {fallbackSubtitle && (
          <p className="text-xs text-slate-500 mt-1 max-w-xs">{fallbackSubtitle}</p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
