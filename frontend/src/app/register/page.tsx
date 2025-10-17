// ai_marketing_automation/frontend/src/app/register/page.tsx

'use client';

import { useState } from 'react';
import axios from 'axios';
import Card from '@/components/Card';
import Input from '@/components/Input';
import Button from '@/components/Button';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('http://localhost:8000/api/auth/register', form);
      alert('✅ Registration successful! Please login.');
      router.push('/login_page');
    } catch (err: any) {
      alert(err?.response?.data?.detail || '❌ Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="max-w-md w-full">
        <Card title="Create Account">
          <form onSubmit={submit} className="space-y-4">
            <Input name="username" placeholder="Username" onChange={handleChange} required />
            <Input name="email" placeholder="Email" type="email" onChange={handleChange} required />
            <Input name="password" placeholder="Password" type="password" onChange={handleChange} required />

            <Button type="submit" className="bg-brand text-white w-full" disabled={loading}>
              {loading ? 'Registering...' : 'Register'}
            </Button>
          </form>

          <p className="small mt-3 text-center">
            Already have an account?{' '}
            <a href="/login" className="text-brand hover:underline">Login</a>
          </p>
        </Card>
      </div>
    </div>
  );
}
