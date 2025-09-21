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

export default function JobBoardScreen({ navigation }) {
  const { user } = useAuth();
  const [refreshing, setRefreshing] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState(null);
  const [jobModalVisible, setJobModalVisible] = useState(false);
  const [postJobModalVisible, setPostJobModalVisible] = useState(false);
  const [appliedJobs, setAppliedJobs] = useState([]);

  const filters = [
    { id: 'all', name: 'All Jobs', icon: 'grid-outline' },
    { id: 'full_time', name: 'Full Time', icon: 'briefcase-outline' },
    { id: 'part_time', name: 'Part Time', icon: 'time-outline' },
    { id: 'internship', name: 'Internship', icon: 'school-outline' },
    { id: 'remote', name: 'Remote', icon: 'home-outline' },
    { id: 'recent', name: 'Recent', icon: 'flash-outline' },
  ];

  const jobTypes = [
    'Full Time',
    'Part Time',
    'Contract',
    'Internship',
    'Freelance',
  ];

  const experienceLevels = [
    'Entry Level',
    'Mid Level',
    'Senior Level',
    'Executive',
  ];

  const [newJob, setNewJob] = useState({
    title: '',
    company: '',
    location: '',
    type: 'Full Time',
    experience: 'Mid Level',
    description: '',
    requirements: '',
    salary: '',
    contactEmail: '',
  });

  useEffect(() => {
    loadJobs();
  }, []);

  useEffect(() => {
    filterJobs();
  }, [searchQuery, selectedFilter, jobs]);

  const loadJobs = async () => {
    try {
      setLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockJobs = [
        {
          id: 1,
          title: 'Senior Software Engineer',
          company: 'Google',
          location: 'Mountain View, CA',
          type: 'Full Time',
          experience: 'Senior Level',
          description: 'We are looking for a Senior Software Engineer to join our team and help build scalable systems.',
          requirements: [
            '5+ years of software development experience',
            'Strong knowledge of Python, Java, or Go',
            'Experience with cloud platforms (AWS, GCP)',
            'Bachelor\'s degree in Computer Science or related field'
          ],
          salary: '$150,000 - $200,000',
          postedBy: 'John Smith',
          postedByAvatar: 'https://via.placeholder.com/40',
          postedDate: '2 days ago',
          applicants: 45,
          isApplied: false,
          isRemote: false,
          tags: ['Python', 'AWS', 'Microservices', 'Senior'],
        },
        {
          id: 2,
          title: 'Product Manager',
          company: 'Microsoft',
          location: 'Seattle, WA',
          type: 'Full Time',
          experience: 'Mid Level',
          description: 'Join our product team to drive innovation and deliver exceptional user experiences.',
          requirements: [
            '3+ years of product management experience',
            'Strong analytical and problem-solving skills',
            'Experience with agile development methodologies',
            'MBA or equivalent experience preferred'
          ],
          salary: '$120,000 - $160,000',
          postedBy: 'Sarah Johnson',
          postedByAvatar: 'https://via.placeholder.com/40',
          postedDate: '1 day ago',
          applicants: 32,
          isApplied: true,
          isRemote: true,
          tags: ['Product Management', 'Agile', 'Analytics', 'Mid Level'],
        },
        {
          id: 3,
          title: 'Data Science Intern',
          company: 'Netflix',
          location: 'Los Gatos, CA',
          type: 'Internship',
          experience: 'Entry Level',
          description: 'Summer internship opportunity for data science students to work on recommendation algorithms.',
          requirements: [
            'Currently pursuing degree in Data Science, Statistics, or related field',
            'Experience with Python, R, or SQL',
            'Knowledge of machine learning concepts',
            'Strong communication skills'
          ],
          salary: '$25 - $30/hour',
          postedBy: 'Mike Wilson',
          postedByAvatar: 'https://via.placeholder.com/40',
          postedDate: '3 days ago',
          applicants: 78,
          isApplied: false,
          isRemote: false,
          tags: ['Data Science', 'Python', 'Machine Learning', 'Internship'],
        },
        {
          id: 4,
          title: 'UX Designer',
          company: 'Apple',
          location: 'Cupertino, CA',
          type: 'Full Time',
          experience: 'Mid Level',
          description: 'Design intuitive and beautiful user experiences for our next-generation products.',
          requirements: [
            '3+ years of UX/UI design experience',
            'Proficiency in Figma, Sketch, or Adobe Creative Suite',
            'Strong portfolio demonstrating design thinking',
            'Experience with user research and testing'
          ],
          salary: '$110,000 - $140,000',
          postedBy: 'Emily Davis',
          postedByAvatar: 'https://via.placeholder.com/40',
          postedDate: '4 hours ago',
          applicants: 28,
          isApplied: false,
          isRemote: true,
          tags: ['UX Design', 'Figma', 'User Research', 'Mid Level'],
        },
        {
          id: 5,
          title: 'DevOps Engineer',
          company: 'Amazon',
          location: 'Seattle, WA',
          type: 'Full Time',
          experience: 'Senior Level',
          description: 'Build and maintain cloud infrastructure for our e-commerce platform.',
          requirements: [
            '5+ years of DevOps experience',
            'Expert knowledge of AWS services',
            'Experience with Docker, Kubernetes',
            'Strong scripting skills (Python, Bash)'
          ],
          salary: '$130,000 - $180,000',
          postedBy: 'David Brown',
          postedByAvatar: 'https://via.placeholder.com/40',
          postedDate: '1 week ago',
          applicants: 67,
          isApplied: false,
          isRemote: false,
          tags: ['DevOps', 'AWS', 'Docker', 'Kubernetes', 'Senior'],
        },
      ];

      setJobs(mockJobs);
    } catch (error) {
      Alert.alert('Error', 'Failed to load jobs');
    } finally {
      setLoading(false);
    }
  };

  const filterJobs = () => {
    let filtered = [...jobs];

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(job => 
        job.title.toLowerCase().includes(query) ||
        job.company.toLowerCase().includes(query) ||
        job.location.toLowerCase().includes(query) ||
        job.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    // Apply category filter
    switch (selectedFilter) {
      case 'full_time':
        filtered = filtered.filter(job => job.type === 'Full Time');
        break;
      case 'part_time':
        filtered = filtered.filter(job => job.type === 'Part Time');
        break;
      case 'internship':
        filtered = filtered.filter(job => job.type === 'Internship');
        break;
      case 'remote':
        filtered = filtered.filter(job => job.isRemote);
        break;
      case 'recent':
        filtered = filtered.sort((a, b) => new Date(b.postedDate) - new Date(a.postedDate));
        break;
      default:
        break;
    }

    setFilteredJobs(filtered);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadJobs();
    setRefreshing(false);
  };

  const openJob = (job) => {
    setSelectedJob(job);
    setJobModalVisible(true);
  };

  const applyToJob = async (jobId) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setJobs(prev => prev.map(job => 
        job.id === jobId 
          ? { ...job, isApplied: true, applicants: job.applicants + 1 }
          : job
      ));
      
      setAppliedJobs(prev => [...prev, jobId]);
      Alert.alert('Success', 'Application submitted successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to submit application');
    }
  };

  const postJob = async () => {
    if (!newJob.title || !newJob.company || !newJob.description) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    try {
      const job = {
        id: Date.now(),
        ...newJob,
        postedBy: user?.full_name,
        postedByAvatar: 'https://via.placeholder.com/40',
        postedDate: 'now',
        applicants: 0,
        isApplied: false,
        isRemote: newJob.location.toLowerCase().includes('remote'),
        tags: newJob.description.split(' ').filter(word => word.length > 3).slice(0, 4),
      };

      setJobs(prev => [job, ...prev]);
      setNewJob({
        title: '',
        company: '',
        location: '',
        type: 'Full Time',
        experience: 'Mid Level',
        description: '',
        requirements: '',
        salary: '',
        contactEmail: '',
      });
      setPostJobModalVisible(false);
      
      Alert.alert('Success', 'Job posted successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to post job');
    }
  };

  const getJobTypeColor = (type) => {
    const colors = {
      'Full Time': '#10b981',
      'Part Time': '#f59e0b',
      'Contract': '#8b5cf6',
      'Internship': '#06b6d4',
      'Freelance': '#ef4444',
    };
    return colors[type] || '#64748b';
  };

  const getExperienceColor = (experience) => {
    const colors = {
      'Entry Level': '#10b981',
      'Mid Level': '#f59e0b',
      'Senior Level': '#8b5cf6',
      'Executive': '#ef4444',
    };
    return colors[experience] || '#64748b';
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
                <Text style={styles.title}>Job Board</Text>
                <Text style={styles.subtitle}>Find your next opportunity</Text>
              </View>
              <TouchableOpacity 
                style={styles.postJobButton}
                onPress={() => setPostJobModalVisible(true)}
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
              placeholder="Search jobs by title, company, or skills..."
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

        {/* Jobs List */}
        <Animatable.View animation="fadeInUp" duration={1000} delay={800} style={styles.jobsContainer}>
          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#6366f1" />
              <Text style={styles.loadingText}>Loading jobs...</Text>
            </View>
          ) : filteredJobs.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Ionicons name="briefcase-outline" size={48} color="#64748b" />
              <Text style={styles.emptyText}>No jobs found</Text>
              <Text style={styles.emptySubtext}>Try adjusting your search or filters</Text>
            </View>
          ) : (
            filteredJobs.map((job, index) => (
              <Animatable.View
                key={job.id}
                animation="fadeInUp"
                duration={1000}
                delay={1000 + index * 100}
              >
                <TouchableOpacity 
                  style={styles.jobCard}
                  onPress={() => openJob(job)}
                >
                  <View style={styles.jobHeader}>
                    <View style={styles.jobInfo}>
                      <Text style={styles.jobTitle}>{job.title}</Text>
                      <Text style={styles.jobCompany}>{job.company}</Text>
                      <View style={styles.jobMeta}>
                        <View style={styles.jobMetaItem}>
                          <Ionicons name="location-outline" size={14} color="#64748b" />
                          <Text style={styles.jobMetaText}>
                            {job.isRemote ? 'Remote' : job.location}
                          </Text>
                        </View>
                        <View style={styles.jobMetaItem}>
                          <Ionicons name="time-outline" size={14} color="#64748b" />
                          <Text style={styles.jobMetaText}>{job.postedDate}</Text>
                        </View>
                      </View>
                    </View>
                    <View style={styles.jobActions}>
                      <View style={styles.jobBadges}>
                        <View style={[styles.jobBadge, { backgroundColor: getJobTypeColor(job.type) + '20' }]}>
                          <Text style={[styles.jobBadgeText, { color: getJobTypeColor(job.type) }]}>
                            {job.type}
                          </Text>
                        </View>
                        <View style={[styles.jobBadge, { backgroundColor: getExperienceColor(job.experience) + '20' }]}>
                          <Text style={[styles.jobBadgeText, { color: getExperienceColor(job.experience) }]}>
                            {job.experience}
                          </Text>
                        </View>
                      </View>
                      <Text style={styles.jobSalary}>{job.salary}</Text>
                    </View>
                  </View>
                  
                  <Text style={styles.jobDescription} numberOfLines={2}>
                    {job.description}
                  </Text>
                  
                  <View style={styles.jobTags}>
                    {job.tags.slice(0, 3).map((tag, tagIndex) => (
                      <View key={tagIndex} style={styles.jobTag}>
                        <Text style={styles.jobTagText}>{tag}</Text>
                      </View>
                    ))}
                    {job.tags.length > 3 && (
                      <View style={styles.jobTag}>
                        <Text style={styles.jobTagText}>+{job.tags.length - 3}</Text>
                      </View>
                    )}
                  </View>
                  
                  <View style={styles.jobFooter}>
                    <View style={styles.jobStats}>
                      <Text style={styles.jobApplicants}>{job.applicants} applicants</Text>
                      <Text style={styles.jobPostedBy}>Posted by {job.postedBy}</Text>
                    </View>
                    <TouchableOpacity
                      style={[
                        styles.applyButton,
                        job.isApplied && styles.appliedButton
                      ]}
                      onPress={() => applyToJob(job.id)}
                      disabled={job.isApplied}
                    >
                      <LinearGradient
                        colors={job.isApplied ? ['#10b981', '#059669'] : ['#6366f1', '#4f46e5']}
                        style={styles.applyButtonGradient}
                      >
                        <Ionicons
                          name={job.isApplied ? 'checkmark' : 'send'}
                          size={16}
                          color="#ffffff"
                        />
                        <Text style={styles.applyButtonText}>
                          {job.isApplied ? 'Applied' : 'Apply Now'}
                        </Text>
                      </LinearGradient>
                    </TouchableOpacity>
                  </View>
                </TouchableOpacity>
              </Animatable.View>
            ))
          )}
        </Animatable.View>
      </ScrollView>

      {/* Job Details Modal */}
      <Modal
        visible={jobModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setJobModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {selectedJob && (
              <>
                <View style={styles.modalHeader}>
                  <TouchableOpacity onPress={() => setJobModalVisible(false)}>
                    <Ionicons name="arrow-back" size={24} color="#1e293b" />
                  </TouchableOpacity>
                  <Text style={styles.modalTitle}>Job Details</Text>
                  <TouchableOpacity onPress={() => applyToJob(selectedJob.id)}>
                    <Ionicons name="share" size={24} color="#6366f1" />
                  </TouchableOpacity>
                </View>

                <ScrollView style={styles.jobDetailsBody}>
                  <View style={styles.jobDetailsHeader}>
                    <Text style={styles.jobDetailsTitle}>{selectedJob.title}</Text>
                    <Text style={styles.jobDetailsCompany}>{selectedJob.company}</Text>
                    <View style={styles.jobDetailsMeta}>
                      <View style={styles.jobDetailsMetaItem}>
                        <Ionicons name="location-outline" size={16} color="#64748b" />
                        <Text style={styles.jobDetailsMetaText}>
                          {selectedJob.isRemote ? 'Remote' : selectedJob.location}
                        </Text>
                      </View>
                      <View style={styles.jobDetailsMetaItem}>
                        <Ionicons name="time-outline" size={16} color="#64748b" />
                        <Text style={styles.jobDetailsMetaText}>{selectedJob.postedDate}</Text>
                      </View>
                      <View style={styles.jobDetailsMetaItem}>
                        <Ionicons name="people-outline" size={16} color="#64748b" />
                        <Text style={styles.jobDetailsMetaText}>{selectedJob.applicants} applicants</Text>
                      </View>
                    </View>
                    <Text style={styles.jobDetailsSalary}>{selectedJob.salary}</Text>
                  </View>

                  <View style={styles.jobDetailsSection}>
                    <Text style={styles.sectionTitle}>Job Description</Text>
                    <Text style={styles.sectionContent}>{selectedJob.description}</Text>
                  </View>

                  <View style={styles.jobDetailsSection}>
                    <Text style={styles.sectionTitle}>Requirements</Text>
                    {selectedJob.requirements.map((requirement, index) => (
                      <View key={index} style={styles.requirementItem}>
                        <Ionicons name="checkmark-circle" size={16} color="#10b981" />
                        <Text style={styles.requirementText}>{requirement}</Text>
                      </View>
                    ))}
                  </View>

                  <View style={styles.jobDetailsSection}>
                    <Text style={styles.sectionTitle}>Skills</Text>
                    <View style={styles.skillsContainer}>
                      {selectedJob.tags.map((tag, index) => (
                        <View key={index} style={styles.skillTag}>
                          <Text style={styles.skillTagText}>{tag}</Text>
                        </View>
                      ))}
                    </View>
                  </View>
                </ScrollView>

                <View style={styles.modalFooter}>
                  <TouchableOpacity
                    style={[
                      styles.applyButtonLarge,
                      selectedJob.isApplied && styles.appliedButtonLarge
                    ]}
                    onPress={() => applyToJob(selectedJob.id)}
                    disabled={selectedJob.isApplied}
                  >
                    <LinearGradient
                      colors={selectedJob.isApplied ? ['#10b981', '#059669'] : ['#6366f1', '#4f46e5']}
                      style={styles.applyButtonGradient}
                    >
                      <Ionicons
                        name={selectedJob.isApplied ? 'checkmark' : 'send'}
                        size={20}
                        color="#ffffff"
                      />
                      <Text style={styles.applyButtonText}>
                        {selectedJob.isApplied ? 'Applied' : 'Apply Now'}
                      </Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>

      {/* Post Job Modal */}
      <Modal
        visible={postJobModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setPostJobModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <TouchableOpacity onPress={() => setPostJobModalVisible(false)}>
                <Ionicons name="close" size={24} color="#64748b" />
              </TouchableOpacity>
              <Text style={styles.modalTitle}>Post a Job</Text>
              <TouchableOpacity onPress={postJob}>
                <Text style={styles.postButton}>Post</Text>
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.createJobBody}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Job Title *</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="e.g., Senior Software Engineer"
                  value={newJob.title}
                  onChangeText={(text) => setNewJob(prev => ({ ...prev, title: text }))}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Company *</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="e.g., Google"
                  value={newJob.company}
                  onChangeText={(text) => setNewJob(prev => ({ ...prev, company: text }))}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Location</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="e.g., San Francisco, CA or Remote"
                  value={newJob.location}
                  onChangeText={(text) => setNewJob(prev => ({ ...prev, location: text }))}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Job Type</Text>
                <View style={styles.pickerContainer}>
                  {jobTypes.map((type) => (
                    <TouchableOpacity
                      key={type}
                      style={[
                        styles.pickerOption,
                        newJob.type === type && styles.pickerOptionSelected
                      ]}
                      onPress={() => setNewJob(prev => ({ ...prev, type }))}
                    >
                      <Text style={[
                        styles.pickerOptionText,
                        newJob.type === type && styles.pickerOptionTextSelected
                      ]}>
                        {type}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Experience Level</Text>
                <View style={styles.pickerContainer}>
                  {experienceLevels.map((level) => (
                    <TouchableOpacity
                      key={level}
                      style={[
                        styles.pickerOption,
                        newJob.experience === level && styles.pickerOptionSelected
                      ]}
                      onPress={() => setNewJob(prev => ({ ...prev, experience: level }))}
                    >
                      <Text style={[
                        styles.pickerOptionText,
                        newJob.experience === level && styles.pickerOptionTextSelected
                      ]}>
                        {level}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Salary Range</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="e.g., $80,000 - $120,000"
                  value={newJob.salary}
                  onChangeText={(text) => setNewJob(prev => ({ ...prev, salary: text }))}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Job Description *</Text>
                <TextInput
                  style={styles.textAreaInput}
                  placeholder="Describe the role and responsibilities..."
                  value={newJob.description}
                  onChangeText={(text) => setNewJob(prev => ({ ...prev, description: text }))}
                  multiline
                  numberOfLines={4}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Requirements</Text>
                <TextInput
                  style={styles.textAreaInput}
                  placeholder="List the key requirements and qualifications..."
                  value={newJob.requirements}
                  onChangeText={(text) => setNewJob(prev => ({ ...prev, requirements: text }))}
                  multiline
                  numberOfLines={3}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Contact Email</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="applications@company.com"
                  value={newJob.contactEmail}
                  onChangeText={(text) => setNewJob(prev => ({ ...prev, contactEmail: text }))}
                  keyboardType="email-address"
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
  postJobButton: {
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
  jobsContainer: {
    paddingHorizontal: 20,
  },
  jobCard: {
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
  jobHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  jobInfo: {
    flex: 1,
  },
  jobTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 4,
  },
  jobCompany: {
    fontSize: 16,
    color: '#6366f1',
    fontWeight: '500',
    marginBottom: 8,
  },
  jobMeta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  jobMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
    marginBottom: 4,
  },
  jobMetaText: {
    marginLeft: 4,
    fontSize: 12,
    color: '#64748b',
  },
  jobActions: {
    alignItems: 'flex-end',
  },
  jobBadges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
  },
  jobBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 4,
    marginBottom: 4,
  },
  jobBadgeText: {
    fontSize: 12,
    fontWeight: '500',
  },
  jobSalary: {
    fontSize: 14,
    fontWeight: '600',
    color: '#10b981',
  },
  jobDescription: {
    fontSize: 14,
    color: '#64748b',
    lineHeight: 20,
    marginBottom: 12,
  },
  jobTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
  },
  jobTag: {
    backgroundColor: '#f1f5f9',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 6,
    marginBottom: 6,
  },
  jobTagText: {
    fontSize: 12,
    color: '#475569',
  },
  jobFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  jobStats: {
    flex: 1,
  },
  jobApplicants: {
    fontSize: 12,
    color: '#64748b',
    marginBottom: 2,
  },
  jobPostedBy: {
    fontSize: 12,
    color: '#94a3b8',
  },
  applyButton: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  appliedButton: {
    // Additional styles for applied state
  },
  applyButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  applyButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 4,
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
  jobDetailsBody: {
    flex: 1,
    padding: 16,
  },
  jobDetailsHeader: {
    marginBottom: 24,
  },
  jobDetailsTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 8,
  },
  jobDetailsCompany: {
    fontSize: 18,
    color: '#6366f1',
    fontWeight: '500',
    marginBottom: 12,
  },
  jobDetailsMeta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
  },
  jobDetailsMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
    marginBottom: 8,
  },
  jobDetailsMetaText: {
    marginLeft: 6,
    fontSize: 14,
    color: '#64748b',
  },
  jobDetailsSalary: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#10b981',
  },
  jobDetailsSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 12,
  },
  sectionContent: {
    fontSize: 16,
    color: '#64748b',
    lineHeight: 24,
  },
  requirementItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  requirementText: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    color: '#64748b',
    lineHeight: 20,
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
  skillTagText: {
    fontSize: 12,
    color: '#475569',
  },
  modalFooter: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
  },
  applyButtonLarge: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  appliedButtonLarge: {
    // Additional styles for applied state
  },
  createJobBody: {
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
  textInput: {
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    color: '#1e293b',
    backgroundColor: '#f8fafc',
  },
  textAreaInput: {
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    color: '#1e293b',
    backgroundColor: '#f8fafc',
    textAlignVertical: 'top',
  },
  pickerContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  pickerOption: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginRight: 8,
    marginBottom: 8,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    backgroundColor: '#f8fafc',
  },
  pickerOptionSelected: {
    backgroundColor: '#6366f1',
    borderColor: '#6366f1',
  },
  pickerOptionText: {
    fontSize: 14,
    color: '#64748b',
  },
  pickerOptionTextSelected: {
    color: '#ffffff',
  },
});
