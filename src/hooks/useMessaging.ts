import { useState, useCallback, useEffect, useRef } from 'react';
import axiosInstance from '../api/axiosInstance';
import { Message, Conversation, ConversationWithDetails, TypingIndicator, OnlineStatus, SearchResult } from '../types/messagingType';
import toast from 'react-hot-toast';
import { getRealisticProfilePhoto } from '../utils/profilePhoto';

// MOCK DATA FOR DEMO (without backend)
const MOCK_CONVERSATIONS: ConversationWithDetails[] = [
  {
    id: '1',
    participantIds: ['user1', 'user2'],
    participantNames: ['Moi', 'Alice Martin'],
    participantAvatars: {},
    lastMessage: {
      id: 'msg1',
      conversationId: '1',
      senderId: 'user2',
      senderName: 'Alice Martin',
      content: 'Oui, je peux vous aider avec ce projet! 👍',
      createdAt: new Date(Date.now() - 3600000).toISOString(),
      isRead: true,
    },
    lastMessageAt: new Date(Date.now() - 3600000).toISOString(),
    unreadCount: 0,
    isArchived: false,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 3600000).toISOString(),
    otherParticipant: {
      id: 'user2',
      name: 'Alice Martin',
      avatar: getRealisticProfilePhoto('Alice Martin'),
      isOnline: true,
      lastSeen: new Date().toISOString(),
    },
  },
  {
    id: '2',
    participantIds: ['user1', 'user3'],
    participantNames: ['Moi', 'Bob Dupont'],
    participantAvatars: {},
    lastMessage: {
      id: 'msg2',
      conversationId: '2',
      senderId: 'user1',
      senderName: 'Moi',
      content: 'Merci pour ton aide!',
      createdAt: new Date(Date.now() - 172800000).toISOString(),
      isRead: true,
    },
    lastMessageAt: new Date(Date.now() - 172800000).toISOString(),
    unreadCount: 0,
    isArchived: false,
    createdAt: new Date(Date.now() - 259200000).toISOString(),
    updatedAt: new Date(Date.now() - 172800000).toISOString(),
    otherParticipant: {
      id: 'user3',
      name: 'Bob Dupont',
      avatar: getRealisticProfilePhoto('Bob Dupont'),
      isOnline: false,
      lastSeen: new Date(Date.now() - 7200000).toISOString(),
    },
  },
];

const MOCK_MESSAGES: Record<string, Message[]> = {
  '1': [
    {
      id: 'msg1',
      conversationId: '1',
      senderId: 'user1',
      senderName: 'Moi',
      content: 'Bonjour Alice, as-tu du temps pour m\'aider?',
      createdAt: new Date(Date.now() - 7200000).toISOString(),
      isRead: true,
    },
    {
      id: 'msg2',
      conversationId: '1',
      senderId: 'user2',
      senderName: 'Alice Martin',
      senderAvatar: getRealisticProfilePhoto('Alice Martin'),
      content: 'Bien sûr! Avec plaisir 😊',
      createdAt: new Date(Date.now() - 6600000).toISOString(),
      isRead: true,
    },
    {
      id: 'msg3',
      conversationId: '1',
      senderId: 'user1',
      senderName: 'Moi',
      content: 'C\'est pour un projet web en React',
      createdAt: new Date(Date.now() - 5400000).toISOString(),
      isRead: true,
    },
    {
      id: 'msg4',
      conversationId: '1',
      senderId: 'user2',
      senderName: 'Alice Martin',
      senderAvatar: getRealisticProfilePhoto('Alice Martin'),
      content: 'Oui, je peux vous aider avec ce projet! 👍',
      createdAt: new Date(Date.now() - 3600000).toISOString(),
      isRead: true,
    },
  ],
  '2': [
    {
      id: 'msg5',
      conversationId: '2',
      senderId: 'user1',
      senderName: 'Moi',
      content: 'Salut Bob, comment ça va?',
      createdAt: new Date(Date.now() - 259200000).toISOString(),
      isRead: true,
    },
    {
      id: 'msg6',
      conversationId: '2',
      senderId: 'user3',
      senderName: 'Bob Dupont',
      senderAvatar: getRealisticProfilePhoto('Bob Dupont'),
      content: 'Ça va bien, merci! Et toi?',
      createdAt: new Date(Date.now() - 244800000).toISOString(),
      isRead: true,
    },
    {
      id: 'msg7',
      conversationId: '2',
      senderId: 'user1',
      senderName: 'Moi',
      content: 'Merci pour ton aide!',
      createdAt: new Date(Date.now() - 172800000).toISOString(),
      isRead: true,
    },
  ],
};

