import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
import { useAuth } from '../context/AuthContext';
import { storage } from '../utils/storage';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

export default function EventsScreen({ navigation }) {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/events/`);
      setEvents(response.data || []);
    } catch (error) {
      console.error('Error loading events:', error);
      Alert.alert('Error', 'Failed to load events');
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadEvents();
    setRefreshing(false);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getEventTypeIcon = (eventType) => {
    const icons = {
      job_posting: 'briefcase',
      internship: 'school',
      webinar: 'laptop',
      workshop: 'construct',
      career_fair: 'people',
      college_event: 'library',
      other: 'calendar',
    };
    return icons[eventType] || 'calendar';
  };

  const getEventTypeColor = (eventType) => {
    const colors = {
      job_posting: '#3b82f6',
      internship: '#10b981',
      webinar: '#f59e0b',
      workshop: '#8b5cf6',
      career_fair: '#ef4444',
      college_event: '#06b6d4',
      other: '#64748b',
    };
    return colors[eventType] || '#64748b';
  };

  const renderEventCard = (event, index) => (
    <Animatable.View
      key={event.id}
      animation="fadeInUp"
      duration={600}
      delay={index * 100}
      style={styles.eventCard}
    >
      <View style={styles.eventHeader}>
        <View style={styles.eventTypeContainer}>
          <Ionicons
            name={getEventTypeIcon(event.event_type)}
            size={20}
            color={getEventTypeColor(event.event_type)}
          />
          <Text style={[styles.eventType, { color: getEventTypeColor(event.event_type) }]}>
            {event.event_type.replace('_', ' ').toUpperCase()}
          </Text>
        </View>
        <View style={styles.eventVisibility}>
          <Ionicons name="globe" size={16} color="#64748b" />
          <Text style={styles.visibilityText}>{event.visibility.replace('_', ' ')}</Text>
        </View>
      </View>

      <Text style={styles.eventTitle}>{event.title}</Text>
      <Text style={styles.eventDescription} numberOfLines={2}>
        {event.description}
      </Text>

      <View style={styles.eventDetails}>
        <View style={styles.eventDetail}>
          <Ionicons name="calendar" size={16} color="#64748b" />
          <Text style={styles.detailText}>{formatDate(event.schedule.start_time)}</Text>
        </View>
        <View style={styles.eventDetail}>
          <Ionicons name="time" size={16} color="#64748b" />
          <Text style={styles.detailText}>{formatTime(event.schedule.start_time)}</Text>
        </View>
        <View style={styles.eventDetail}>
          <Ionicons name="location" size={16} color="#64748b" />
          <Text style={styles.detailText}>
            {event.location.type === 'online' ? 'Online' : event.location.address || 'TBD'}
          </Text>
        </View>
      </View>

      {event.tags && event.tags.length > 0 && (
        <View style={styles.tagsContainer}>
          {event.tags.slice(0, 3).map((tag, tagIndex) => (
            <View key={tagIndex} style={styles.tag}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>
      )}

      <View style={styles.eventFooter}>
        <View style={styles.attendeesInfo}>
          <Ionicons name="people" size={16} color="#64748b" />
          <Text style={styles.attendeesText}>
            {event.attendees?.length || 0} attendees
          </Text>
        </View>
        <TouchableOpacity style={styles.rsvpButton}>
          <Text style={styles.rsvpButtonText}>RSVP</Text>
        </TouchableOpacity>
      </View>
    </Animatable.View>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#6366f1" />
          <Text style={styles.loadingText}>Loading events...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <LinearGradient
          colors={['#6366f1', '#8b5cf6']}
          style={styles.headerGradient}
        >
          <View style={styles.headerContent}>
            <View>
              <Text style={styles.headerTitle}>Events</Text>
              <Text style={styles.headerSubtitle}>
                {events.length} upcoming events
              </Text>
            </View>
            <TouchableOpacity
              style={styles.createButton}
              onPress={() => navigation.navigate('CreateEvent')}
            >
              <Ionicons name="add" size={24} color="#ffffff" />
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </View>

      {/* Events List */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      >
        {events.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="calendar-outline" size={64} color="#cbd5e1" />
            <Text style={styles.emptyTitle}>No Events Yet</Text>
            <Text style={styles.emptySubtitle}>
              Be the first to create an event for the alumni community
            </Text>
            <TouchableOpacity
              style={styles.createFirstButton}
              onPress={() => navigation.navigate('CreateEvent')}
            >
              <LinearGradient
                colors={['#6366f1', '#4f46e5']}
                style={styles.createFirstButtonGradient}
              >
                <Ionicons name="add-circle" size={24} color="#ffffff" />
                <Text style={styles.createFirstButtonText}>Create First Event</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        ) : (
          events.map((event, index) => renderEventCard(event, index))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#64748b',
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
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  createButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  eventCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  eventHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  eventTypeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  eventType: {
    marginLeft: 8,
    fontSize: 12,
    fontWeight: '600',
  },
  eventVisibility: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  visibilityText: {
    marginLeft: 4,
    fontSize: 12,
    color: '#64748b',
  },
  eventTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 8,
  },
  eventDescription: {
    fontSize: 14,
    color: '#64748b',
    lineHeight: 20,
    marginBottom: 16,
  },
  eventDetails: {
    marginBottom: 16,
  },
  eventDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  detailText: {
    marginLeft: 8,
    fontSize: 14,
    color: '#64748b',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  tag: {
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 8,
    marginBottom: 8,
  },
  tagText: {
    fontSize: 12,
    color: '#64748b',
  },
  eventFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  attendeesInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  attendeesText: {
    marginLeft: 4,
    fontSize: 14,
    color: '#64748b',
  },
  rsvpButton: {
    backgroundColor: '#6366f1',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  rsvpButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
    marginBottom: 32,
    paddingHorizontal: 40,
  },
  createFirstButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  createFirstButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  createFirstButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});
