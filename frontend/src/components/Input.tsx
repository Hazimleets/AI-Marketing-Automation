// ai_marketing_automation/frontend/src/components/Input.tsx

import React from 'react';

export default function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input {...props} className={`border border-gray-200 rounded-md p-2 w-full focus:ring-2 focus:ring-brand outline-none ${props.className || ''}`} />
  );
}

