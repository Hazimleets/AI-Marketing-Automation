// ai_marketing_automation/frontend/src/app/login/page.tsx

'use client';

import { useState } from 'react';
import axios from 'axios';
import Card from '@/components/Card';
import Input from '@/components/Input';
import Button from '@/components/Button';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:8000/api/auth/login', form);
      localStorage.setItem('token', res.data.access_token);
      alert('✅ Login successful!');
      router.push('/');
    } catch (err: any) {
      alert(err?.response?.data?.detail || '❌ Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="max-w-md w-full">
        <Card title="Login">
          <form onSubmit={submit} className="space-y-4">
            <Input name="email" placeholder="Email" type="email" onChange={handleChange} required />
            <Input name="password" placeholder="Password" type="password" onChange={handleChange} required />

            <Button type="submit" className="bg-brand text-white w-full" disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </Button>
          </form>

          <p className="small mt-3 text-center">
            Don’t have an account?{' '}
            <a href="/register" className="text-brand hover:underline">Register</a>
          </p>
        </Card>
      </div>
    </div>
  );
}
