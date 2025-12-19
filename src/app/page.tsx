'use client';

import { KanbanBoard } from '@/components/KanbanBoard';
import { TodoList } from '@/components/TodoList';
import { NotesArea } from '@/components/NotesArea';
import { Layers } from 'lucide-react';

export default function Home() {
  return (
    <div className="h-screen flex flex-col bg-bg-primary">
      {/* Header */}
      <header className="flex items-center gap-3 px-6 py-4 border-b border-border">
        <div className="flex items-center gap-2 text-accent">
          <Layers size={24} />
        </div>
        <h1 className="text-lg font-semibold text-text-primary">Vibe Board</h1>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Kanban Board - Main Area */}
        <main className="flex-1 p-6 overflow-hidden">
          <KanbanBoard />
        </main>

        {/* Right Sidebar */}
        <aside className="w-80 border-l border-border flex flex-col">
          {/* Todo List */}
          <div className="flex-1 p-4 border-b border-border overflow-hidden">
            <TodoList />
          </div>

          {/* Notes Area */}
          <div className="flex-1 p-4 overflow-hidden">
            <NotesArea />
          </div>
        </aside>
      </div>
    </div>
  );
}
