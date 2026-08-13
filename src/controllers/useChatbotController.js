import { useState } from 'react';

export function useChatbotController() {
  const [mensagens, setMensagens] = useState([
    { id: '1', role: 'ai', text: 'Olá! Sou seu assistente pessoal. Como posso te ajudar na sua rotina hoje?' }
  ]);
  const [input, setInput] = useState('');

  const enviarMensagem = () => {
    if (!input.trim()) return;
    const novaMensagem = { id: Date.now().toString(), role: 'user', text: input };
    setMensagens((prev) => [...prev, novaMensagem]);
    setInput('');
  };

  return { mensagens, input, setInput, enviarMensagem };
}
