// ai_marketing_automation/frontend/src/app/connect/page.tsx

'use client';
import Card from '@/components/Card';

export default function ConnectPage() {
  const open = (provider: string) => {
    window.open(`http://localhost:8000/api/auth/connect/${provider}`, '_blank');
  };

  return (
    <Card title="Connect Social Accounts">
      <p className="small mb-4">Start an OAuth flow to add a social account. For demo these are stubbed endpoints.</p>
      <div className="flex gap-3">
        <button onClick={() => open('facebook')} className="bg-[#1877F2] text-white px-4 py-2 rounded-lg">Facebook</button>
        <button onClick={() => open('linkedin')} className="bg-[#0A66C2] text-white px-4 py-2 rounded-lg">LinkedIn</button>
        <button onClick={() => open('instagram')} className="bg-[#E1306C] text-white px-4 py-2 rounded-lg">Instagram</button>
      </div>
    </Card>
  );
}