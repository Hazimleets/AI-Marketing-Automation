// ai_marketing_automation/frontend/src/components/Card.tsx

import React from 'react';

export default function Card({ children, title }: { children: React.ReactNode; title?: string }) {
  return (
    <div className="card">
      {title && <h3 className="text-lg font-semibold mb-3 text-slate-800">{title}</h3>}
      <div>{children}</div>
    </div>
  );
}

