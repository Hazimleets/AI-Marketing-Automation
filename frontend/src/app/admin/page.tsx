// ai_marketing_automation/frontend/src/app/admin/page.tsx

'use client';
import useSWR from 'swr';
import axios from 'axios';
import { useEffect, useRef } from 'react';
import Card from '@/components/Card';

const fetcher = (url: string) => axios.get(url).then(r => r.data);

export default function AdminPage() {
  const { data: logs } = useSWR('http://localhost:8000/api/admin/logs', fetcher, {
    refreshInterval: 5000, // refresh every 5 seconds
  });

  // 🔁 Track previously opened post IDs
  const openedRef = useRef<Set<number>>(new Set());

  useEffect(() => {
    if (!logs) return;

    // 🧠 Find newly posted items
    logs.forEach((log: any) => {
      if (log.status === 'posted' && !openedRef.current.has(log.scheduled_post_id)) {
        openedRef.current.add(log.scheduled_post_id);

        // Try to extract image path from log response
        try {
          const responseData = JSON.parse(log.response);
          const filePath = responseData.file || '';
          if (filePath) {
            // open the image in a new tab
            const cleanPath = filePath.replace(/^\.?\/?uploads\//, 'uploads/');
            window.open(`http://localhost:8000/${cleanPath}`, '_blank');
          }
        } catch {
          console.log('🟡 Could not parse response:', log.response);
        }
      }
    });
  }, [logs]);

  return (
    <Card title="Activity Logs">
      {!logs && <div className="small">Loading...</div>}
      <div className="space-y-3 mt-3">
        {logs?.map((l: any) => (
          <div key={l.id} className="p-3 rounded-md border bg-white">
            <div className="flex justify-between items-start">
              <div>
                <div className="text-sm font-medium">{l.status}</div>
                <div className="small">{new Date(l.timestamp).toLocaleString()}</div>
              </div>
            </div>
            <pre className="mt-2 text-sm bg-gray-50 p-2 rounded break-words whitespace-pre-wrap">
              {l.response}
            </pre>
          </div>
        ))}
        {logs && logs.length === 0 && <div className="small">No logs yet.</div>}
      </div>
    </Card>
  );
}
