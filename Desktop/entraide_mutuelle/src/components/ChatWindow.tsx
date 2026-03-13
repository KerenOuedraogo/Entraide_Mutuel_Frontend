import { useEffect, useRef, useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';
import { Message } from '../types/messagingType';
import { OnlineStatus } from '../types/messagingType';
import toast from 'react-hot-toast';

interface ChatWindowProps {
  messages: Message[];
  currentUserId: string;
  participantName: string;
  participantAvatar?: string;
  onlineStatus?: OnlineStatus | null;
  typingUsers?: { userName: string }[];
  isLoading?: boolean;
  onMarkAsRead?: (messageId: string) => void;
}

export const ChatWindow = ({
  messages,
  currentUserId,
  participantName,
  participantAvatar,
  onlineStatus,
  typingUsers = [],
  isLoading = false,
  onMarkAsRead,
}: ChatWindowProps) => {
  const { tx } = useContext(LanguageContext);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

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

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="loading loading-spinner loading-lg text-primary"></div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header with participant info */}
      <div className="bg-base-200 p-4 border-b border-base-300">
        <div className="flex items-center gap-3">
          {participantAvatar ? (
            <img src={participantAvatar} alt={participantName} className="w-10 h-10 rounded-full" />
          ) : (
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold">
              {participantName?.charAt(0).toUpperCase()}
            </div>
          )}
          <div className="flex-1">
            <h3 className="font-bold text-sm">{participantName}</h3>
            {onlineStatus ? (
              <p className="text-xs text-success">
                {onlineStatus.isOnline ? (
                  <>
                    <span className="inline-block w-2 h-2 bg-success rounded-full mr-1"></span>
                    {tx('online')}
                  </>
                ) : (
                  <>
                    {tx('last_seen')}: {new Date(onlineStatus.lastSeen).toLocaleTimeString('fr-FR')}
                  </>
                )}
              </p>
            ) : null}
          </div>
        </div>
      </div>

      {/* Messages container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full text-base-content/50">
            <p>{tx('no_messages')}</p>
          </div>
        ) : (
          <>
            {messages.map((message, idx) => {
              const showDate =
                idx === 0 ||
                formatDate(messages[idx - 1].createdAt) !== formatDate(message.createdAt);

              return (
                <div key={message.id}>
                  {showDate && (
                    <div className="flex justify-center my-2">
                      <span className="text-xs text-base-content/40 px-3 py-1 bg-base-200 rounded-full">
                        {formatDate(message.createdAt)}
                      </span>
                    </div>
                  )}
                  <div
                    data-message-id={message.id}
                    className={`flex gap-2 ${
                      message.senderId === currentUserId ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    {message.senderId !== currentUserId && message.senderAvatar && (
                      <img
                        src={message.senderAvatar}
                        alt={message.senderName}
                        className="w-8 h-8 rounded-full flex-shrink-0"
                      />
                    )}
                    <div
                      className={`max-w-xs px-4 py-2 rounded-lg ${
                        message.senderId === currentUserId
                          ? 'bg-primary text-primary-content'
                          : 'bg-base-200 text-base-content'
                      }`}
                    >
                      <p className="break-words">{message.content}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <p className="text-xs opacity-70">{formatTime(message.createdAt)}</p>
                        {message.senderId === currentUserId && message.isRead && (
                          <span className="text-xs" title="Vu">
                            ✓✓
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Typing indicator */}
            {typingUsers && typingUsers.length > 0 && (
              <div className="flex gap-2 items-end">
                <div className="text-xs text-base-content/60">
                  {typingUsers.map(u => u.userName).join(', ')} {tx('is_typing')}...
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
