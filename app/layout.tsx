import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'NurseEdu India — NABH Nursing Training Platform',
  description: 'NABH-aligned nursing staff education platform for multi-speciality hospitals in India. Covers infection control, patient safety, medication management, fire safety, and more.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,300;0,400;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
