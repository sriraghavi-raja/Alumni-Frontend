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
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
import { useAuth } from '../context/AuthContext';

const { width } = Dimensions.get('window');

export default function AlumniDirectoryScreen({ navigation }) {
  const { user } = useAuth();
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [alumni, setAlumni] = useState([]);
  const [filteredAlumni, setFilteredAlumni] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAlumni, setSelectedAlumni] = useState(null);
  const [profileModalVisible, setProfileModalVisible] = useState(false);
  const [connectionRequests, setConnectionRequests] = useState([]);

  const filters = [
    { id: 'all', name: 'All Alumni', icon: 'people-outline' },
    { id: 'recent', name: 'Recent', icon: 'time-outline' },
    { id: 'nearby', name: 'Nearby', icon: 'location-outline' },
    { id: 'same_batch', name: 'Same Batch', icon: 'school-outline' },
    { id: 'same_department', name: 'Same Department', icon: 'library-outline' },
    { id: 'connections', name: 'My Connections', icon: 'link-outline' },
  ];

  const departments = [
    'Computer Science',
    'Electrical Engineering',
    'Mechanical Engineering',
    'Business Administration',
    'Medicine',
    'Law',
    'Arts & Sciences',
  ];

  const batchYears = Array.from({ length: 20 }, (_, i) => 2024 - i);

  useEffect(() => {
    loadAlumni();
  }, []);

  useEffect(() => {
    filterAlumni();
  }, [searchQuery, selectedFilter, alumni]);

  const loadAlumni = async () => {
    try {
      setLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockAlumni = [
        {
          id: 1,
          name: 'John Smith',
          email: 'john.smith@email.com',
          department: 'Computer Science',
          batchYear: 2020,
          currentPosition: 'Software Engineer',
          company: 'Google',
          location: 'San Francisco, CA',
          profilePicture: 'https://via.placeholder.com/100',
          skills: ['React', 'Node.js', 'Python', 'Machine Learning'],
          interests: ['Technology', 'Photography', 'Travel'],
          bio: 'Passionate about building innovative solutions and mentoring new developers.',
          connectionStatus: 'connected',
          mutualConnections: 5,
          lastActive: '2 hours ago',
        },
        {
          id: 2,
          name: 'Sarah Johnson',
          email: 'sarah.johnson@email.com',
          department: 'Business Administration',
          batchYear: 2019,
          currentPosition: 'Product Manager',
          company: 'Microsoft',
          location: 'Seattle, WA',
          profilePicture: 'https://via.placeholder.com/100',
          skills: ['Product Management', 'Data Analysis', 'Leadership'],
          interests: ['Innovation', 'Sustainability', 'Fitness'],
          bio: 'Leading product initiatives that make a positive impact on society.',
          connectionStatus: 'pending',
          mutualConnections: 3,
          lastActive: '1 day ago',
        },
        {
          id: 3,
          name: 'Mike Wilson',
          email: 'mike.wilson@email.com',
          department: 'Electrical Engineering',
          batchYear: 2021,
          currentPosition: 'Hardware Engineer',
          company: 'Tesla',
          location: 'Austin, TX',
          profilePicture: 'https://via.placeholder.com/100',
          skills: ['Embedded Systems', 'PCB Design', 'C++'],
          interests: ['Electric Vehicles', 'Renewable Energy', 'Robotics'],
          bio: 'Working on the future of transportation and sustainable energy.',
          connectionStatus: 'not_connected',
          mutualConnections: 1,
          lastActive: '3 days ago',
        },
        {
          id: 4,
          name: 'Emily Davis',
          email: 'emily.davis@email.com',
          department: 'Medicine',
          batchYear: 2018,
          currentPosition: 'Resident Physician',
          company: 'Mayo Clinic',
          location: 'Rochester, MN',
          profilePicture: 'https://via.placeholder.com/100',
          skills: ['Internal Medicine', 'Research', 'Patient Care'],
          interests: ['Healthcare Innovation', 'Medical Research', 'Teaching'],
          bio: 'Dedicated to improving patient outcomes through innovative medical practices.',
          connectionStatus: 'connected',
          mutualConnections: 8,
          lastActive: '5 hours ago',
        },
        {
          id: 5,
          name: 'David Brown',
          email: 'david.brown@email.com',
          department: 'Computer Science',
          batchYear: 2020,
          currentPosition: 'Data Scientist',
          company: 'Netflix',
          location: 'Los Gatos, CA',
          profilePicture: 'https://via.placeholder.com/100',
          skills: ['Machine Learning', 'Python', 'Statistics', 'Big Data'],
          interests: ['AI/ML', 'Data Visualization', 'Gaming'],
          bio: 'Using data science to enhance user experience and content recommendations.',
          connectionStatus: 'not_connected',
          mutualConnections: 2,
          lastActive: '1 week ago',
        },
      ];

      setAlumni(mockAlumni);
    } catch (error) {
      Alert.alert('Error', 'Failed to load alumni directory');
    } finally {
      setLoading(false);
    }
  };

  const filterAlumni = () => {
    let filtered = [...alumni];

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(alumnus => 
        alumnus.name.toLowerCase().includes(query) ||
        alumnus.department.toLowerCase().includes(query) ||
        alumnus.company.toLowerCase().includes(query) ||
        alumnus.currentPosition.toLowerCase().includes(query) ||
        alumnus.skills.some(skill => skill.toLowerCase().includes(query))
      );
    }

    // Apply category filter
    switch (selectedFilter) {
      case 'recent':
        filtered = filtered.sort((a, b) => new Date(b.lastActive) - new Date(a.lastActive));
        break;
      case 'same_batch':
        filtered = filtered.filter(alumnus => alumnus.batchYear === user?.batch_year);
        break;
      case 'same_department':
        filtered = filtered.filter(alumnus => alumnus.department === user?.department);
        break;
      case 'connections':
        filtered = filtered.filter(alumnus => alumnus.connectionStatus === 'connected');
        break;
      default:
        break;
    }

    setFilteredAlumni(filtered);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadAlumni();
    setRefreshing(false);
  };

  const handleConnectionRequest = async (alumnusId, action) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setAlumni(prev => prev.map(alumnus => 
        alumnus.id === alumnusId 
          ? { 
              ...alumnus, 
              connectionStatus: action === 'connect' ? 'pending' : 'not_connected' 
            }
          : alumnus
      ));

      Alert.alert(
        'Success', 
        action === 'connect' 
          ? 'Connection request sent!' 
          : 'Connection request cancelled'
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to process connection request');
    }
  };

  const openProfile = (alumnus) => {
    setSelectedAlumni(alumnus);
    setProfileModalVisible(true);
  };

  const getConnectionButtonText = (status) => {
    switch (status) {
      case 'connected': return 'Connected';
      case 'pending': return 'Pending';
      case 'not_connected': return 'Connect';
      default: return 'Connect';
    }
  };

  const getConnectionButtonColor = (status) => {
    switch (status) {
      case 'connected': return ['#10b981', '#059669'];
      case 'pending': return ['#f59e0b', '#d97706'];
      case 'not_connected': return ['#6366f1', '#4f46e5'];
      default: return ['#6366f1', '#4f46e5'];
    }
  };

  const getConnectionButtonIcon = (status) => {
    switch (status) {
      case 'connected': return 'checkmark';
      case 'pending': return 'time';
      case 'not_connected': return 'person-add';
      default: return 'person-add';
    }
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
                <Text style={styles.title}>Alumni Directory</Text>
                <Text style={styles.subtitle}>Connect with your peers</Text>
              </View>
              <TouchableOpacity style={styles.filterButton}>
                <Ionicons name="filter" size={24} color="#ffffff" />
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
              placeholder="Search alumni by name, company, or skills..."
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

        {/* Filters */}
        <Animatable.View animation="fadeInUp" duration={1000} delay={400} style={styles.filtersContainer}>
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
                delay={600 + index * 100}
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

        {/* Alumni List */}
        <Animatable.View animation="fadeInUp" duration={1000} delay={800} style={styles.alumniContainer}>
          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#6366f1" />
              <Text style={styles.loadingText}>Loading alumni...</Text>
            </View>
          ) : filteredAlumni.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Ionicons name="people-outline" size={48} color="#64748b" />
              <Text style={styles.emptyText}>No alumni found</Text>
              <Text style={styles.emptySubtext}>Try adjusting your search or filters</Text>
            </View>
          ) : (
            filteredAlumni.map((alumnus, index) => (
              <Animatable.View
                key={alumnus.id}
                animation="fadeInUp"
                duration={1000}
                delay={1000 + index * 100}
              >
                <TouchableOpacity 
                  style={styles.alumnusCard}
                  onPress={() => openProfile(alumnus)}
                >
                  <View style={styles.alumnusHeader}>
                    <Image
                      source={{ uri: alumnus.profilePicture }}
                      style={styles.alumnusAvatar}
                    />
                    <View style={styles.alumnusInfo}>
                      <Text style={styles.alumnusName}>{alumnus.name}</Text>
                      <Text style={styles.alumnusPosition}>{alumnus.currentPosition}</Text>
                      <Text style={styles.alumnusCompany}>{alumnus.company}</Text>
                      <Text style={styles.alumnusLocation}>{alumnus.location}</Text>
                    </View>
                    <View style={styles.alumnusActions}>
                      <TouchableOpacity
                        style={styles.connectionButton}
                        onPress={() => handleConnectionRequest(alumnus.id, 'connect')}
                        disabled={alumnus.connectionStatus === 'connected' || alumnus.connectionStatus === 'pending'}
                      >
                        <LinearGradient
                          colors={getConnectionButtonColor(alumnus.connectionStatus)}
                          style={styles.connectionButtonGradient}
                        >
                          <Ionicons
                            name={getConnectionButtonIcon(alumnus.connectionStatus)}
                            size={16}
                            color="#ffffff"
                          />
                          <Text style={styles.connectionButtonText}>
                            {getConnectionButtonText(alumnus.connectionStatus)}
                          </Text>
                        </LinearGradient>
                      </TouchableOpacity>
                    </View>
                  </View>
                  
                  <View style={styles.alumnusDetails}>
                    <View style={styles.alumnusMeta}>
                      <Text style={styles.alumnusMetaText}>
                        {alumnus.department} • Batch {alumnus.batchYear}
                      </Text>
                      <Text style={styles.alumnusMetaText}>
                        {alumnus.mutualConnections} mutual connections
                      </Text>
                    </View>
                    
                    <View style={styles.skillsContainer}>
                      {alumnus.skills.slice(0, 3).map((skill, skillIndex) => (
                        <View key={skillIndex} style={styles.skillTag}>
                          <Text style={styles.skillText}>{skill}</Text>
                        </View>
                      ))}
                      {alumnus.skills.length > 3 && (
                        <View style={styles.skillTag}>
                          <Text style={styles.skillText}>+{alumnus.skills.length - 3}</Text>
                        </View>
                      )}
                    </View>
                  </View>
                </TouchableOpacity>
              </Animatable.View>
            ))
          )}
        </Animatable.View>
      </ScrollView>

      {/* Profile Modal */}
      <Modal
        visible={profileModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setProfileModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {selectedAlumni && (
              <>
                <View style={styles.modalHeader}>
                  <TouchableOpacity onPress={() => setProfileModalVisible(false)}>
                    <Ionicons name="close" size={24} color="#64748b" />
                  </TouchableOpacity>
                  <Text style={styles.modalTitle}>Profile</Text>
                  <View style={{ width: 24 }} />
                </View>

                <ScrollView style={styles.modalBody}>
                  <View style={styles.profileHeader}>
                    <Image
                      source={{ uri: selectedAlumni.profilePicture }}
                      style={styles.profileAvatar}
                    />
                    <Text style={styles.profileName}>{selectedAlumni.name}</Text>
                    <Text style={styles.profilePosition}>{selectedAlumni.currentPosition}</Text>
                    <Text style={styles.profileCompany}>{selectedAlumni.company}</Text>
                  </View>

                  <View style={styles.profileSection}>
                    <Text style={styles.sectionTitle}>About</Text>
                    <Text style={styles.sectionContent}>{selectedAlumni.bio}</Text>
                  </View>

                  <View style={styles.profileSection}>
                    <Text style={styles.sectionTitle}>Education</Text>
                    <Text style={styles.sectionContent}>
                      {selectedAlumni.department} • Batch {selectedAlumni.batchYear}
                    </Text>
                  </View>

                  <View style={styles.profileSection}>
                    <Text style={styles.sectionTitle}>Skills</Text>
                    <View style={styles.skillsGrid}>
                      {selectedAlumni.skills.map((skill, index) => (
                        <View key={index} style={styles.skillTag}>
                          <Text style={styles.skillText}>{skill}</Text>
                        </View>
                      ))}
                    </View>
                  </View>

                  <View style={styles.profileSection}>
                    <Text style={styles.sectionTitle}>Interests</Text>
                    <View style={styles.skillsGrid}>
                      {selectedAlumni.interests.map((interest, index) => (
                        <View key={index} style={styles.interestTag}>
                          <Text style={styles.interestText}>{interest}</Text>
                        </View>
                      ))}
                    </View>
                  </View>
                </ScrollView>

                <View style={styles.modalFooter}>
                  <TouchableOpacity
                    style={styles.messageButton}
                    onPress={() => {
                      setProfileModalVisible(false);
                      // Navigate to messaging
                    }}
                  >
                    <LinearGradient
                      colors={['#6366f1', '#4f46e5']}
                      style={styles.messageButtonGradient}
                    >
                      <Ionicons name="chatbubble" size={20} color="#ffffff" />
                      <Text style={styles.messageButtonText}>Send Message</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              </>
            )}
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
  filterButton: {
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
  alumniContainer: {
    paddingHorizontal: 20,
  },
  alumnusCard: {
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
  alumnusHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  alumnusAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 15,
  },
  alumnusInfo: {
    flex: 1,
  },
  alumnusName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 4,
  },
  alumnusPosition: {
    fontSize: 14,
    color: '#6366f1',
    fontWeight: '500',
    marginBottom: 2,
  },
  alumnusCompany: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 2,
  },
  alumnusLocation: {
    fontSize: 12,
    color: '#94a3b8',
  },
  alumnusActions: {
    alignItems: 'flex-end',
  },
  connectionButton: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  connectionButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  connectionButtonText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  alumnusDetails: {
    marginTop: 10,
  },
  alumnusMeta: {
    marginBottom: 10,
  },
  alumnusMetaText: {
    fontSize: 12,
    color: '#64748b',
    marginBottom: 2,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  skillTag: {
    backgroundColor: '#f1f5f9',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 6,
    marginBottom: 6,
  },
  skillText: {
    fontSize: 12,
    color: '#475569',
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
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  modalBody: {
    padding: 20,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: 30,
  },
  profileAvatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 15,
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 4,
  },
  profilePosition: {
    fontSize: 16,
    color: '#6366f1',
    fontWeight: '500',
    marginBottom: 2,
  },
  profileCompany: {
    fontSize: 14,
    color: '#64748b',
  },
  profileSection: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 10,
  },
  sectionContent: {
    fontSize: 16,
    color: '#64748b',
    lineHeight: 24,
  },
  skillsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  interestTag: {
    backgroundColor: '#e0e7ff',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 6,
    marginBottom: 6,
  },
  interestText: {
    fontSize: 12,
    color: '#3730a3',
  },
  modalFooter: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
  },
  messageButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  messageButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  messageButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});
