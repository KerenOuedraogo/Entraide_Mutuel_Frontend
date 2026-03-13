import { useState, useEffect, useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';
import { AuthContext } from '../context/AuthContext';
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

export const PageMessaging = () => {
  const { tx } = useContext(LanguageContext);
  const { user } = useContext(AuthContext);
  const [selectedConversation, setSelectedConversation] = useState<ConversationWithDetails | null>(
    null
  );
  const [showArchived, setShowArchived] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [messageInput, setMessageInput] = useState('');
  const [showNewConversationModal, setShowNewConversationModal] = useState(false);
  const [newConversationUserId, setNewConversationUserId] = useState('');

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

  // Load conversations on mount
  useEffect(() => {
    fetchConversations(showArchived);
  }, [showArchived, fetchConversations]);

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
    if (!messageInput.trim() || !selectedConversation) return;

    const message = await sendMessage(selectedConversation.id, messageInput);
    if (message) {
      setMessageInput('');
      fetchMessages();
    }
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

  return (
    <div className="min-h-screen bg-base-100 pt-20">
      <div className="container mx-auto h-auto md:h-[calc(100vh-80px)] flex flex-col md:flex-row gap-4 p-4">
        {/* Conversations List */}
        <div className="w-full md:w-80 bg-base-100 rounded-lg border border-base-300 flex flex-col">
          {/* Header */}
          <div className="p-4 border-b border-base-300">
            <h2 className="text-xl font-bold mb-4">{tx('messaging')}</h2>

            {/* Search */}
            <div className="form-control mb-4">
              <input
                type="text"
                placeholder={tx('search_conversations')}
                className="input input-bordered input-sm"
                value={searchQuery}
                onChange={e => handleSearch(e.target.value)}
              />
            </div>

            {/* New conversation button */}
            <button
              className="btn btn-primary btn-sm w-full mb-4"
              onClick={() => setShowNewConversationModal(true)}
            >
              {tx('new_message')}
            </button>

            {/* Archive toggle */}
            <div className="form-control">
              <label className="label cursor-pointer">
                <span className="label-text text-sm">{tx('show_archived')}</span>
                <input
                  type="checkbox"
                  className="checkbox checkbox-sm"
                  checked={showArchived}
                  onChange={e => setShowArchived(e.target.checked)}
                />
              </label>
            </div>
          </div>

          {/* Conversations */}
          <div className="flex-1 overflow-y-auto">
            {conversationsLoading ? (
              <div className="flex items-center justify-center h-32">
                <div className="loading loading-spinner loading-sm"></div>
              </div>
            ) : displayedConversations.length === 0 ? (
              <div className="p-4 text-center text-base-content/50">
                {tx('no_conversations')}
              </div>
            ) : (
              displayedConversations.map(conversation => (
                <div
                  key={conversation.id}
                  className={`p-3 border-b border-base-300 cursor-pointer hover:bg-base-200 transition ${
                    selectedConversation?.id === conversation.id ? 'bg-primary/20' : ''
                  }`}
                  onClick={() => setSelectedConversation(conversation)}
                >
                  <div className="flex items-start gap-3">
                    {conversation.otherParticipant.avatar ? (
                      <img
                        src={conversation.otherParticipant.avatar}
                        alt={conversation.otherParticipant.name}
                        className="w-10 h-10 rounded-full flex-shrink-0"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold flex-shrink-0">
                        {conversation.otherParticipant.name?.charAt(0).toUpperCase()}
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-sm truncate">
                          {conversation.otherParticipant.name}
                        </h3>
                        {conversation.unreadCount > 0 && (
                          <span className="badge badge-primary badge-sm">
                            {conversation.unreadCount}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-base-content/60 truncate">
                        {conversation.lastMessage?.content || tx('no_messages')}
                      </p>
                      <p className="text-xs text-base-content/40">
                        {conversation.lastMessageAt
                          ? new Date(conversation.lastMessageAt).toLocaleString('fr-FR')
                          : ''}
                      </p>
                    </div>
                  </div>
                  {showArchived && (
                    <button
                      className="btn btn-xs btn-ghost mt-2"
                      onClick={e => {
                        e.stopPropagation();
                        handleUnarchive(conversation.id);
                      }}
                    >
                      {tx('unarchive')}
                    </button>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Chat Window */}
        <div className="flex-1 bg-base-100 rounded-lg border border-base-300 flex flex-col hidden md:flex">
          {selectedConversation ? (
            <>
              {/* Chat header with actions */}
              <div className="p-4 border-b border-base-300 flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-bold">
                    {selectedConversation.otherParticipant.name}
                  </h3>
                  {onlineStatus && (
                    <p className="text-xs text-base-content/60">
                      {onlineStatus.isOnline ? (
                        <>
                          <span className="inline-block w-2 h-2 bg-success rounded-full mr-1"></span>
                          {tx('online')}
                        </>
                      ) : (
                        <>
                          {tx('last_seen')}:{' '}
                          {new Date(onlineStatus.lastSeen).toLocaleTimeString('fr-FR')}
                        </>
                      )}
                    </p>
                  )}
                </div>
                <button
                  className="btn btn-ghost btn-sm"
                  onClick={handleArchive}
                  title={tx('archive')}
                >
                  📦
                </button>
              </div>

              {/* Chat messages */}
              <ChatWindow
                messages={messages}
                currentUserId={user?.id || ''}
                participantName={selectedConversation.otherParticipant.name}
                participantAvatar={selectedConversation.otherParticipant.avatar}
                onlineStatus={onlineStatus}
                typingUsers={typingUsers}
                isLoading={messagesLoading}
                onMarkAsRead={markAsRead}
              />

              {/* Message input */}
              <div className="p-4 border-t border-base-300">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder={tx('type_message')}
                    className="input input-bordered flex-1"
                    value={messageInput}
                    onChange={e => {
                      setMessageInput(e.target.value);
                      notifyTyping();
                    }}
                    onKeyPress={e => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                  />
                  <button
                    className="btn btn-primary"
                    onClick={handleSendMessage}
                    disabled={sendingMessage || !messageInput.trim()}
                  >
                    {sendingMessage ? (
                      <span className="loading loading-spinner loading-sm"></span>
                    ) : (
                      '➤'
                    )}
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex items-center justify-center h-full text-base-content/50">
              <p>{tx('select_conversation')}</p>
            </div>
          )}
        </div>

        {/* New conversation modal */}
        {showNewConversationModal && (
          <div className="modal modal-open">
            <div className="modal-box">
              <h3 className="font-bold text-lg mb-4">{tx('new_message')}</h3>
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">{tx('user_id')}</span>
                </label>
                <input
                  type="text"
                  placeholder={tx('enter_user_id')}
                  className="input input-bordered"
                  value={newConversationUserId}
                  onChange={e => setNewConversationUserId(e.target.value)}
                />
              </div>
              <div className="modal-action">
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
            ></div>
          </div>
        )}
      </div>
    </div>
  );
};
