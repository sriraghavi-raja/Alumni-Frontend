import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  RefreshControl,
  TextInput,
  Image,
  Alert,
  ActivityIndicator,
  Modal,
  FlatList,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
import { useAuth } from '../context/AuthContext';

const { width } = Dimensions.get('window');

export default function MessagingScreen({ navigation }) {
  const { user } = useAuth();
  const [refreshing, setRefreshing] = useState(false);
  const [selectedTab, setSelectedTab] = useState('chats');
  const [searchQuery, setSearchQuery] = useState('');
  const [chats, setChats] = useState([]);
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedChat, setSelectedChat] = useState(null);
  const [chatModalVisible, setChatModalVisible] = useState(false);
  const [messageText, setMessageText] = useState('');
  const [messages, setMessages] = useState([]);

  const tabs = [
    { id: 'chats', name: 'Chats', icon: 'chatbubbles-outline' },
    { id: 'groups', name: 'Groups', icon: 'people-outline' },
    { id: 'calls', name: 'Calls', icon: 'call-outline' },
  ];

  useEffect(() => {
    loadChats();
  }, []);

  const loadChats = async () => {
    try {
      setLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockChats = [
        {
          id: 1,
          type: 'direct',
          name: 'John Smith',
          lastMessage: 'Hey! How are you doing?',
          timestamp: '2 min ago',
          unreadCount: 2,
          avatar: 'https://via.placeholder.com/50',
          online: true,
          lastMessageType: 'text',
        },
        {
          id: 2,
          type: 'direct',
          name: 'Sarah Johnson',
          lastMessage: 'Thanks for the recommendation!',
          timestamp: '1 hour ago',
          unreadCount: 0,
          avatar: 'https://via.placeholder.com/50',
          online: false,
          lastMessageType: 'text',
        },
        {
          id: 3,
          type: 'direct',
          name: 'Mike Wilson',
          lastMessage: 'See you at the event tomorrow',
          timestamp: '3 hours ago',
          unreadCount: 1,
          avatar: 'https://via.placeholder.com/50',
          online: true,
          lastMessageType: 'text',
        },
        {
          id: 4,
          type: 'group',
          name: 'CS Alumni 2020',
          lastMessage: 'Emily: Great meetup yesterday!',
          timestamp: '5 hours ago',
          unreadCount: 5,
          avatar: 'https://via.placeholder.com/50',
          online: false,
          lastMessageType: 'text',
          members: 12,
        },
        {
          id: 5,
          type: 'group',
          name: 'Tech Entrepreneurs',
          lastMessage: 'David shared a file',
          timestamp: '1 day ago',
          unreadCount: 0,
          avatar: 'https://via.placeholder.com/50',
          online: false,
          lastMessageType: 'file',
          members: 25,
        },
      ];

      const mockGroups = [
        {
          id: 1,
          name: 'CS Alumni 2020',
          description: 'Computer Science graduates from 2020',
          avatar: 'https://via.placeholder.com/50',
          members: 12,
          lastActivity: '5 hours ago',
          unreadCount: 5,
        },
        {
          id: 2,
          name: 'Tech Entrepreneurs',
          description: 'Alumni working in tech startups',
          avatar: 'https://via.placeholder.com/50',
          members: 25,
          lastActivity: '1 day ago',
          unreadCount: 0,
        },
        {
          id: 3,
          name: 'Business Alumni',
          description: 'Business Administration graduates',
          avatar: 'https://via.placeholder.com/50',
          members: 18,
          lastActivity: '2 days ago',
          unreadCount: 2,
        },
      ];

      setChats(mockChats);
      setGroups(mockGroups);
    } catch (error) {
      Alert.alert('Error', 'Failed to load chats');
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadChats();
    setRefreshing(false);
  };

  const openChat = (chat) => {
    setSelectedChat(chat);
    setChatModalVisible(true);
    loadMessages(chat.id);
  };

  const loadMessages = async (chatId) => {
    // Simulate loading messages
    const mockMessages = [
      {
        id: 1,
        senderId: 1,
        senderName: 'John Smith',
        text: 'Hey! How are you doing?',
        timestamp: '2 min ago',
        type: 'text',
        isOwn: false,
      },
      {
        id: 2,
        senderId: user?.id,
        senderName: user?.full_name,
        text: 'I\'m doing great! Thanks for asking.',
        timestamp: '1 min ago',
        type: 'text',
        isOwn: true,
      },
      {
        id: 3,
        senderId: 1,
        senderName: 'John Smith',
        text: 'That\'s awesome! Are you still working at Google?',
        timestamp: '1 min ago',
        type: 'text',
        isOwn: false,
      },
    ];
    setMessages(mockMessages);
  };

  const sendMessage = async () => {
    if (!messageText.trim()) return;

    const newMessage = {
      id: Date.now(),
      senderId: user?.id,
      senderName: user?.full_name,
      text: messageText.trim(),
      timestamp: 'now',
      type: 'text',
      isOwn: true,
    };

    setMessages(prev => [...prev, newMessage]);
    setMessageText('');

    // Simulate sending message
    setTimeout(() => {
      const replyMessage = {
        id: Date.now() + 1,
        senderId: selectedChat?.id,
        senderName: selectedChat?.name,
        text: 'Thanks for your message!',
        timestamp: 'now',
        type: 'text',
        isOwn: false,
      };
      setMessages(prev => [...prev, replyMessage]);
    }, 1000);
  };

  const createGroup = () => {
    Alert.alert('Create Group', 'Group creation feature coming soon!');
  };

  const startCall = (chat) => {
    Alert.alert('Start Call', `Calling ${chat.name}...`);
  };

  const getMessageIcon = (type) => {
    switch (type) {
      case 'file': return 'document-outline';
      case 'image': return 'image-outline';
      case 'video': return 'videocam-outline';
      default: return 'chatbubble-outline';
    }
  };

  const filteredChats = chats.filter(chat => 
    chat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    chat.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredGroups = groups.filter(group => 
    group.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    group.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Animatable.View animation="fadeInDown" duration={1000} style={styles.header}>
          <LinearGradient
            colors={['#6366f1', '#8b5cf6']}
            style={styles.headerGradient}
          >
            <View style={styles.headerContent}>
              <View>
                <Text style={styles.title}>Messages</Text>
                <Text style={styles.subtitle}>Stay connected with alumni</Text>
              </View>
              <TouchableOpacity style={styles.newChatButton}>
                <Ionicons name="add" size={24} color="#ffffff" />
              </TouchableOpacity>
            </View>
          </LinearGradient>
        </Animatable.View>

        {/* Search Bar */}
        <Animatable.View animation="fadeInUp" duration={1000} delay={200} style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Ionicons name="search" size={20} color="#64748b" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search messages..."
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholderTextColor="#94a3b8"
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <Ionicons name="close-circle" size={20} color="#64748b" />
              </TouchableOpacity>
            )}
          </View>
        </Animatable.View>

        {/* Tabs */}
        <Animatable.View animation="fadeInUp" duration={1000} delay={400} style={styles.tabsContainer}>
          <View style={styles.tabs}>
            {tabs.map((tab) => (
              <TouchableOpacity
                key={tab.id}
                style={[
                  styles.tab,
                  selectedTab === tab.id && styles.tabActive
                ]}
                onPress={() => setSelectedTab(tab.id)}
              >
                <Ionicons
                  name={tab.icon}
                  size={20}
                  color={selectedTab === tab.id ? '#ffffff' : '#64748b'}
                />
                <Text
                  style={[
                    styles.tabText,
                    selectedTab === tab.id && styles.tabTextActive
                  ]}
                >
                  {tab.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Animatable.View>

        {/* Content */}
        <Animatable.View animation="fadeInUp" duration={1000} delay={600} style={styles.contentContainer}>
          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#6366f1" />
              <Text style={styles.loadingText}>Loading messages...</Text>
            </View>
          ) : selectedTab === 'chats' ? (
            filteredChats.length === 0 ? (
              <View style={styles.emptyContainer}>
                <Ionicons name="chatbubbles-outline" size={48} color="#64748b" />
                <Text style={styles.emptyText}>No chats found</Text>
                <Text style={styles.emptySubtext}>Start a conversation with alumni</Text>
              </View>
            ) : (
              filteredChats.map((chat, index) => (
                <Animatable.View
                  key={chat.id}
                  animation="fadeInUp"
                  duration={1000}
                  delay={800 + index * 100}
                >
                  <TouchableOpacity 
                    style={styles.chatCard}
                    onPress={() => openChat(chat)}
                  >
                    <View style={styles.chatHeader}>
                      <View style={styles.chatAvatarContainer}>
                        <Image
                          source={{ uri: chat.avatar }}
                          style={styles.chatAvatar}
                        />
                        {chat.online && <View style={styles.onlineIndicator} />}
                      </View>
                      <View style={styles.chatInfo}>
                        <View style={styles.chatNameRow}>
                          <Text style={styles.chatName}>{chat.name}</Text>
                          <Text style={styles.chatTimestamp}>{chat.timestamp}</Text>
                        </View>
                        <View style={styles.chatMessageRow}>
                          <Ionicons
                            name={getMessageIcon(chat.lastMessageType)}
                            size={16}
                            color="#64748b"
                          />
                          <Text style={styles.chatLastMessage} numberOfLines={1}>
                            {chat.lastMessage}
                          </Text>
                          {chat.unreadCount > 0 && (
                            <View style={styles.unreadBadge}>
                              <Text style={styles.unreadCount}>
                                {chat.unreadCount > 99 ? '99+' : chat.unreadCount}
                              </Text>
                            </View>
                          )}
                        </View>
                      </View>
                      <View style={styles.chatActions}>
                        <TouchableOpacity
                          style={styles.callButton}
                          onPress={() => startCall(chat)}
                        >
                          <Ionicons name="call" size={20} color="#6366f1" />
                        </TouchableOpacity>
                      </View>
                    </View>
                    {chat.type === 'group' && (
                      <View style={styles.groupInfo}>
                        <Text style={styles.groupMembers}>{chat.members} members</Text>
                      </View>
                    )}
                  </TouchableOpacity>
                </Animatable.View>
              ))
            )
          ) : selectedTab === 'groups' ? (
            <View>
              <View style={styles.groupsHeader}>
                <Text style={styles.sectionTitle}>Your Groups</Text>
                <TouchableOpacity style={styles.createGroupButton} onPress={createGroup}>
                  <Ionicons name="add" size={20} color="#6366f1" />
                  <Text style={styles.createGroupText}>Create Group</Text>
                </TouchableOpacity>
              </View>
              {filteredGroups.map((group, index) => (
                <Animatable.View
                  key={group.id}
                  animation="fadeInUp"
                  duration={1000}
                  delay={800 + index * 100}
                >
                  <TouchableOpacity 
                    style={styles.groupCard}
                    onPress={() => openChat(group)}
                  >
                    <Image
                      source={{ uri: group.avatar }}
                      style={styles.groupAvatar}
                    />
                    <View style={styles.groupInfo}>
                      <Text style={styles.groupName}>{group.name}</Text>
                      <Text style={styles.groupDescription}>{group.description}</Text>
                      <View style={styles.groupMeta}>
                        <Text style={styles.groupMembers}>{group.members} members</Text>
                        <Text style={styles.groupLastActivity}>{group.lastActivity}</Text>
                      </View>
                    </View>
                    {group.unreadCount > 0 && (
                      <View style={styles.unreadBadge}>
                        <Text style={styles.unreadCount}>
                          {group.unreadCount > 99 ? '99+' : group.unreadCount}
                        </Text>
                      </View>
                    )}
                  </TouchableOpacity>
                </Animatable.View>
              ))}
            </View>
          ) : (
            <View style={styles.emptyContainer}>
              <Ionicons name="call-outline" size={48} color="#64748b" />
              <Text style={styles.emptyText}>Call History</Text>
              <Text style={styles.emptySubtext}>Your call history will appear here</Text>
            </View>
          )}
        </Animatable.View>
      </ScrollView>

      {/* Chat Modal */}
      <Modal
        visible={chatModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setChatModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.chatHeader}>
              <TouchableOpacity onPress={() => setChatModalVisible(false)}>
                <Ionicons name="arrow-back" size={24} color="#1e293b" />
              </TouchableOpacity>
              <View style={styles.chatHeaderInfo}>
                <Text style={styles.chatHeaderName}>{selectedChat?.name}</Text>
                <Text style={styles.chatHeaderStatus}>
                  {selectedChat?.online ? 'Online' : 'Last seen recently'}
                </Text>
              </View>
              <TouchableOpacity onPress={() => startCall(selectedChat)}>
                <Ionicons name="call" size={24} color="#6366f1" />
              </TouchableOpacity>
            </View>

            <FlatList
              style={styles.messagesList}
              data={messages}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => (
                <View style={[
                  styles.messageBubble,
                  item.isOwn ? styles.messageBubbleOwn : styles.messageBubbleOther
                ]}>
                  <Text style={[
                    styles.messageText,
                    item.isOwn ? styles.messageTextOwn : styles.messageTextOther
                  ]}>
                    {item.text}
                  </Text>
                  <Text style={[
                    styles.messageTime,
                    item.isOwn ? styles.messageTimeOwn : styles.messageTimeOther
                  ]}>
                    {item.timestamp}
                  </Text>
                </View>
              )}
            />

            <View style={styles.messageInputContainer}>
              <TextInput
                style={styles.messageInput}
                placeholder="Type a message..."
                value={messageText}
                onChangeText={setMessageText}
                multiline
                maxLength={500}
              />
              <TouchableOpacity
                style={styles.sendButton}
                onPress={sendMessage}
                disabled={!messageText.trim()}
              >
                <LinearGradient
                  colors={messageText.trim() ? ['#6366f1', '#4f46e5'] : ['#e2e8f0', '#cbd5e1']}
                  style={styles.sendButtonGradient}
                >
                  <Ionicons name="send" size={20} color="#ffffff" />
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  header: {
    marginBottom: 20,
  },
  headerGradient: {
    paddingHorizontal: 20,
    paddingVertical: 30,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  newChatButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: '#1e293b',
  },
  tabsContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  tabActive: {
    backgroundColor: '#6366f1',
  },
  tabText: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '500',
    color: '#64748b',
  },
  tabTextActive: {
    color: '#ffffff',
  },
  contentContainer: {
    paddingHorizontal: 20,
  },
  chatCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  chatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  chatAvatarContainer: {
    position: 'relative',
    marginRight: 12,
  },
  chatAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#10b981',
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  chatInfo: {
    flex: 1,
  },
  chatNameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  chatName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
  },
  chatTimestamp: {
    fontSize: 12,
    color: '#64748b',
  },
  chatMessageRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  chatLastMessage: {
    flex: 1,
    marginLeft: 6,
    fontSize: 14,
    color: '#64748b',
  },
  chatActions: {
    marginLeft: 12,
  },
  callButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#f1f5f9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  groupInfo: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
  },
  groupMembers: {
    fontSize: 12,
    color: '#64748b',
  },
  unreadBadge: {
    backgroundColor: '#ef4444',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  unreadCount: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
  groupsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  createGroupButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#f1f5f9',
  },
  createGroupText: {
    marginLeft: 4,
    fontSize: 14,
    color: '#6366f1',
    fontWeight: '500',
  },
  groupCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  groupAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  groupName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 2,
  },
  groupDescription: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 4,
  },
  groupMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  groupLastActivity: {
    fontSize: 12,
    color: '#64748b',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#64748b',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    marginTop: 16,
    fontSize: 18,
    color: '#64748b',
    fontWeight: '600',
  },
  emptySubtext: {
    marginTop: 8,
    fontSize: 14,
    color: '#94a3b8',
    textAlign: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  chatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  chatHeaderInfo: {
    flex: 1,
    marginLeft: 12,
  },
  chatHeaderName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b',
  },
  chatHeaderStatus: {
    fontSize: 14,
    color: '#64748b',
  },
  messagesList: {
    flex: 1,
    padding: 16,
  },
  messageBubble: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 16,
    marginBottom: 8,
  },
  messageBubbleOwn: {
    alignSelf: 'flex-end',
    backgroundColor: '#6366f1',
  },
  messageBubbleOther: {
    alignSelf: 'flex-start',
    backgroundColor: '#f1f5f9',
  },
  messageText: {
    fontSize: 16,
    lineHeight: 20,
  },
  messageTextOwn: {
    color: '#ffffff',
  },
  messageTextOther: {
    color: '#1e293b',
  },
  messageTime: {
    fontSize: 12,
    marginTop: 4,
  },
  messageTimeOwn: {
    color: 'rgba(255, 255, 255, 0.7)',
  },
  messageTimeOther: {
    color: '#64748b',
  },
  messageInputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
  },
  messageInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 16,
    color: '#1e293b',
    maxHeight: 100,
    marginRight: 12,
  },
  sendButton: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  sendButtonGradient: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
