'use client';

interface PageHeaderProps {
  title: string;
  subtitle: string;
}

export default function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <header className="mb-8">
      <h1 className="text-3xl sm:text-4xl font-bold text-center text-white">{title}</h1>
      <p className="text-center text-gray-400 mt-2">{subtitle}</p>
    </header>
  );
}