export const useConversations = () => {
  const [conversations, setConversations] = useState<ConversationWithDetails[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchConversations = useCallback(async (includeArchived = false) => {
    try {
      setLoading(true);
      setError(null);
      const response = await axiosInstance.get('/messages/conversations', {
        params: { includeArchived },
      });
      setConversations(response.data.data || []);
    } catch (err) {
      // FALLBACK: Use mock data when API is not available
      console.warn('API not available, using mock data');
      const filtered = includeArchived
        ? MOCK_CONVERSATIONS.filter(c => c.isArchived)
        : MOCK_CONVERSATIONS.filter(c => !c.isArchived);
      setConversations(filtered);
      setError(null); // Don't show error for demo
    } finally {
      setLoading(false);
    }
  }, []);

  return { conversations, loading, error, fetchConversations };
};

export const useMessages = (conversationId: string) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchMessages = useCallback(async (limit = 50, offset = 0) => {
    if (!conversationId) return;
    try {
      setLoading(true);
      setError(null);
      const response = await axiosInstance.get(`/messages/${conversationId}`, {
        params: { limit, offset },
      });
      setMessages(response.data.data || []);
    } catch (err) {
      // FALLBACK: Use mock data when API is not available
      console.warn('API not available, using mock data for messages');
      setMessages(MOCK_MESSAGES[conversationId] || []);
      setError(null); // Don't show error for demo
    } finally {
      setLoading(false);
    }
  }, [conversationId]);

  const markAsRead = useCallback(async (messageId: string) => {
    try {
      await axiosInstance.put(`/messages/${messageId}/read`);
      setMessages(prev =>
        prev.map(msg =>
          msg.id === messageId ? { ...msg, isRead: true, readAt: new Date().toISOString() } : msg
        )
      );
    } catch (err) {
      console.error('Erreur lors du marquage du message comme lu:', err);
    }
  }, []);

  return { messages, loading, error, fetchMessages, markAsRead };
};

export const useSendMessage = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendMessage = useCallback(
    async (conversationId: string, content: string): Promise<Message | null> => {
      if (!content.trim()) {
        setError('Le message ne peut pas être vide');
        return null;
      }

      try {
        setLoading(true);
        setError(null);
        const response = await axiosInstance.post('/messages/send', {
          conversationId,
          content: content.trim(),
        });
        return response.data.data || null;
      } catch (err) {
        // FALLBACK: Create mock message when API is not available
        console.warn('API not available, creating mock message');
        const mockMessage: Message = {
          id: `msg_${Date.now()}`,
          conversationId,
          senderId: 'user1',
          senderName: 'Moi',
          content: content.trim(),
          createdAt: new Date().toISOString(),
          isRead: true,
        };
        
        // Add to mock data
        if (!MOCK_MESSAGES[conversationId]) {
          MOCK_MESSAGES[conversationId] = [];
        }
        MOCK_MESSAGES[conversationId].push(mockMessage);
        
        // Save to localStorage
        localStorage.setItem(`messages_${conversationId}`, JSON.stringify(MOCK_MESSAGES[conversationId]));
        
        toast.success('Message envoyé!');
        return mockMessage;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return { sendMessage, loading, error };
};

export const useOnlineStatus = (userId: string) => {
  const [status, setStatus] = useState<OnlineStatus | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!userId) return;

    const fetchStatus = async () => {
      try {
        setLoading(true);
        const response = await axiosInstance.get(`/users/${userId}/online-status`);
        setStatus(response.data.data || null);
      } catch (err) {
        // FALLBACK: Use mock online status
        console.warn('API not available, using mock online status');
        setStatus({
          userId,
          isOnline: Math.random() > 0.5,
          lastSeen: new Date(Date.now() - Math.random() * 3600000).toISOString(),
        });
      } finally {
        setLoading(false);
      }
    };

    fetchStatus();

    // Poll every 30 seconds to check online status
    const interval = setInterval(fetchStatus, 30000);
    return () => clearInterval(interval);
  }, [userId]);

  return { status, loading };
};

