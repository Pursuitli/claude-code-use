import type { Metadata } from 'next';
import './gcp.css';
import { Shell } from './_components/Shell';

export const metadata: Metadata = {
  title: 'Google Cloud Data & AI — Executive Learning Portal',
  description:
    '一個互動式中英雙語學習平台：由數據基礎設施第一原理，到 BigQuery、Spanner、AlloyDB、Gemini 企業 AI、競爭格局、SI/GSI 經濟學同面試準備。',
};

export default function GcpLayout({ children }: { children: React.ReactNode }) {
  return <Shell>{children}</Shell>;
}
