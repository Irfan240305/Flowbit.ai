import React from 'react';

interface LayoutProps {
  sidebar: React.ReactNode;
  main: React.ReactNode;
}

export default function Layout({ sidebar, main }: LayoutProps) {
  return (
    <div className="flex h-screen bg-gray-50">
      <aside className="w-80 bg-white border-r border-gray-200 shadow-sm overflow-y-auto p-6 space-y-6">
        {sidebar}
      </aside>
      <main className="flex-1 overflow-hidden">
        {main}
      </main>
    </div>
  );
}