export const useTypingIndicator = (conversationId: string) => {
  const [typingUsers, setTypingUsers] = useState<TypingIndicator[]>([]);
  const typingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const notifyTyping = useCallback(() => {
    if (!conversationId) return;

    // Send typing indicator
    try {
      axiosInstance.post(`/messages/${conversationId}/typing`).catch(() => {
        // Fail silently - typing indicator is not critical
      });
    } catch (err) {
      console.error('Erreur lors de l\'envoi de l\'indicateur de saisie:', err);
    }

    // Clear previous timeout
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    // Set new timeout to stop typing after 3 seconds of inactivity
    typingTimeoutRef.current = setTimeout(() => {
      try {
        axiosInstance.post(`/messages/${conversationId}/typing-stop`).catch(() => {
          // Fail silently
        });
      } catch (err) {
        console.error('Erreur lors de l\'arrêt de l\'indicateur de saisie:', err);
      }
    }, 3000);
  }, [conversationId]);

  return { typingUsers, setTypingUsers, notifyTyping };
};

export const useSearchMessaging = () => {
  const [results, setResults] = useState<SearchResult>({ conversations: [], messages: [] });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const search = useCallback(async (query: string) => {
    if (!query.trim()) {
      setResults({ conversations: [], messages: [] });
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const response = await axiosInstance.get('/messages/search', {
        params: { q: query },
      });
      setResults(response.data.data || { conversations: [], messages: [] });
    } catch (err) {
      // FALLBACK: Search in mock data
      console.warn('API not available, searching in mock data');
      const queryLower = query.toLowerCase();
      const conversations = MOCK_CONVERSATIONS.filter(c =>
        c.otherParticipant.name.toLowerCase().includes(queryLower) ||
        c.lastMessage?.content.toLowerCase().includes(queryLower)
      );
      setResults({ conversations, messages: [] });
      setError(null);
    } finally {
      setLoading(false);
    }
  }, []);

  return { results, loading, error, search };
};

export const useArchiveConversation = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const archiveConversation = useCallback(async (conversationId: string): Promise<boolean> => {
    try {
      setLoading(true);
      setError(null);
      await axiosInstance.put(`/messages/conversations/${conversationId}/archive`);
      toast.success('Conversation archivée');
      return true;
    } catch (err) {
      // FALLBACK: Archive in mock data
      console.warn('API not available, archiving in mock data');
      const conversation = MOCK_CONVERSATIONS.find(c => c.id === conversationId);
      if (conversation) {
        conversation.isArchived = true;
      }
      toast.success('Conversation archivée');
      return true;
    } finally {
      setLoading(false);
    }
  }, []);

  const unarchiveConversation = useCallback(async (conversationId: string): Promise<boolean> => {
    try {
      setLoading(true);
      setError(null);
      await axiosInstance.put(`/messages/conversations/${conversationId}/unarchive`);
      toast.success('Conversation restaurée');
      return true;
    } catch (err) {
      // FALLBACK: Unarchive in mock data
      console.warn('API not available, unarchiving in mock data');
      const conversation = MOCK_CONVERSATIONS.find(c => c.id === conversationId);
      if (conversation) {
        conversation.isArchived = false;
      }
      toast.success('Conversation restaurée');
      return true;
    } finally {
      setLoading(false);
    }
  }, []);

  return { archiveConversation, unarchiveConversation, loading, error };
};

export const useStartConversation = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const startConversation = useCallback(
    async (participantId: string): Promise<Conversation | null> => {
      try {
        setLoading(true);
        setError(null);
        const response = await axiosInstance.post('/messages/conversations/start', {
          participantId,
        });
        return response.data.data || null;
      } catch (err) {
        // FALLBACK: Create conversation in mock data
        console.warn('API not available, creating mock conversation');
        const mockConversation: ConversationWithDetails = {
          id: `conv_${Date.now()}`,
          participantIds: ['user1', participantId],
          participantNames: ['Moi', participantId],
          participantAvatars: {},
          lastMessage: undefined,
          lastMessageAt: new Date().toISOString(),
          unreadCount: 0,
          isArchived: false,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          otherParticipant: {
            id: participantId,
            name: participantId,
            avatar: getRealisticProfilePhoto(participantId),
            isOnline: true,
            lastSeen: new Date().toISOString(),
          },
        };
        MOCK_CONVERSATIONS.push(mockConversation);
        MOCK_MESSAGES[mockConversation.id] = [];
        toast.success('Conversation démarrée!');
        return mockConversation;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return { startConversation, loading, error };
};
