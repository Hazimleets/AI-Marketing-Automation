// ai_marketing_automation/frontend/src/app/create/page.tsx

'use client';
import { useState } from 'react';
import Card from '@/components/Card';
import Input from '@/components/Input';
import axios from 'axios';
import Button from '@/components/Button';

export default function CreatePage() {
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!file) return alert('Choose a file');
    setLoading(true);
    const fd = new FormData();
    fd.append('file', file);
    fd.append('title', title);
    try {
      const res = await axios.post('http://localhost:8000/api/content', fd, { headers: { 'Content-Type': 'multipart/form-data' }});
      alert('Uploaded — content_id: ' + res.data.content_id);
      setTitle('');
      setFile(null);
    } catch (err: any) {
      alert('Upload failed: ' + (err?.response?.data?.detail || err.message));
    } finally { setLoading(false); }
  };

  return (
    <Card title="Upload New Content">
      <form onSubmit={submit} className="space-y-4">
        <Input placeholder="Title" value={title} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)} />
        <input type="file" onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFile(e.target.files?.[0] || null)} />
        <div className="flex gap-2">
          <Button className="bg-brand text-white" type="submit" disabled={loading}>{loading ? 'Uploading...' : 'Upload'}</Button>
          <Button type="button" className="bg-gray-100">Reset</Button>
        </div>
      </form>
    </Card>
  );
}