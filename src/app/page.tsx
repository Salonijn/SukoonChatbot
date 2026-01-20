'use client';

import { useState } from 'react';
import { ChatInterface } from '@/components/chat/chat-interface';
import { Logo } from '@/components/icons/logo';
import { Button } from '@/components/ui/button';
import { RotateCcw } from 'lucide-react';

export default function Home() {
  const [chatKey, setChatKey] = useState(0);

  const handleResetChat = () => {
    setChatKey(prevKey => prevKey + 1);
  };

  return (
    <div className="flex flex-col min-h-dvh">
      <header className="p-4 border-b border-white/10 sticky top-0 bg-background/30 backdrop-blur-lg z-10">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Logo className="h-7 w-7 text-primary-foreground" />
            <h1 className="text-xl font-bold text-primary-foreground font-headline">
              Sukoon
            </h1>
          </div>
          <Button variant="ghost" size="icon" onClick={handleResetChat} className="text-primary-foreground">
            <RotateCcw />
            <span className="sr-only">Reset Chat</span>
          </Button>
        </div>
      </header>
      <div className="flex-1 w-full">
        <ChatInterface key={chatKey} />
      </div>
    </div>
  );
}
