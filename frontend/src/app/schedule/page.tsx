// ai_marketing_automation/frontend/src/app/schedule/page.tsx

'use client';
import { useState, useEffect } from 'react';
import Card from '@/components/Card';
import Button from '@/components/Button';
import axios from 'axios';

export default function SchedulePage() {
  const [contentId, setContentId] = useState('');
  const [accountId, setAccountId] = useState('');
  const [caption, setCaption] = useState('');
  const [time, setTime] = useState('');
  const [accounts, setAccounts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // Fetch available social accounts
  useEffect(() => {
    axios
      .get('http://localhost:8000/api/accounts')
      .then(r => setAccounts(r.data))
      .catch(() => setAccounts([]));
  }, []);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // 🧠 simple front-end validation
    if (!contentId || !accountId || !caption || !time) {
      alert('⚠️ Please fill all fields before scheduling.');
      return;
    }

    setLoading(true);
    const data = new URLSearchParams();
    data.append('content_id', contentId);
    data.append('social_account_id', accountId);
    data.append('caption', caption);
    data.append('scheduled_time', time);

    try {
      const res = await axios.post('http://localhost:8000/api/schedule', data);
      alert(`✅ Scheduled successfully! Post ID: ${res.data.post_id}`);
      setContentId('');
      setAccountId('');
      setCaption('');
      setTime('');
    } catch (err: any) {
      alert('❌ Error: ' + (err?.response?.data?.detail || err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card title="Schedule a Post">
      <form onSubmit={submit} className="space-y-3">
        <input
          value={contentId}
          onChange={e => setContentId(e.target.value)}
          placeholder="Content ID"
          className="border p-2 rounded-md w-full"
        />

        <select
          value={accountId}
          onChange={e => setAccountId(e.target.value)}
          className="border p-2 rounded-md w-full"
        >
          <option value="">Select account (or paste account id)</option>
          {accounts.map(a => (
            <option key={a.id} value={a.id}>
              {a.provider} — {a.display_name || a.account_id}
            </option>
          ))}
        </select>

        <textarea
          value={caption}
          onChange={e => setCaption(e.target.value)}
          placeholder="Caption"
          className="border p-2 rounded-md w-full"
        />

        <input
          value={time}
          onChange={e => setTime(e.target.value)}
          placeholder="ISO time — e.g. 2025-10-15T11:00:00+00:00"
          className="border p-2 rounded-md w-full"
        />

        <div className="flex gap-2">
          <Button className="bg-brand text-white" type="submit" disabled={loading}>
            {loading ? 'Scheduling...' : 'Schedule'}
          </Button>
          <Button
            type="button"
            className="bg-gray-100"
            onClick={() => {
              setContentId('');
              setAccountId('');
              setCaption('');
              setTime('');
            }}
          >
            Reset
          </Button>
        </div>
      </form>

      <p className="small mt-3">
        Scheduler checks every 30s on backend; use ISO timezone-aware times to ensure correct behavior.
      </p>

      {accounts.length === 0 && (
        <p className="small mt-2 text-red-500">
          ⚠️ No accounts found. Add one first (run backend setup script).
        </p>
      )}
    </Card>
  );
}
