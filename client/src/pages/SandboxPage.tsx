import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useAuth } from '../context/AuthContext';
import { sandboxChat, clearSandboxHistory } from '../api/endpoints';
import { APIError } from '../api/client';
import ChatWindow from '../components/chat/ChatWindow';
import ChatInput from '../components/chat/ChatInput';
import SystemPromptInput from '../components/sandbox/SystemPromptInput';
import TemperatureSlider from '../components/sandbox/TemperatureSlider';
import PremiumUpgradeModal from '../components/ui/PremiumUpgradeModal';
import Button from '../components/ui/Button';

interface Message { role: 'user' | 'assistant'; content: string; }

export default function SandboxPage() {
  const { player } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [systemPrompt, setSystemPrompt] = useState('');
  const [temperature, setTemperature] = useState(0.7);
  const [showUpgrade, setShowUpgrade] = useState(false);

  // Show upgrade modal if not premium
  if (!player?.isPremium) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-surface-alt p-6 text-center">
        <div className="text-5xl mb-4">🔒</div>
        <h1 className="text-2xl font-black text-text-primary mb-2">Premium Feature</h1>
        <p className="text-text-secondary font-semibold mb-6">The AI Sandbox is available for Premium members only.</p>
        <Button variant="primary" onClick={() => setShowUpgrade(true)}>Upgrade to Premium</Button>
        {showUpgrade && <PremiumUpgradeModal onClose={() => setShowUpgrade(false)} />}
      </div>
    );
  }

  const chatMutation = useMutation({
    mutationFn: (message: string) => sandboxChat(message, systemPrompt || undefined, temperature),
    onSuccess: (data) => {
      setMessages(prev => [...prev, { role: 'assistant', content: data.reply }]);
    },
    onError: (err) => {
      const msg = err instanceof APIError ? err.message : 'AI service error';
      setMessages(prev => [...prev, { role: 'assistant', content: `⚠️ ${msg}` }]);
    },
  });

  const handleSend = (message: string) => {
    setMessages(prev => [...prev, { role: 'user', content: message }]);
    chatMutation.mutate(message);
  };

  const handleClear = async () => {
    try { await clearSandboxHistory(); } catch {}
    setMessages([]);
  };

  return (
    <div className="flex flex-col bg-surface-alt" style={{ height: '100dvh' }}>
      {/* Header */}
      <div className="bg-surface border-b border-border px-4 py-3">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h1 className="font-black text-text-primary">🧪 AI Sandbox</h1>
            <p className="text-xs text-text-secondary font-semibold">Free-form AI experimentation</p>
          </div>
          <Button variant="ghost" size="sm" onClick={handleClear}>Clear</Button>
        </div>
        <div className="space-y-3">
          <SystemPromptInput value={systemPrompt} onChange={setSystemPrompt} />
          <TemperatureSlider value={temperature} onChange={setTemperature} />
        </div>
      </div>

      <ChatWindow messages={messages} isLoading={chatMutation.isPending} />
      <ChatInput onSend={handleSend} disabled={chatMutation.isPending} />
    </div>
  );
}
