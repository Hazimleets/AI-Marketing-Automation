// ai_marketing_automation/frontend/src/components/Button.tsx

import React from 'react';

export default function Button({ children, className = '', ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button {...props} className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 font-medium transition ${className}`}>
      {children}
    </button>
  );
}


