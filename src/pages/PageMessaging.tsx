import { useState, useEffect, useRef, type ChangeEvent } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import {
  useConversations,
  useMessages,
  useSendMessage,
  useOnlineStatus,
  useTypingIndicator,
  useSearchMessaging,
  useArchiveConversation,
  useStartConversation,
} from '../hooks/useMessaging';
import { ChatWindow } from '../components/ChatWindow';
import { ConversationWithDetails } from '../types/messagingType';
import toast from 'react-hot-toast';
import { getRealisticProfilePhoto } from '../utils/profilePhoto';
import {
  Archive,
  ArrowLeft,
  MessageCircleMore,
  Paperclip,
  Plus,
  Search,
  SendHorizontal,
  Smile,
  X,
} from 'lucide-react';

const QUICK_EMOJIS = ['😀', '😂', '😍', '🙏', '🔥', '👍', '🎉', '💪', '😊', '🤝', '✅', '❤️'];

export const PageMessaging = () => {
  const { t: tx } = useLanguage();
  // Use personneId for messaging (matches Personnes.id used by backend & idVendeur)
  const userId = sessionStorage.getItem('personneId') || sessionStorage.getItem('userId') || 'user1';
  const [selectedConversation, setSelectedConversation] = useState<ConversationWithDetails | null>(
    null
  );
  const [showArchived, setShowArchived] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [messageInput, setMessageInput] = useState('');
  const [showNewConversationModal, setShowNewConversationModal] = useState(false);
  const [newConversationUserId, setNewConversationUserId] = useState('');
  const [isMobileChatOpen, setIsMobileChatOpen] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [selectedAttachment, setSelectedAttachment] = useState<File | null>(null);
  const [hiddenMessageIds, setHiddenMessageIds] = useState<string[]>([]);

  // Hooks
  const { conversations, loading: conversationsLoading, fetchConversations } =
    useConversations();
  const { messages, loading: messagesLoading, fetchMessages, markAsRead } =
    useMessages(selectedConversation?.id || '');
  const { sendMessage, loading: sendingMessage } = useSendMessage();
  const { status: onlineStatus } = useOnlineStatus(
    selectedConversation?.otherParticipant.id || ''
  );
  const { typingUsers, notifyTyping } = useTypingIndicator(selectedConversation?.id || '');
  const { results: searchResults, search } = useSearchMessaging();
  const { archiveConversation, unarchiveConversation } = useArchiveConversation();
  const { startConversation } = useStartConversation();
  const location = useLocation();
  const autoStartHandled = useRef(false);

  // Load conversations on mount
  useEffect(() => {
    fetchConversations(showArchived);
  }, [showArchived, fetchConversations]);

  // Auto-start conversation when arriving from service detail page
  useEffect(() => {
    if (autoStartHandled.current) return;
    const state = location.state as { startConversationWith?: number; serviceContext?: string } | null;
    if (state?.startConversationWith) {
      autoStartHandled.current = true;
      const startAutoConversation = async () => {
        const conv = await startConversation(String(state.startConversationWith));
        if (conv) {
          setSelectedConversation(conv as ConversationWithDetails);
          setIsMobileChatOpen(true);
          if (state.serviceContext) {
            setMessageInput(`Bonjour, je suis intéressé(e) par votre service : ${state.serviceContext}`);
          }
          fetchConversations(showArchived);
        }
      };
      startAutoConversation();
      // Clear state to avoid re-trigger
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  // Load messages when conversation is selected
  useEffect(() => {
    if (selectedConversation) {
      fetchMessages();
    }
  }, [selectedConversation, fetchMessages]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim()) {
      search(query);
    }
  };

  const handleSendMessage = async () => {
    if (!selectedConversation) return;

    const textContent = messageInput.trim();
    const attachmentTag = selectedAttachment ? `📎 ${selectedAttachment.name}` : '';
    const finalContent = [textContent, attachmentTag].filter(Boolean).join('\n');

    if (!finalContent) return;

    const message = await sendMessage(selectedConversation.id, finalContent);
    if (message) {
      setMessageInput('');
      if (selectedAttachment) {
        toast.success('Piece jointe ajoutee (mode demo)');
      }
      setSelectedAttachment(null);
      setShowEmojiPicker(false);
      fetchMessages();
    }
  };

  const handleAttachmentChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    setSelectedAttachment(file);
  };

  const handleEmojiInsert = (emoji: string) => {
    setMessageInput(prev => `${prev}${emoji}`);
  };

  const handleDeleteMessage = (messageId: string) => {
    setHiddenMessageIds(prev => (prev.includes(messageId) ? prev : [...prev, messageId]));
    toast.success('Message masque');
  };

  const handleArchive = async () => {
    if (!selectedConversation) return;
    const success = await archiveConversation(selectedConversation.id);
    if (success) {
      setSelectedConversation(null);
      fetchConversations(showArchived);
    }
  };

  const handleUnarchive = async (conversationId: string) => {
    const success = await unarchiveConversation(conversationId);
    if (success) {
      fetchConversations(showArchived);
      if (selectedConversation?.id === conversationId) {
        setSelectedConversation(null);
      }
    }
  };

  const handleStartConversation = async () => {
    if (!newConversationUserId.trim()) {
      toast.error(tx('please_enter_user_id'));
      return;
    }
    const conversation = await startConversation(newConversationUserId);
    if (conversation) {
      setNewConversationUserId('');
      setShowNewConversationModal(false);
      fetchConversations(showArchived);
    }
  };

  const displayedConversations =
    searchQuery && searchResults.conversations.length > 0
      ? searchResults.conversations
      : conversations.filter(c => c.isArchived === showArchived);

  const visibleMessages = messages.filter(message => !hiddenMessageIds.includes(message.id));

  const unreadTotal = displayedConversations.reduce((sum, conversation) => {
    return sum + (conversation.unreadCount || 0);
  }, 0);

  const handleSelectConversation = (conversation: ConversationWithDetails) => {
    setSelectedConversation(conversation);
    setIsMobileChatOpen(true);
  };

  const getParticipantAvatar = (name: string, avatar?: string) => {
    return avatar || getRealisticProfilePhoto(name);
  };

  return (
    <div className="min-h-screen pt-20 bg-[radial-gradient(circle_at_top,oklch(var(--p)/0.08),transparent_42%),linear-gradient(145deg,oklch(var(--b2))_0%,oklch(var(--b1))_55%,oklch(var(--b3))_100%)]">
      <div className="container mx-auto px-3 py-4 md:px-4 md:py-6">
        <div className="h-[calc(100vh-108px)] md:h-[calc(100vh-110px)] w-full rounded-3xl border border-base-300/70 bg-base-100/90 shadow-xl backdrop-blur">
          <div className="flex h-full gap-0 overflow-hidden rounded-3xl">
            <aside
              className={`h-full w-full md:w-90 border-r border-base-300/70 bg-base-100/95 ${
                isMobileChatOpen ? 'hidden md:flex' : 'flex'
              } flex-col`}
            >
              <div className="border-b border-base-300/70 p-4 md:p-5">
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-base-content/55">Inbox</p>
                    <h2 className="mt-1 text-2xl font-black leading-tight">{tx('messaging')}</h2>
                  </div>
                  <button
                    className="btn btn-primary btn-circle btn-sm shadow"
                    onClick={() => setShowNewConversationModal(true)}
                    title={tx('new_message')}
                  >
                    <Plus size={16} />
                  </button>
                </div>

                <div className="mb-4 grid grid-cols-2 gap-2 text-xs">
                  <div className="rounded-2xl border border-base-300 bg-base-200/60 p-3">
                    <p className="text-base-content/60">Conversations</p>
                    <p className="mt-1 text-lg font-bold">{displayedConversations.length}</p>
                  </div>
                  <div className="rounded-2xl border border-base-300 bg-base-200/60 p-3">
                    <p className="text-base-content/60">Non lues</p>
                    <p className="mt-1 text-lg font-bold text-primary">{unreadTotal}</p>
                  </div>
                </div>

                <label className="input input-bordered input-sm flex items-center gap-2 rounded-full bg-base-100 shadow-sm">
                  <Search size={14} className="text-base-content/55" />
                  <input
                    type="text"
                    placeholder={tx('search_conversations')}
                    className="grow"
                    value={searchQuery}
                    onChange={e => handleSearch(e.target.value)}
                  />
                </label>

                <label className="label mt-3 cursor-pointer justify-start gap-2">
                  <input
                    type="checkbox"
                    className="toggle toggle-sm toggle-primary"
                    checked={showArchived}
                    onChange={e => setShowArchived(e.target.checked)}
                  />
                  <span className="label-text text-sm text-base-content/75">{tx('show_archived')}</span>
                </label>
              </div>

              <div className="flex-1 overflow-y-auto px-2 py-2">
                {conversationsLoading ? (
                  <div className="flex h-40 items-center justify-center">
                    <span className="loading loading-spinner loading-md text-primary" />
                  </div>
                ) : displayedConversations.length === 0 ? (
                  <div className="m-2 rounded-2xl border border-dashed border-base-300 bg-base-200/45 p-4 text-sm text-base-content/70">
                    <p>{tx('no_conversations')}</p>
                    <p className="mt-2 text-xs text-base-content/55">ID utilisateur: {userId}</p>
                  </div>
                ) : (
                  displayedConversations.map(conversation => (
                    <button
                      key={conversation.id}
                      type="button"
                      className={`group mb-1 w-full rounded-2xl border p-3 text-left transition duration-200 ${
                        selectedConversation?.id === conversation.id
                          ? 'border-primary/30 bg-primary/10 shadow-sm'
                          : 'border-transparent bg-base-100 hover:border-base-300 hover:bg-base-200/70'
                      }`}
                      onClick={() => handleSelectConversation(conversation)}
                    >
                      <div className="flex items-start gap-3">
                        {conversation.otherParticipant.avatar ? (
                          <img
                            src={getParticipantAvatar(
                              conversation.otherParticipant.name,
                              conversation.otherParticipant.avatar
                            )}
                            alt={conversation.otherParticipant.name}
                            className="h-11 w-11 rounded-full ring-2 ring-base-300/50 shrink-0"
                          />
                        ) : (
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-white font-bold">
                            {conversation.otherParticipant.name?.charAt(0).toUpperCase()}
                          </div>
                        )}

                        <div className="min-w-0 flex-1">
                          <div className="mb-1 flex items-center justify-between gap-2">
                            <h3 className="truncate text-sm font-semibold md:text-base">
                              {conversation.otherParticipant.name}
                            </h3>
                            <span className="shrink-0 text-[11px] text-base-content/55">
                              {conversation.lastMessageAt
                                ? new Date(conversation.lastMessageAt).toLocaleTimeString('fr-FR', {
                                    hour: '2-digit',
                                    minute: '2-digit',
                                  })
                                : ''}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <p className="truncate text-xs text-base-content/65 md:text-sm">
                              {conversation.lastMessage?.content || tx('no_messages')}
                            </p>
                            {conversation.unreadCount > 0 && (
                              <span className="badge badge-primary badge-sm border-none text-[10px]">
                                {conversation.unreadCount}
                              </span>
                            )}
                          </div>

                          {showArchived && (
                            <button
                              className="btn btn-ghost btn-xs mt-2"
                              onClick={e => {
                                e.stopPropagation();
                                handleUnarchive(conversation.id);
                              }}
                            >
                              {tx('unarchive')}
                            </button>
                          )}
                        </div>
                      </div>
                    </button>
                  ))
                )}
              </div>
            </aside>

            <section
              className={`h-full flex-1 flex-col bg-base-100/95 ${
                isMobileChatOpen ? 'flex' : 'hidden md:flex'
              }`}
            >
              {selectedConversation ? (
                <>
                  <div className="flex items-center gap-3 border-b border-base-300/70 bg-base-100 p-3 md:p-4">
                    <button
                      type="button"
                      className="btn btn-ghost btn-circle btn-sm md:hidden"
                      onClick={() => setIsMobileChatOpen(false)}
                      title={tx('choose_conversation_from_list')}
                      aria-label={tx('choose_conversation_from_list')}
                    >
                      <ArrowLeft size={18} />
                    </button>

                    {selectedConversation.otherParticipant.avatar ? (
                      <img
                        src={getParticipantAvatar(
                          selectedConversation.otherParticipant.name,
                          selectedConversation.otherParticipant.avatar
                        )}
                        alt={selectedConversation.otherParticipant.name}
                        className="h-11 w-11 rounded-full ring-2 ring-base-300/60"
                      />
                    ) : (
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white font-bold">
                        {selectedConversation.otherParticipant.name?.charAt(0).toUpperCase()}
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-base font-bold md:text-lg">
                        {selectedConversation.otherParticipant.name}
                      </h3>
                      {onlineStatus ? (
                        <p className="text-xs text-base-content/60">
                          {onlineStatus.isOnline ? (
                            <span className="inline-flex items-center gap-1 text-success">
                              <span className="h-2 w-2 rounded-full bg-success" />
                              {tx('online')}
                            </span>
                          ) : (
                            <>
                              {tx('last_seen')} {new Date(onlineStatus.lastSeen).toLocaleTimeString('fr-FR')}
                            </>
                          )}
                        </p>
                      ) : null}
                    </div>

                    <button
                      className="btn btn-ghost btn-circle btn-sm"
                      onClick={handleArchive}
                      title={tx('archive')}
                    >
                      <Archive size={17} />
                    </button>
                  </div>

                  <ChatWindow
                    messages={visibleMessages}
                    currentUserId={userId}
                    typingUsers={typingUsers}
                    isLoading={messagesLoading}
                    onMarkAsRead={markAsRead}
                    onDeleteMessage={handleDeleteMessage}
                  />

                  <div className="border-t border-base-300/70 bg-base-100 px-3 py-3 md:px-4">
                    {selectedAttachment && (
                      <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-base-300 bg-base-200 px-3 py-1 text-xs">
                        <Paperclip size={12} />
                        <span className="max-w-55 truncate">{selectedAttachment.name}</span>
                        <button
                          type="button"
                          className="btn btn-ghost btn-xs btn-circle"
                          onClick={() => setSelectedAttachment(null)}
                          title="Retirer"
                        >
                          <X size={12} />
                        </button>
                      </div>
                    )}

                    <div className="relative flex items-center gap-2 rounded-full border border-base-300 bg-base-100 px-2 py-1 shadow-sm focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/20">
                      <label htmlFor="messaging-attachment" className="sr-only">
                        Joindre un fichier
                      </label>
                      <input
                        type="file"
                        id="messaging-attachment"
                        className="hidden"
                        title="Joindre un fichier"
                        aria-label="Joindre un fichier"
                        onChange={handleAttachmentChange}
                      />
                      <label
                        htmlFor="messaging-attachment"
                        className="btn btn-ghost btn-circle btn-sm"
                        title="Joindre un fichier"
                      >
                        <Paperclip size={16} />
                      </label>

                      <button
                        type="button"
                        className="btn btn-ghost btn-circle btn-sm"
                        onClick={() => setShowEmojiPicker(prev => !prev)}
                        title="Emojis"
                      >
                        <Smile size={16} />
                      </button>

                      <input
                        type="text"
                        placeholder={tx('type_message')}
                        className="input input-ghost h-10 flex-1 border-none focus:outline-none"
                        value={messageInput}
                        onChange={e => {
                          setMessageInput(e.target.value);
                          notifyTyping();
                        }}
                        onKeyDown={e => {
                          if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleSendMessage();
                          }
                        }}
                      />
                      <button
                        className="btn btn-primary btn-circle btn-sm md:btn-md shadow"
                        onClick={handleSendMessage}
                        disabled={sendingMessage || (!messageInput.trim() && !selectedAttachment)}
                        title={tx('new_message')}
                      >
                        {sendingMessage ? (
                          <span className="loading loading-spinner loading-xs" />
                        ) : (
                          <SendHorizontal size={16} />
                        )}
                      </button>

                      {showEmojiPicker && (
                        <div className="absolute bottom-14 left-2 z-20 w-64 rounded-2xl border border-base-300 bg-base-100 p-3 shadow-2xl">
                          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-base-content/60">
                            Emojis
                          </p>
                          <div className="grid grid-cols-6 gap-1">
                            {QUICK_EMOJIS.map(emoji => (
                              <button
                                key={emoji}
                                type="button"
                                className="btn btn-ghost btn-sm h-9 min-h-0"
                                onClick={() => handleEmojiInsert(emoji)}
                              >
                                {emoji}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-3 px-4 text-center text-base-content/60">
                  <div className="rounded-full bg-primary/10 p-4 text-primary">
                    <MessageCircleMore size={28} />
                  </div>
                  <p className="text-lg font-semibold">{tx('select_conversation')}</p>
                  <p className="max-w-md text-sm text-base-content/45">{tx('choose_conversation_from_list')}</p>
                </div>
              )}
            </section>
          </div>
        </div>

        {showNewConversationModal && (
          <div className="modal modal-open">
            <div className="modal-box rounded-3xl border border-base-300 bg-base-100 p-6 shadow-2xl">
              <h3 className="text-xl font-bold">{tx('new_message')}</h3>
              <p className="mt-1 text-sm text-base-content/65">{tx('enter_user_id')}</p>

              <div className="form-control mt-5">
                <label className="label pb-1">
                  <span className="label-text font-medium">{tx('user_id')}</span>
                </label>
                <input
                  type="text"
                  placeholder={tx('enter_user_id')}
                  className="input input-bordered"
                  value={newConversationUserId}
                  onChange={e => setNewConversationUserId(e.target.value)}
                />
              </div>

              <div className="modal-action mt-6">
                <button
                  className="btn btn-ghost"
                  onClick={() => {
                    setShowNewConversationModal(false);
                    setNewConversationUserId('');
                  }}
                >
                  {tx('cancel')}
                </button>
                <button className="btn btn-primary" onClick={handleStartConversation}>
                  {tx('start')}
                </button>
              </div>
            </div>
            <div
              className="modal-backdrop"
              onClick={() => {
                setShowNewConversationModal(false);
                setNewConversationUserId('');
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
};
