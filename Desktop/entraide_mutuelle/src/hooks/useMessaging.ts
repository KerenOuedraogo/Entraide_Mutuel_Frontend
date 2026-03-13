import { useState, useCallback, useEffect, useRef } from 'react';
import axiosInstance from '../api/axiosInstance';
import { Message, Conversation, ConversationWithDetails, TypingIndicator, OnlineStatus, SearchResult } from '../types/messagingType';
import toast from 'react-hot-toast';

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
      const message = axiosInstance.isAxiosError(err)
        ? err.response?.data?.debugMessage || 'Erreur lors du chargement des conversations'
        : 'Erreur lors du chargement des conversations';
      setError(message);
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
      const message = axiosInstance.isAxiosError(err)
        ? err.response?.data?.debugMessage || 'Erreur lors du chargement des messages'
        : 'Erreur lors du chargement des messages';
      setError(message);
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
        const message = axiosInstance.isAxiosError(err)
          ? err.response?.data?.debugMessage || 'Erreur lors de l\'envoi du message'
          : 'Erreur lors de l\'envoi du message';
        setError(message);
        toast.error(message);
        return null;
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
        console.error('Erreur lors de la récupération du statut en ligne:', err);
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
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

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
      const message = axiosInstance.isAxiosError(err)
        ? err.response?.data?.debugMessage || 'Erreur lors de la recherche'
        : 'Erreur lors de la recherche';
      setError(message);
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
      const message = axiosInstance.isAxiosError(err)
        ? err.response?.data?.debugMessage || 'Erreur lors de l\'archivage'
        : 'Erreur lors de l\'archivage';
      setError(message);
      toast.error(message);
      return false;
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
      const message = axiosInstance.isAxiosError(err)
        ? err.response?.data?.debugMessage || 'Erreur lors de la restauration'
        : 'Erreur lors de la restauration';
      setError(message);
      toast.error(message);
      return false;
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
        const message = axiosInstance.isAxiosError(err)
          ? err.response?.data?.debugMessage || 'Erreur lors du démarrage de la conversation'
          : 'Erreur lors du démarrage de la conversation';
        setError(message);
        toast.error(message);
        return null;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return { startConversation, loading, error };
};
