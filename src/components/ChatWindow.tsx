import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Message } from '../types/messagingType';
import toast from 'react-hot-toast';
import { getRealisticProfilePhoto } from '../utils/profilePhoto';

interface ChatWindowProps {
  messages: Message[];
  currentUserId: string;
  typingUsers?: { userName: string }[];
  isLoading?: boolean;
  onMarkAsRead?: (messageId: string) => void;
  onDeleteMessage?: (messageId: string) => void;
}

export const ChatWindow = ({
  messages,
  currentUserId,
  typingUsers = [],
  isLoading = false,
  onMarkAsRead,
  onDeleteMessage,
}: ChatWindowProps) => {
  const { t: tx } = useLanguage();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const [clockTick, setClockTick] = useState(() => Date.now());
  const [contextMenu, setContextMenu] = useState<{
    messageId: string;
    content: string;
    isMine: boolean;
  } | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    const interval = setInterval(() => setClockTick(Date.now()), 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleOutsideClick = () => setContextMenu(null);
    window.addEventListener('click', handleOutsideClick);
    return () => window.removeEventListener('click', handleOutsideClick);
  }, []);

  // Mark messages as read when they come into view
  useEffect(() => {
    if (!onMarkAsRead) return;

    observerRef.current = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const messageId = entry.target.getAttribute('data-message-id');
            if (messageId) {
              const message = messages.find(m => m.id === messageId);
              if (message && !message.isRead && message.senderId !== currentUserId) {
                onMarkAsRead(messageId);
              }
            }
          }
        });
      },
      { threshold: 0.5 }
    );

    const messageElements = document.querySelectorAll('[data-message-id]');
    messageElements.forEach(el => observerRef.current?.observe(el));

    return () => {
      messageElements.forEach(el => observerRef.current?.unobserve(el));
    };
  }, [messages, currentUserId, onMarkAsRead]);

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return tx('today');
    } else if (date.toDateString() === yesterday.toDateString()) {
      return tx('yesterday');
    } else {
      return date.toLocaleDateString('fr-FR');
    }
  };

  const getLiveStatus = (message: Message, isMine: boolean) => {
    if (!isMine) return null;
    if (message.isRead) return 'Vu';

    const ageMs = clockTick - new Date(message.createdAt).getTime();
    if (ageMs > 8000) return 'Recu';
    return 'Envoye';
  };

  const getSenderAvatar = (message: Message) => {
    return message.senderAvatar || getRealisticProfilePhoto(message.senderName);
  };

  if (isLoading) {
    return (
      <div className="flex h-full flex-col gap-3 px-4 py-5 md:px-6">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={`skeleton-${index}`}
            className={`skeleton h-14 rounded-2xl ${index % 2 === 0 ? 'w-2/3 self-start' : 'w-1/2 self-end'}`}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="relative flex flex-1 flex-col overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,oklch(var(--p)/0.08),transparent_34%),radial-gradient(circle_at_80%_75%,oklch(var(--s)/0.08),transparent_32%)]" />
      <div className="relative flex-1 overflow-y-auto px-3 py-4 md:px-5 md:py-5 space-y-4">
        {messages.length === 0 ? (
          <div className="flex h-full items-center justify-center">
            <div className="rounded-2xl border border-base-300 bg-base-200/60 px-4 py-3 text-sm text-base-content/60">
              {tx('no_messages')}
            </div>
          </div>
        ) : (
          <>
            {messages.map((message, idx) => {
              const showDate =
                idx === 0 ||
                formatDate(messages[idx - 1].createdAt) !== formatDate(message.createdAt);
              const isMine = message.senderId === currentUserId;

              return (
                <div key={message.id} className="animate-[fadeIn_200ms_ease-out]">
                  {showDate && (
                    <div className="flex justify-center my-2">
                      <span className="rounded-full border border-base-300 bg-base-100/90 px-3 py-1 text-[11px] font-medium text-base-content/50">
                        {formatDate(message.createdAt)}
                      </span>
                    </div>
                  )}

                  <div
                    data-message-id={message.id}
                    className={`flex items-end gap-2 ${isMine ? 'justify-end' : 'justify-start'}`}
                    onContextMenu={event => {
                      event.preventDefault();
                      setContextMenu({
                        messageId: message.id,
                        content: message.content,
                        isMine,
                      });
                    }}
                  >
                    {!isMine && (
                      <img
                        src={getSenderAvatar(message)}
                        alt={message.senderName}
                        className="h-8 w-8 shrink-0 rounded-full ring-2 ring-base-300/50"
                      />
                    )}

                    <div
                      className={`relative max-w-[78%] rounded-3xl px-4 py-2.5 shadow-sm transition-all ${
                        isMine
                          ? 'rounded-br-lg bg-primary text-primary-content'
                          : 'rounded-bl-lg border border-base-300/80 bg-base-100 text-base-content'
                      }`}
                    >
                      <p className="wrap-break-word text-sm leading-relaxed md:text-[15px]">
                        {message.content}
                      </p>
                      <div className="mt-1 flex items-center justify-end gap-1">
                        <p className="text-[11px] opacity-70">{formatTime(message.createdAt)}</p>
                        {isMine && message.isRead ? <span className="text-[11px] text-success">✓✓</span> : null}
                        {getLiveStatus(message, isMine) ? (
                          <span className="text-[11px] opacity-70">{getLiveStatus(message, isMine)}</span>
                        ) : null}
                      </div>

                      {contextMenu?.messageId === message.id ? (
                        <div
                          className={`absolute top-full z-30 mt-1 min-w-40 rounded-xl border border-base-300 bg-base-100 p-1 shadow-2xl ${
                            isMine ? 'right-0' : 'left-0'
                          }`}
                          onClick={event => event.stopPropagation()}
                        >
                          <button
                            type="button"
                            className="btn btn-ghost btn-sm w-full justify-start"
                            onClick={async () => {
                              await navigator.clipboard.writeText(contextMenu.content);
                              toast.success('Message copie');
                              setContextMenu(null);
                            }}
                          >
                            Copier
                          </button>
                          {contextMenu.isMine && onDeleteMessage ? (
                            <button
                              type="button"
                              className="btn btn-ghost btn-sm w-full justify-start text-error"
                              onClick={() => {
                                onDeleteMessage(contextMenu.messageId);
                                setContextMenu(null);
                              }}
                            >
                              Supprimer
                            </button>
                          ) : null}
                        </div>
                      ) : null}
                    </div>
                  </div>
                </div>
              );
            })}

            {typingUsers && typingUsers.length > 0 && (
              <div className="flex items-center gap-2">
                <div className="rounded-2xl border border-base-300 bg-base-100 px-3 py-2 text-xs text-base-content/65 shadow-sm">
                  <div className="flex items-center gap-2">
                    <span>{typingUsers.map(u => u.userName).join(', ')} {tx('is_typing')}</span>
                    <span className="flex gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-base-content/40 animate-pulse" />
                      <span className="h-1.5 w-1.5 rounded-full bg-base-content/40 animate-pulse [animation-delay:150ms]" />
                      <span className="h-1.5 w-1.5 rounded-full bg-base-content/40 animate-pulse [animation-delay:300ms]" />
                    </span>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </>
        )}
      </div>
    </div>
  );
};
