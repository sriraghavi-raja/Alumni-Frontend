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

export default function ForumsScreen({ navigation }) {
  const { user } = useAuth();
  const [refreshing, setRefreshing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [forums, setForums] = useState([]);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedForum, setSelectedForum] = useState(null);
  const [forumModalVisible, setForumModalVisible] = useState(false);
  const [postModalVisible, setPostModalVisible] = useState(false);
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', name: 'All Forums', icon: 'grid-outline' },
    { id: 'technology', name: 'Technology', icon: 'laptop-outline' },
    { id: 'career', name: 'Career', icon: 'briefcase-outline' },
    { id: 'academic', name: 'Academic', icon: 'school-outline' },
    { id: 'alumni', name: 'Alumni Life', icon: 'people-outline' },
    { id: 'events', name: 'Events', icon: 'calendar-outline' },
    { id: 'general', name: 'General', icon: 'chatbubbles-outline' },
  ];

  useEffect(() => {
    loadForums();
  }, []);

  const loadForums = async () => {
    try {
      setLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockForums = [
        {
          id: 1,
          name: 'Tech Entrepreneurs',
          description: 'Discuss startup ideas, funding, and tech innovations',
          category: 'technology',
          members: 1250,
          posts: 342,
          lastActivity: '2 hours ago',
          icon: 'laptop',
          color: '#3b82f6',
          gradient: ['#3b82f6', '#1d4ed8'],
          isJoined: true,
        },
        {
          id: 2,
          name: 'Career Development',
          description: 'Share job opportunities, resume tips, and career advice',
          category: 'career',
          members: 2100,
          posts: 567,
          lastActivity: '4 hours ago',
          icon: 'briefcase',
          color: '#10b981',
          gradient: ['#10b981', '#059669'],
          isJoined: true,
        },
        {
          id: 3,
          name: 'CS Alumni 2020',
          description: 'Computer Science graduates from 2020 batch',
          category: 'academic',
          members: 89,
          posts: 156,
          lastActivity: '1 day ago',
          icon: 'school',
          color: '#8b5cf6',
          gradient: ['#8b5cf6', '#7c3aed'],
          isJoined: false,
        },
        {
          id: 4,
          name: 'Alumni Reunions',
          description: 'Plan and discuss upcoming reunions and meetups',
          category: 'events',
          members: 850,
          posts: 234,
          lastActivity: '6 hours ago',
          icon: 'calendar',
          color: '#f59e0b',
          gradient: ['#f59e0b', '#d97706'],
          isJoined: true,
        },
        {
          id: 5,
          name: 'General Discussion',
          description: 'General topics and casual conversations',
          category: 'general',
          members: 3200,
          posts: 890,
          lastActivity: '30 min ago',
          icon: 'chatbubbles',
          color: '#ef4444',
          gradient: ['#ef4444', '#dc2626'],
          isJoined: false,
        },
        {
          id: 6,
          name: 'Research & Innovation',
          description: 'Share research papers, patents, and innovations',
          category: 'academic',
          members: 450,
          posts: 123,
          lastActivity: '2 days ago',
          icon: 'flask',
          color: '#06b6d4',
          gradient: ['#06b6d4', '#0891b2'],
          isJoined: true,
        },
      ];

      setForums(mockForums);
    } catch (error) {
      Alert.alert('Error', 'Failed to load forums');
    } finally {
      setLoading(false);
    }
  };

  const loadPosts = async (forumId) => {
    // Simulate loading posts
    const mockPosts = [
      {
        id: 1,
        title: 'New AI startup looking for co-founders',
        content: 'We are building an AI-powered platform for healthcare. Looking for technical co-founders with ML experience.',
        author: 'John Smith',
        authorAvatar: 'https://via.placeholder.com/40',
        timestamp: '2 hours ago',
        likes: 15,
        comments: 8,
        isLiked: false,
        tags: ['AI', 'Healthcare', 'Startup'],
      },
      {
        id: 2,
        title: 'Best practices for remote work',
        content: 'With the shift to remote work, what are some strategies that have worked well for your teams?',
        author: 'Sarah Johnson',
        authorAvatar: 'https://via.placeholder.com/40',
        timestamp: '4 hours ago',
        likes: 23,
        comments: 12,
        isLiked: true,
        tags: ['Remote Work', 'Productivity'],
      },
      {
        id: 3,
        title: 'Alumni meetup in San Francisco',
        content: 'Planning a meetup for Bay Area alumni next month. Who\'s interested?',
        author: 'Mike Wilson',
        authorAvatar: 'https://via.placeholder.com/40',
        timestamp: '6 hours ago',
        likes: 31,
        comments: 18,
        isLiked: false,
        tags: ['Meetup', 'San Francisco'],
      },
    ];
    setPosts(mockPosts);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadForums();
    setRefreshing(false);
  };

  const openForum = (forum) => {
    setSelectedForum(forum);
    setForumModalVisible(true);
    loadPosts(forum.id);
  };

  const joinForum = async (forumId) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setForums(prev => prev.map(forum => 
        forum.id === forumId 
          ? { ...forum, isJoined: true, members: forum.members + 1 }
          : forum
      ));
      
      Alert.alert('Success', 'You have joined the forum!');
    } catch (error) {
      Alert.alert('Error', 'Failed to join forum');
    }
  };

  const createPost = async () => {
    if (!newPostTitle.trim() || !newPostContent.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    try {
      const newPost = {
        id: Date.now(),
        title: newPostTitle.trim(),
        content: newPostContent.trim(),
        author: user?.full_name,
        authorAvatar: 'https://via.placeholder.com/40',
        timestamp: 'now',
        likes: 0,
        comments: 0,
        isLiked: false,
        tags: [],
      };

      setPosts(prev => [newPost, ...prev]);
      setNewPostTitle('');
      setNewPostContent('');
      setPostModalVisible(false);
      
      Alert.alert('Success', 'Post created successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to create post');
    }
  };

  const likePost = (postId) => {
    setPosts(prev => prev.map(post => 
      post.id === postId 
        ? { 
            ...post, 
            isLiked: !post.isLiked,
            likes: post.isLiked ? post.likes - 1 : post.likes + 1
          }
        : post
    ));
  };

  const filteredForums = forums.filter(forum => {
    const matchesCategory = selectedCategory === 'all' || forum.category === selectedCategory;
    const matchesSearch = forum.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         forum.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getCategoryColor = (category) => {
    const colors = {
      technology: '#3b82f6',
      career: '#10b981',
      academic: '#8b5cf6',
      events: '#f59e0b',
      general: '#ef4444',
    };
    return colors[category] || '#64748b';
  };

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
                <Text style={styles.title}>Discussion Forums</Text>
                <Text style={styles.subtitle}>Connect and discuss with alumni</Text>
              </View>
              <TouchableOpacity 
                style={styles.createButton}
                onPress={() => setPostModalVisible(true)}
              >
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
              placeholder="Search forums and posts..."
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

        {/* Categories */}
        <Animatable.View animation="fadeInUp" duration={1000} delay={400} style={styles.categoriesContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesScroll}
          >
            {categories.map((category, index) => (
              <Animatable.View
                key={category.id}
                animation="fadeInRight"
                duration={1000}
                delay={600 + index * 100}
              >
                <TouchableOpacity
                  style={[
                    styles.categoryButton,
                    selectedCategory === category.id && styles.categoryButtonActive
                  ]}
                  onPress={() => setSelectedCategory(category.id)}
                >
                  <Ionicons
                    name={category.icon}
                    size={20}
                    color={selectedCategory === category.id ? '#ffffff' : '#64748b'}
                  />
                  <Text
                    style={[
                      styles.categoryText,
                      selectedCategory === category.id && styles.categoryTextActive
                    ]}
                  >
                    {category.name}
                  </Text>
                </TouchableOpacity>
              </Animatable.View>
            ))}
          </ScrollView>
        </Animatable.View>

        {/* Forums List */}
        <Animatable.View animation="fadeInUp" duration={1000} delay={800} style={styles.forumsContainer}>
          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#6366f1" />
              <Text style={styles.loadingText}>Loading forums...</Text>
            </View>
          ) : filteredForums.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Ionicons name="chatbubbles-outline" size={48} color="#64748b" />
              <Text style={styles.emptyText}>No forums found</Text>
              <Text style={styles.emptySubtext}>Try adjusting your search or filters</Text>
            </View>
          ) : (
            filteredForums.map((forum, index) => (
              <Animatable.View
                key={forum.id}
                animation="fadeInUp"
                duration={1000}
                delay={1000 + index * 100}
              >
                <TouchableOpacity 
                  style={styles.forumCard}
                  onPress={() => openForum(forum)}
                >
                  <View style={styles.forumHeader}>
                    <View style={styles.forumIconContainer}>
                      <LinearGradient
                        colors={forum.gradient}
                        style={styles.forumIcon}
                      >
                        <Ionicons name={forum.icon} size={24} color="#ffffff" />
                      </LinearGradient>
                    </View>
                    <View style={styles.forumInfo}>
                      <Text style={styles.forumName}>{forum.name}</Text>
                      <Text style={styles.forumDescription}>{forum.description}</Text>
                      <View style={styles.forumStats}>
                        <Text style={styles.forumStat}>
                          {forum.members.toLocaleString()} members
                        </Text>
                        <Text style={styles.forumStat}>
                          {forum.posts} posts
                        </Text>
                        <Text style={styles.forumStat}>
                          {forum.lastActivity}
                        </Text>
                      </View>
                    </View>
                    <View style={styles.forumActions}>
                      {forum.isJoined ? (
                        <View style={styles.joinedBadge}>
                          <Ionicons name="checkmark" size={16} color="#10b981" />
                          <Text style={styles.joinedText}>Joined</Text>
                        </View>
                      ) : (
                        <TouchableOpacity
                          style={styles.joinButton}
                          onPress={() => joinForum(forum.id)}
                        >
                          <LinearGradient
                            colors={['#6366f1', '#4f46e5']}
                            style={styles.joinButtonGradient}
                          >
                            <Text style={styles.joinButtonText}>Join</Text>
                          </LinearGradient>
                        </TouchableOpacity>
                      )}
                    </View>
                  </View>
                </TouchableOpacity>
              </Animatable.View>
            ))
          )}
        </Animatable.View>
      </ScrollView>

      {/* Forum Modal */}
      <Modal
        visible={forumModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setForumModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <TouchableOpacity onPress={() => setForumModalVisible(false)}>
                <Ionicons name="arrow-back" size={24} color="#1e293b" />
              </TouchableOpacity>
              <Text style={styles.modalTitle}>{selectedForum?.name}</Text>
              <TouchableOpacity onPress={() => setPostModalVisible(true)}>
                <Ionicons name="add" size={24} color="#6366f1" />
              </TouchableOpacity>
            </View>

            <FlatList
              style={styles.postsList}
              data={posts}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => (
                <View style={styles.postCard}>
                  <View style={styles.postHeader}>
                    <Image
                      source={{ uri: item.authorAvatar }}
                      style={styles.postAuthorAvatar}
                    />
                    <View style={styles.postAuthorInfo}>
                      <Text style={styles.postAuthorName}>{item.author}</Text>
                      <Text style={styles.postTimestamp}>{item.timestamp}</Text>
                    </View>
                  </View>
                  
                  <Text style={styles.postTitle}>{item.title}</Text>
                  <Text style={styles.postContent}>{item.content}</Text>
                  
                  {item.tags.length > 0 && (
                    <View style={styles.postTags}>
                      {item.tags.map((tag, index) => (
                        <View key={index} style={styles.postTag}>
                          <Text style={styles.postTagText}>{tag}</Text>
                        </View>
                      ))}
                    </View>
                  )}
                  
                  <View style={styles.postActions}>
                    <TouchableOpacity
                      style={styles.postAction}
                      onPress={() => likePost(item.id)}
                    >
                      <Ionicons
                        name={item.isLiked ? 'heart' : 'heart-outline'}
                        size={20}
                        color={item.isLiked ? '#ef4444' : '#64748b'}
                      />
                      <Text style={styles.postActionText}>{item.likes}</Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity style={styles.postAction}>
                      <Ionicons name="chatbubble-outline" size={20} color="#64748b" />
                      <Text style={styles.postActionText}>{item.comments}</Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity style={styles.postAction}>
                      <Ionicons name="share-outline" size={20} color="#64748b" />
                    </TouchableOpacity>
                  </View>
                </View>
              )}
            />
          </View>
        </View>
      </Modal>

      {/* Create Post Modal */}
      <Modal
        visible={postModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setPostModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <TouchableOpacity onPress={() => setPostModalVisible(false)}>
                <Ionicons name="close" size={24} color="#64748b" />
              </TouchableOpacity>
              <Text style={styles.modalTitle}>Create Post</Text>
              <TouchableOpacity onPress={createPost}>
                <Text style={styles.postButton}>Post</Text>
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.createPostBody}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Title</Text>
                <TextInput
                  style={styles.titleInput}
                  placeholder="Enter post title..."
                  value={newPostTitle}
                  onChangeText={setNewPostTitle}
                  maxLength={100}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Content</Text>
                <TextInput
                  style={styles.contentInput}
                  placeholder="What's on your mind?"
                  value={newPostContent}
                  onChangeText={setNewPostContent}
                  multiline
                  numberOfLines={6}
                  maxLength={1000}
                />
              </View>
            </ScrollView>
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
  createButton: {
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
  categoriesContainer: {
    marginBottom: 20,
  },
  categoriesScroll: {
    paddingHorizontal: 20,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginRight: 12,
    borderRadius: 20,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  categoryButtonActive: {
    backgroundColor: '#6366f1',
    borderColor: '#6366f1',
  },
  categoryText: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '500',
    color: '#64748b',
  },
  categoryTextActive: {
    color: '#ffffff',
  },
  forumsContainer: {
    paddingHorizontal: 20,
  },
  forumCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  forumHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  forumIconContainer: {
    marginRight: 15,
  },
  forumIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  forumInfo: {
    flex: 1,
  },
  forumName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 4,
  },
  forumDescription: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 8,
  },
  forumStats: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  forumStat: {
    fontSize: 12,
    color: '#94a3b8',
    marginRight: 12,
    marginBottom: 4,
  },
  forumActions: {
    alignItems: 'flex-end',
  },
  joinedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#f0fdf4',
    borderWidth: 1,
    borderColor: '#bbf7d0',
  },
  joinedText: {
    marginLeft: 4,
    fontSize: 12,
    color: '#10b981',
    fontWeight: '500',
  },
  joinButton: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  joinButtonGradient: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  joinButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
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
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  postButton: {
    fontSize: 16,
    color: '#6366f1',
    fontWeight: '600',
  },
  postsList: {
    flex: 1,
    padding: 16,
  },
  postCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  postAuthorAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 12,
  },
  postAuthorInfo: {
    flex: 1,
  },
  postAuthorName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1e293b',
  },
  postTimestamp: {
    fontSize: 12,
    color: '#64748b',
  },
  postTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 8,
  },
  postContent: {
    fontSize: 14,
    color: '#64748b',
    lineHeight: 20,
    marginBottom: 12,
  },
  postTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
  },
  postTag: {
    backgroundColor: '#f1f5f9',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 6,
    marginBottom: 6,
  },
  postTagText: {
    fontSize: 12,
    color: '#475569',
  },
  postActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  postAction: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },
  postActionText: {
    marginLeft: 4,
    fontSize: 14,
    color: '#64748b',
  },
  createPostBody: {
    padding: 16,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 8,
  },
  titleInput: {
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    color: '#1e293b',
    backgroundColor: '#f8fafc',
  },
  contentInput: {
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    color: '#1e293b',
    backgroundColor: '#f8fafc',
    textAlignVertical: 'top',
  },
});
