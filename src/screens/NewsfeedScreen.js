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

export default function NewsfeedScreen({ navigation }) {
  const { user } = useAuth();
  const [refreshing, setRefreshing] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newPostModalVisible, setNewPostModalVisible] = useState(false);
  const [newPostText, setNewPostText] = useState('');
  const [newPostImage, setNewPostImage] = useState(null);

  const filters = [
    { id: 'all', name: 'All Posts', icon: 'grid-outline' },
    { id: 'alumni', name: 'Alumni', icon: 'people-outline' },
    { id: 'institution', name: 'Institution', icon: 'school-outline' },
    { id: 'events', name: 'Events', icon: 'calendar-outline' },
    { id: 'jobs', name: 'Jobs', icon: 'briefcase-outline' },
    { id: 'achievements', name: 'Achievements', icon: 'trophy-outline' },
  ];

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      setLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockPosts = [
        {
          id: 1,
          type: 'alumni',
          author: {
            name: 'John Smith',
            avatar: 'https://via.placeholder.com/50',
            title: 'Software Engineer at Google',
            batch: '2020',
            department: 'Computer Science',
          },
          content: 'Excited to share that I\'ve been promoted to Senior Software Engineer at Google! Grateful for the amazing team and the opportunities to work on cutting-edge projects. #CareerGrowth #Google',
          image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500',
          timestamp: '2 hours ago',
          likes: 45,
          comments: 12,
          shares: 8,
          isLiked: false,
          tags: ['CareerGrowth', 'Google'],
        },
        {
          id: 2,
          type: 'institution',
          author: {
            name: 'University Alumni Office',
            avatar: 'https://via.placeholder.com/50',
            title: 'Official Account',
            batch: null,
            department: null,
          },
          content: '🎓 Congratulations to our 2024 graduates! We\'re proud of your achievements and excited to welcome you to our alumni family. Join us for the virtual graduation ceremony this Saturday at 2 PM.',
          image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=500',
          timestamp: '4 hours ago',
          likes: 128,
          comments: 34,
          shares: 56,
          isLiked: true,
          tags: ['Graduation', '2024', 'Ceremony'],
        },
        {
          id: 3,
          type: 'events',
          author: {
            name: 'Sarah Johnson',
            avatar: 'https://via.placeholder.com/50',
            title: 'Event Coordinator',
            batch: '2019',
            department: 'Business Administration',
          },
          content: 'Don\'t miss our upcoming Tech Alumni Meetup in San Francisco! We\'ll have speakers from top tech companies, networking opportunities, and great food. RSVP now!',
          image: 'https://images.unsplash.com/photo-1511578314322-379fbe83585f?w=500',
          timestamp: '6 hours ago',
          likes: 67,
          comments: 23,
          shares: 15,
          isLiked: false,
          tags: ['Meetup', 'San Francisco', 'Tech'],
        },
        {
          id: 4,
          type: 'jobs',
          author: {
            name: 'Mike Wilson',
            avatar: 'https://via.placeholder.com/50',
            title: 'Product Manager at Microsoft',
            batch: '2021',
            department: 'Computer Science',
          },
          content: 'We\'re hiring! Looking for talented software engineers to join our team at Microsoft. Great culture, competitive salary, and amazing benefits. DM me for details!',
          image: null,
          timestamp: '1 day ago',
          likes: 89,
          comments: 45,
          shares: 32,
          isLiked: false,
          tags: ['Hiring', 'Microsoft', 'Software Engineer'],
        },
        {
          id: 5,
          type: 'achievements',
          author: {
            name: 'Emily Davis',
            avatar: 'https://via.placeholder.com/50',
            title: 'Research Scientist',
            batch: '2018',
            department: 'Medicine',
          },
          content: 'Thrilled to announce that my research paper on AI in healthcare has been published in Nature Medicine! This work could potentially help millions of patients worldwide.',
          image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=500',
          timestamp: '2 days ago',
          likes: 156,
          comments: 78,
          shares: 89,
          isLiked: true,
          tags: ['Research', 'AI', 'Healthcare', 'Nature Medicine'],
        },
        {
          id: 6,
          type: 'alumni',
          author: {
            name: 'David Brown',
            avatar: 'https://via.placeholder.com/50',
            title: 'Startup Founder',
            batch: '2020',
            department: 'Computer Science',
          },
          content: 'Just closed our Series A funding round! 🚀 Excited to scale our AI-powered platform and help more businesses optimize their operations. Thank you to all our supporters!',
          image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=500',
          timestamp: '3 days ago',
          likes: 203,
          comments: 67,
          shares: 124,
          isLiked: false,
          tags: ['Startup', 'Funding', 'AI', 'Series A'],
        },
      ];

      setPosts(mockPosts);
    } catch (error) {
      Alert.alert('Error', 'Failed to load posts');
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadPosts();
    setRefreshing(false);
  };

  const createPost = async () => {
    if (!newPostText.trim()) {
      Alert.alert('Error', 'Please enter some content for your post');
      return;
    }

    try {
      const newPost = {
        id: Date.now(),
        type: 'alumni',
        author: {
          name: user?.full_name,
          avatar: 'https://via.placeholder.com/50',
          title: user?.current_position || 'Alumni',
          batch: user?.batch_year?.toString(),
          department: user?.department,
        },
        content: newPostText.trim(),
        image: newPostImage,
        timestamp: 'now',
        likes: 0,
        comments: 0,
        shares: 0,
        isLiked: false,
        tags: [],
      };

      setPosts(prev => [newPost, ...prev]);
      setNewPostText('');
      setNewPostImage(null);
      setNewPostModalVisible(false);
      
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

  const sharePost = (postId) => {
    Alert.alert('Share', 'Post shared successfully!');
  };

  const getPostTypeIcon = (type) => {
    const icons = {
      alumni: 'people',
      institution: 'school',
      events: 'calendar',
      jobs: 'briefcase',
      achievements: 'trophy',
    };
    return icons[type] || 'chatbubble';
  };

  const getPostTypeColor = (type) => {
    const colors = {
      alumni: '#3b82f6',
      institution: '#8b5cf6',
      events: '#f59e0b',
      jobs: '#10b981',
      achievements: '#ef4444',
    };
    return colors[type] || '#64748b';
  };

  const filteredPosts = selectedFilter === 'all' 
    ? posts 
    : posts.filter(post => post.type === selectedFilter);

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
                <Text style={styles.title}>Newsfeed</Text>
                <Text style={styles.subtitle}>Stay updated with alumni news</Text>
              </View>
              <TouchableOpacity 
                style={styles.createPostButton}
                onPress={() => setNewPostModalVisible(true)}
              >
                <Ionicons name="add" size={24} color="#ffffff" />
              </TouchableOpacity>
            </View>
          </LinearGradient>
        </Animatable.View>

        {/* Filters */}
        <Animatable.View animation="fadeInUp" duration={1000} delay={200} style={styles.filtersContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filtersScroll}
          >
            {filters.map((filter, index) => (
              <Animatable.View
                key={filter.id}
                animation="fadeInRight"
                duration={1000}
                delay={400 + index * 100}
              >
                <TouchableOpacity
                  style={[
                    styles.filterButton,
                    selectedFilter === filter.id && styles.filterButtonActive
                  ]}
                  onPress={() => setSelectedFilter(filter.id)}
                >
                  <Ionicons
                    name={filter.icon}
                    size={16}
                    color={selectedFilter === filter.id ? '#ffffff' : '#64748b'}
                  />
                  <Text
                    style={[
                      styles.filterText,
                      selectedFilter === filter.id && styles.filterTextActive
                    ]}
                  >
                    {filter.name}
                  </Text>
                </TouchableOpacity>
              </Animatable.View>
            ))}
          </ScrollView>
        </Animatable.View>

        {/* Posts */}
        <Animatable.View animation="fadeInUp" duration={1000} delay={600} style={styles.postsContainer}>
          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#6366f1" />
              <Text style={styles.loadingText}>Loading posts...</Text>
            </View>
          ) : filteredPosts.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Ionicons name="newspaper-outline" size={48} color="#64748b" />
              <Text style={styles.emptyText}>No posts found</Text>
              <Text style={styles.emptySubtext}>Try adjusting your filters</Text>
            </View>
          ) : (
            filteredPosts.map((post, index) => (
              <Animatable.View
                key={post.id}
                animation="fadeInUp"
                duration={1000}
                delay={800 + index * 100}
              >
                <View style={styles.postCard}>
                  <View style={styles.postHeader}>
                    <View style={styles.postAuthor}>
                      <Image
                        source={{ uri: post.author.avatar }}
                        style={styles.postAuthorAvatar}
                      />
                      <View style={styles.postAuthorInfo}>
                        <Text style={styles.postAuthorName}>{post.author.name}</Text>
                        <Text style={styles.postAuthorTitle}>{post.author.title}</Text>
                        {post.author.batch && (
                          <Text style={styles.postAuthorBatch}>
                            Batch {post.author.batch} • {post.author.department}
                          </Text>
                        )}
                      </View>
                    </View>
                    <View style={styles.postMeta}>
                      <View style={[
                        styles.postTypeBadge,
                        { backgroundColor: getPostTypeColor(post.type) + '20' }
                      ]}>
                        <Ionicons
                          name={getPostTypeIcon(post.type)}
                          size={12}
                          color={getPostTypeColor(post.type)}
                        />
                        <Text style={[
                          styles.postTypeText,
                          { color: getPostTypeColor(post.type) }
                        ]}>
                          {post.type.charAt(0).toUpperCase() + post.type.slice(1)}
                        </Text>
                      </View>
                      <Text style={styles.postTimestamp}>{post.timestamp}</Text>
                    </View>
                  </View>

                  <Text style={styles.postContent}>{post.content}</Text>

                  {post.image && (
                    <Image
                      source={{ uri: post.image }}
                      style={styles.postImage}
                    />
                  )}

                  {post.tags.length > 0 && (
                    <View style={styles.postTags}>
                      {post.tags.map((tag, tagIndex) => (
                        <View key={tagIndex} style={styles.postTag}>
                          <Text style={styles.postTagText}>#{tag}</Text>
                        </View>
                      ))}
                    </View>
                  )}

                  <View style={styles.postActions}>
                    <TouchableOpacity
                      style={styles.postAction}
                      onPress={() => likePost(post.id)}
                    >
                      <Ionicons
                        name={post.isLiked ? 'heart' : 'heart-outline'}
                        size={20}
                        color={post.isLiked ? '#ef4444' : '#64748b'}
                      />
                      <Text style={styles.postActionText}>{post.likes}</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.postAction}>
                      <Ionicons name="chatbubble-outline" size={20} color="#64748b" />
                      <Text style={styles.postActionText}>{post.comments}</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.postAction}
                      onPress={() => sharePost(post.id)}
                    >
                      <Ionicons name="share-outline" size={20} color="#64748b" />
                      <Text style={styles.postActionText}>{post.shares}</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </Animatable.View>
            ))
          )}
        </Animatable.View>
      </ScrollView>

      {/* Create Post Modal */}
      <Modal
        visible={newPostModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setNewPostModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <TouchableOpacity onPress={() => setNewPostModalVisible(false)}>
                <Ionicons name="close" size={24} color="#64748b" />
              </TouchableOpacity>
              <Text style={styles.modalTitle}>Create Post</Text>
              <TouchableOpacity onPress={createPost}>
                <Text style={styles.postButton}>Post</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.createPostBody}>
              <View style={styles.createPostAuthor}>
                <Image
                  source={{ uri: 'https://via.placeholder.com/40' }}
                  style={styles.createPostAvatar}
                />
                <View>
                  <Text style={styles.createPostName}>{user?.full_name}</Text>
                  <Text style={styles.createPostTitle}>
                    {user?.current_position || 'Alumni'}
                  </Text>
                </View>
              </View>

              <TextInput
                style={styles.createPostInput}
                placeholder="What's on your mind?"
                value={newPostText}
                onChangeText={setNewPostText}
                multiline
                maxLength={500}
                textAlignVertical="top"
              />

              <View style={styles.createPostActions}>
                <TouchableOpacity style={styles.createPostAction}>
                  <Ionicons name="image-outline" size={20} color="#6366f1" />
                  <Text style={styles.createPostActionText}>Photo</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.createPostAction}>
                  <Ionicons name="location-outline" size={20} color="#6366f1" />
                  <Text style={styles.createPostActionText}>Location</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.createPostAction}>
                  <Ionicons name="happy-outline" size={20} color="#6366f1" />
                  <Text style={styles.createPostActionText}>Feeling</Text>
                </TouchableOpacity>
              </View>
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
  createPostButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  filtersContainer: {
    marginBottom: 20,
  },
  filtersScroll: {
    paddingHorizontal: 20,
  },
  filterButton: {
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
  filterButtonActive: {
    backgroundColor: '#6366f1',
    borderColor: '#6366f1',
  },
  filterText: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '500',
    color: '#64748b',
  },
  filterTextActive: {
    color: '#ffffff',
  },
  postsContainer: {
    paddingHorizontal: 20,
  },
  postCard: {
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
  postHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  postAuthor: {
    flexDirection: 'row',
    flex: 1,
  },
  postAuthorAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  postAuthorInfo: {
    flex: 1,
  },
  postAuthorName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 2,
  },
  postAuthorTitle: {
    fontSize: 14,
    color: '#6366f1',
    fontWeight: '500',
    marginBottom: 2,
  },
  postAuthorBatch: {
    fontSize: 12,
    color: '#64748b',
  },
  postMeta: {
    alignItems: 'flex-end',
  },
  postTypeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 4,
  },
  postTypeText: {
    marginLeft: 4,
    fontSize: 12,
    fontWeight: '500',
  },
  postTimestamp: {
    fontSize: 12,
    color: '#94a3b8',
  },
  postContent: {
    fontSize: 16,
    color: '#1e293b',
    lineHeight: 24,
    marginBottom: 12,
  },
  postImage: {
    width: '100%',
    height: 200,
    borderRadius: 12,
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
    color: '#6366f1',
    fontWeight: '500',
  },
  postActions: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
  },
  postAction: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 24,
  },
  postActionText: {
    marginLeft: 6,
    fontSize: 14,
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
  createPostBody: {
    flex: 1,
    padding: 16,
  },
  createPostAuthor: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  createPostAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  createPostName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  createPostTitle: {
    fontSize: 14,
    color: '#64748b',
  },
  createPostInput: {
    fontSize: 16,
    color: '#1e293b',
    lineHeight: 24,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  createPostActions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
  },
  createPostAction: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 24,
  },
  createPostActionText: {
    marginLeft: 6,
    fontSize: 14,
    color: '#6366f1',
    fontWeight: '500',
  },
});
