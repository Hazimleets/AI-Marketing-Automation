// ai_marketing_automation/frontend/src/app/page.tsx

'use client';

import Card from '@/components/Card';
import { motion, HTMLMotionProps } from 'framer-motion';
import Image from 'next/image';
import React from 'react';

// ✅ Use official Framer Motion generic type for HTML <div>
const MotionDiv: React.FC<HTMLMotionProps<'div'>> = ({ children, ...props }) => (
  <motion.div {...props}>{children}</motion.div>
);

export default function Home() {
  return (
    <MotionDiv
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      
    >
      <div className="flex items-center gap-4">
        <Image src="/logo.svg" alt="logo" width={56} height={56} />
        <div>
          <h1 className="text-2xl font-semibold">Social Scheduler</h1>
          <p className="small">
            Schedule posts, manage accounts, and review activity with confidence.
          </p>
        </div>
      </div>

      <Card>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <a
            className="p-4 rounded-xl bg-gradient-to-br from-white to-white/60 border hover:shadow-lg transition"
            href="/connect"
          >
            <div className="text-sm font-medium text-slate-700">Connect Accounts</div>
            <div className="small mt-2">
              Link Facebook, LinkedIn, Instagram (Business).
            </div>
          </a>
          <a
            className="p-4 rounded-xl border hover:shadow-lg transition"
            href="/create"
          >
            <div className="text-sm font-medium text-slate-700">Upload Content</div>
            <div className="small mt-2">
              Add images and captions for scheduling.
            </div>
          </a>
          <a
            className="p-4 rounded-xl border hover:shadow-lg transition"
            href="/schedule"
          >
            <div className="text-sm font-medium text-slate-700">Schedule Posts</div>
            <div className="small mt-2">
              Set times and approval workflow.
            </div>
          </a>
        </div>
      </Card>
    </MotionDiv>
  );
}

