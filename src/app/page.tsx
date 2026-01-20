import { ChatInterface } from '@/components/chat/chat-interface';
import { Logo } from '@/components/icons/logo';

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh">
      <header className="p-4 border-b border-white/10 sticky top-0 bg-background/30 backdrop-blur-lg z-10">
        <div className="container mx-auto flex items-center gap-3">
          <Logo className="h-7 w-7 text-primary-foreground" />
          <h1 className="text-xl font-bold text-primary-foreground font-headline">
            Serene Student
          </h1>
        </div>
      </header>
      <div className="flex-1 w-full">
        <ChatInterface />
      </div>
    </div>
  );
}
