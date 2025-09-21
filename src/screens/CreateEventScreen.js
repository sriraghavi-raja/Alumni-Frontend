import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { storage } from '../utils/storage';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

export default function CreateEventScreen({ navigation }) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    event_type: 'college_event',
    location_type: 'offline',
    address: '',
    online_link: '',
    start_time: '',
    end_time: '',
    tags: '',
    visibility: 'public',
  });

  useEffect(() => {
    // Set default times
    const now = new Date();
    const startTime = now.toISOString().slice(0, 16);
    const endTime = new Date(now.getTime() + 2 * 60 * 60 * 1000).toISOString().slice(0, 16);
    
    setFormData(prev => ({
      ...prev,
      start_time: startTime,
      end_time: endTime,
    }));
  }, []);

  const eventTypes = [
    { value: 'job_posting', label: 'Job Posting' },
    { value: 'internship', label: 'Internship' },
    { value: 'webinar', label: 'Webinar' },
    { value: 'workshop', label: 'Workshop' },
    { value: 'career_fair', label: 'Career Fair' },
    { value: 'college_event', label: 'College Event' },
    { value: 'other', label: 'Other' },
  ];

  const locationTypes = [
    { value: 'offline', label: 'Offline' },
    { value: 'online', label: 'Online' },
    { value: 'hybrid', label: 'Hybrid' },
  ];

  const visibilityOptions = [
    { value: 'public', label: 'Public' },
    { value: 'students_only', label: 'Students Only' },
    { value: 'alumni_only', label: 'Alumni Only' },
    { value: 'faculty_only', label: 'Faculty Only' },
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const fillSampleData = () => {
    const now = new Date();
    const startTime = now.toISOString().slice(0, 16);
    const endTime = new Date(now.getTime() + 2 * 60 * 60 * 1000).toISOString().slice(0, 16);
    
    setFormData({
      title: 'Alumni Networking Meetup',
      description: 'Join us for an evening of networking, sharing experiences, and building connections with fellow alumni.',
      event_type: 'college_event',
      location_type: 'offline',
      address: '123 University Street, Alumni Hall',
      online_link: '',
      start_time: startTime,
      end_time: endTime,
      tags: 'networking, alumni, meetup',
      visibility: 'public',
    });
  };

  const handleSubmit = async () => {
    if (!user) {
      Alert.alert('Login Required', 'Please login to create events');
      return;
    }

    // Validation
    const errors = [];
    if (!formData.title.trim()) errors.push('Event title is required');
    if (!formData.description.trim()) errors.push('Event description is required');
    if (!formData.start_time) errors.push('Start time is required');
    if (!formData.end_time) errors.push('End time is required');
    if (formData.location_type === 'offline' && !formData.address.trim()) {
      errors.push('Address is required for offline events');
    }
    if (formData.location_type === 'online' && !formData.online_link.trim()) {
      errors.push('Online link is required for online events');
    }

    if (errors.length > 0) {
      Alert.alert('Validation Error', errors.join('\n'));
      return;
    }

    try {
      setLoading(true);
      
      const token = await storage.getItem('access_token');
      if (!token) {
        Alert.alert('Authentication Error', 'Please login again');
        return;
      }

      const eventData = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        event_type: formData.event_type,
        location: {
          type: formData.location_type,
          address: formData.location_type === 'offline' || formData.location_type === 'hybrid' 
            ? formData.address.trim() : null,
          online_link: formData.location_type === 'online' || formData.location_type === 'hybrid' 
            ? formData.online_link.trim() : null,
        },
        schedule: {
          start_time: new Date(formData.start_time).toISOString(),
          end_time: new Date(formData.end_time).toISOString(),
          timezone: 'UTC',
        },
        tags: formData.tags ? formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag) : [],
        visibility: formData.visibility,
      };

      const response = await axios.post(`${API_BASE_URL}/events/create`, eventData, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      
      Alert.alert('Success', 'Event created successfully!', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
      
    } catch (error) {
      console.error('Event creation error:', error);
      
      let errorMessage = 'Failed to create event';
      if (error.response?.status === 401) {
        errorMessage = 'Authentication failed. Please login again.';
      } else if (error.response?.status === 403) {
        errorMessage = 'You don\'t have permission to create events.';
      } else if (error.response?.data?.detail) {
        errorMessage = error.response.data.detail;
      }
      
      Alert.alert('Error', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        {/* Header */}
        <View style={styles.header}>
          <LinearGradient
            colors={['#6366f1', '#8b5cf6']}
            style={styles.headerGradient}
          >
            <View style={styles.headerContent}>
              <TouchableOpacity 
                style={styles.backButton}
                onPress={() => navigation.goBack()}
              >
                <Ionicons name="arrow-back" size={24} color="#ffffff" />
              </TouchableOpacity>
              <View style={styles.headerInfo}>
                <Text style={styles.headerTitle}>Create Event</Text>
                <Text style={styles.headerSubtitle}>Share with the community</Text>
              </View>
              <TouchableOpacity onPress={fillSampleData} style={styles.sampleButton}>
                <Text style={styles.sampleButtonText}>Sample</Text>
              </TouchableOpacity>
            </View>
          </LinearGradient>
        </View>

        {/* Form */}
        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={true}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.formCard}>
            
            {/* Basic Information */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Basic Information</Text>
              
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Event Title *</Text>
                <TextInput
                  style={styles.textInput}
                  value={formData.title}
                  onChangeText={(value) => handleInputChange('title', value)}
                  placeholder="Enter event title"
                  placeholderTextColor="#94a3b8"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Description *</Text>
                <TextInput
                  style={[styles.textInput, styles.textArea]}
                  value={formData.description}
                  onChangeText={(value) => handleInputChange('description', value)}
                  placeholder="Describe your event"
                  placeholderTextColor="#94a3b8"
                  multiline
                  numberOfLines={4}
                  textAlignVertical="top"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Event Type *</Text>
                <View style={styles.optionsGrid}>
                  {eventTypes.map((type) => (
                    <TouchableOpacity
                      key={type.value}
                      style={[
                        styles.optionButton,
                        formData.event_type === type.value && styles.optionButtonActive
                      ]}
                      onPress={() => handleInputChange('event_type', type.value)}
                    >
                      <Text style={[
                        styles.optionText,
                        formData.event_type === type.value && styles.optionTextActive
                      ]}>
                        {type.label}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </View>

            {/* Location */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Location</Text>
              
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Location Type *</Text>
                <View style={styles.locationOptions}>
                  {locationTypes.map((type) => (
                    <TouchableOpacity
                      key={type.value}
                      style={[
                        styles.locationButton,
                        formData.location_type === type.value && styles.locationButtonActive
                      ]}
                      onPress={() => handleInputChange('location_type', type.value)}
                    >
                      <Text style={[
                        styles.locationText,
                        formData.location_type === type.value && styles.locationTextActive
                      ]}>
                        {type.label}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {(formData.location_type === 'offline' || formData.location_type === 'hybrid') && (
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Address *</Text>
                  <TextInput
                    style={styles.textInput}
                    value={formData.address}
                    onChangeText={(value) => handleInputChange('address', value)}
                    placeholder="Enter event address"
                    placeholderTextColor="#94a3b8"
                  />
                </View>
              )}

              {(formData.location_type === 'online' || formData.location_type === 'hybrid') && (
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Online Link *</Text>
                  <TextInput
                    style={styles.textInput}
                    value={formData.online_link}
                    onChangeText={(value) => handleInputChange('online_link', value)}
                    placeholder="Enter online meeting link"
                    placeholderTextColor="#94a3b8"
                  />
                </View>
              )}
            </View>

            {/* Schedule */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Schedule</Text>
              
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Start Time *</Text>
                <TextInput
                  style={styles.textInput}
                  value={formData.start_time}
                  onChangeText={(value) => handleInputChange('start_time', value)}
                  placeholder="YYYY-MM-DDTHH:MM"
                  placeholderTextColor="#94a3b8"
                />
                <Text style={styles.helpText}>Format: YYYY-MM-DDTHH:MM (24-hour format)</Text>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>End Time *</Text>
                <TextInput
                  style={styles.textInput}
                  value={formData.end_time}
                  onChangeText={(value) => handleInputChange('end_time', value)}
                  placeholder="YYYY-MM-DDTHH:MM"
                  placeholderTextColor="#94a3b8"
                />
                <Text style={styles.helpText}>Format: YYYY-MM-DDTHH:MM (24-hour format)</Text>
              </View>
            </View>

            {/* Additional Options */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Additional Options</Text>
              
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Tags</Text>
                <TextInput
                  style={styles.textInput}
                  value={formData.tags}
                  onChangeText={(value) => handleInputChange('tags', value)}
                  placeholder="Enter tags separated by commas"
                  placeholderTextColor="#94a3b8"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Visibility</Text>
                <View style={styles.visibilityOptions}>
                  {visibilityOptions.map((option) => (
                    <TouchableOpacity
                      key={option.value}
                      style={[
                        styles.visibilityButton,
                        formData.visibility === option.value && styles.visibilityButtonActive
                      ]}
                      onPress={() => handleInputChange('visibility', option.value)}
                    >
                      <Text style={[
                        styles.visibilityText,
                        formData.visibility === option.value && styles.visibilityTextActive
                      ]}>
                        {option.label}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </View>

          </View>
        </ScrollView>

        {/* Floating Save Button */}
        <View style={styles.floatingButtonContainer}>
          <TouchableOpacity
            style={styles.floatingButton}
            onPress={handleSubmit}
            disabled={loading}
          >
            <LinearGradient
              colors={['#6366f1', '#4f46e5']}
              style={styles.floatingButtonGradient}
            >
              {loading ? (
                <ActivityIndicator size="small" color="#ffffff" />
              ) : (
                <>
                  <Ionicons name="checkmark-circle" size={24} color="#ffffff" />
                  <Text style={styles.floatingButtonText}>Create Event</Text>
                </>
              )}
            </LinearGradient>
          </TouchableOpacity>
        </View>

      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  keyboardView: {
    flex: 1,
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
    alignItems: 'center',
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  headerInfo: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  sampleButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  sampleButtonText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  formCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 16,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#1f2937',
    backgroundColor: '#ffffff',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  optionButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#d1d5db',
    backgroundColor: '#ffffff',
  },
  optionButtonActive: {
    backgroundColor: '#6366f1',
    borderColor: '#6366f1',
  },
  optionText: {
    fontSize: 12,
    color: '#64748b',
  },
  optionTextActive: {
    color: '#ffffff',
  },
  locationOptions: {
    flexDirection: 'row',
    gap: 8,
  },
  locationButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#d1d5db',
    backgroundColor: '#ffffff',
    alignItems: 'center',
  },
  locationButtonActive: {
    backgroundColor: '#6366f1',
    borderColor: '#6366f1',
  },
  locationText: {
    fontSize: 14,
    color: '#64748b',
  },
  locationTextActive: {
    color: '#ffffff',
  },
  visibilityOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  visibilityButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#d1d5db',
    backgroundColor: '#ffffff',
  },
  visibilityButtonActive: {
    backgroundColor: '#6366f1',
    borderColor: '#6366f1',
  },
  visibilityText: {
    fontSize: 12,
    color: '#64748b',
  },
  visibilityTextActive: {
    color: '#ffffff',
  },
  helpText: {
    fontSize: 12,
    color: '#94a3b8',
    marginTop: 4,
    fontStyle: 'italic',
  },
  floatingButtonContainer: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    zIndex: 1000,
  },
  floatingButton: {
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  floatingButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  floatingButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});