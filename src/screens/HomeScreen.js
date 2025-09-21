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
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
import { useAuth } from '../context/AuthContext';

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
  const { user } = useAuth();
  const [refreshing, setRefreshing] = useState(false);
  const [stats, setStats] = useState({
    totalAlumni: 1250,
    activeEvents: 8,
    newConnections: 24,
    jobPostings: 12,
  });

  const onRefresh = async () => {
    setRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  };

  const quickActions = [
    {
      id: 1,
      title: 'Find Alumni',
      subtitle: 'Connect with peers',
      icon: 'people-outline',
      color: '#3b82f6',
      gradient: ['#3b82f6', '#1d4ed8'],
      screen: 'Directory',
    },
    {
      id: 2,
      title: 'Messages',
      subtitle: 'Chat with alumni',
      icon: 'chatbubbles-outline',
      color: '#10b981',
      gradient: ['#10b981', '#059669'],
      screen: 'Messages',
    },
    {
      id: 3,
      title: 'Forums',
      subtitle: 'Join discussions',
      icon: 'chatbubble-ellipses-outline',
      color: '#f59e0b',
      gradient: ['#f59e0b', '#d97706'],
      screen: 'Forums',
    },
    {
      id: 4,
      title: 'Jobs',
      subtitle: 'Career opportunities',
      icon: 'briefcase-outline',
      color: '#8b5cf6',
      gradient: ['#8b5cf6', '#7c3aed'],
      screen: 'Jobs',
    },
    {
      id: 5,
      title: 'Events',
      subtitle: 'Upcoming events',
      icon: 'calendar-outline',
      color: '#ef4444',
      gradient: ['#ef4444', '#dc2626'],
      screen: 'Events',
    },
    {
      id: 6,
      title: 'Donations',
      subtitle: 'Support your alma mater',
      icon: 'heart-outline',
      color: '#06b6d4',
      gradient: ['#06b6d4', '#0891b2'],
      screen: 'Donations',
    },
  ];

  const recentActivities = [
    {
      id: 1,
      title: 'New job posting in Tech',
      time: '2 hours ago',
      icon: 'briefcase',
      color: '#3b82f6',
    },
    {
      id: 2,
      title: 'Alumni meetup scheduled',
      time: '1 day ago',
      icon: 'calendar',
      color: '#10b981',
    },
    {
      id: 3,
      title: 'New connection request',
      time: '2 days ago',
      icon: 'person-add',
      color: '#f59e0b',
    },
    {
      id: 4,
      title: 'Mentorship program launched',
      time: '3 days ago',
      icon: 'school',
      color: '#8b5cf6',
    },
  ];

  const handleQuickAction = (action) => {
    if (action.screen) {
      navigation.navigate(action.screen);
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
        bounces={true}
        scrollEnabled={true}
      >
        {/* Header */}
        <Animatable.View animation="fadeInDown" duration={1000} style={styles.header}>
          <LinearGradient
            colors={['#6366f1', '#8b5cf6']}
            style={styles.headerGradient}
          >
            <View style={styles.headerContent}>
              <View>
                <Text style={styles.greeting}>Welcome back,</Text>
                <Text style={styles.userName}>{user?.full_name || 'Alumni'}</Text>
                <Text style={styles.userRole}>{user?.role?.charAt(0).toUpperCase() + user?.role?.slice(1)}</Text>
              </View>
              <TouchableOpacity style={styles.profileButton}>
                <Ionicons name="person-circle" size={50} color="#ffffff" />
              </TouchableOpacity>
            </View>
          </LinearGradient>
        </Animatable.View>

        {/* Stats Cards */}
        <Animatable.View animation="fadeInUp" duration={1000} delay={200} style={styles.statsContainer}>
          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <LinearGradient
                colors={['#3b82f6', '#1d4ed8']}
                style={styles.statGradient}
              >
                <Ionicons name="people" size={24} color="#ffffff" />
                <Text style={styles.statNumber}>{stats.totalAlumni}</Text>
                <Text style={styles.statLabel}>Total Alumni</Text>
              </LinearGradient>
            </View>
            <View style={styles.statCard}>
              <LinearGradient
                colors={['#ef4444', '#dc2626']}
                style={styles.statGradient}
              >
                <Ionicons name="calendar" size={24} color="#ffffff" />
                <Text style={styles.statNumber}>{stats.activeEvents}</Text>
                <Text style={styles.statLabel}>Active Events</Text>
              </LinearGradient>
            </View>
          </View>
          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <LinearGradient
                colors={['#f59e0b', '#d97706']}
                style={styles.statGradient}
              >
                <Ionicons name="link" size={24} color="#ffffff" />
                <Text style={styles.statNumber}>{stats.newConnections}</Text>
                <Text style={styles.statLabel}>New Connections</Text>
              </LinearGradient>
            </View>
            <View style={styles.statCard}>
              <LinearGradient
                colors={['#8b5cf6', '#7c3aed']}
                style={styles.statGradient}
              >
                <Ionicons name="briefcase" size={24} color="#ffffff" />
                <Text style={styles.statNumber}>{stats.jobPostings}</Text>
                <Text style={styles.statLabel}>Job Postings</Text>
              </LinearGradient>
            </View>
          </View>
        </Animatable.View>

        {/* Quick Actions */}
        <Animatable.View animation="fadeInUp" duration={1000} delay={400} style={styles.quickActionsContainer}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            {quickActions.map((action, index) => (
              <Animatable.View
                key={action.id}
                animation="fadeInUp"
                duration={1000}
                delay={600 + index * 100}
              >
                <TouchableOpacity
                  style={styles.quickActionCard}
                  onPress={() => handleQuickAction(action)}
                >
                  <LinearGradient
                    colors={action.gradient}
                    style={styles.quickActionGradient}
                  >
                    <Ionicons name={action.icon} size={28} color="#ffffff" />
                    <Text style={styles.quickActionTitle}>{action.title}</Text>
                    <Text style={styles.quickActionSubtitle}>{action.subtitle}</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </Animatable.View>
            ))}
          </View>
        </Animatable.View>

        {/* Recent Activities */}
        <Animatable.View animation="fadeInUp" duration={1000} delay={800} style={styles.activitiesContainer}>
          <View style={styles.activitiesHeader}>
            <Text style={styles.sectionTitle}>Recent Activities</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.activitiesList}>
            {recentActivities.map((activity, index) => (
              <Animatable.View
                key={activity.id}
                animation="fadeInRight"
                duration={1000}
                delay={1000 + index * 100}
              >
                <TouchableOpacity style={styles.activityItem}>
                  <View style={[styles.activityIcon, { backgroundColor: activity.color + '20' }]}>
                    <Ionicons name={activity.icon} size={20} color={activity.color} />
                  </View>
                  <View style={styles.activityContent}>
                    <Text style={styles.activityTitle}>{activity.title}</Text>
                    <Text style={styles.activityTime}>{activity.time}</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
                </TouchableOpacity>
              </Animatable.View>
            ))}
          </View>
        </Animatable.View>
      </ScrollView>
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
  greeting: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 4,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  userRole: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    textTransform: 'capitalize',
  },
  profileButton: {
    padding: 5,
  },
  statsContainer: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  statCard: {
    flex: 1,
    marginHorizontal: 5,
    borderRadius: 16,
    overflow: 'hidden',
  },
  statGradient: {
    padding: 20,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
  },
  quickActionsContainer: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 15,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickActionCard: {
    width: (width - 60) / 2,
    marginBottom: 15,
    borderRadius: 16,
    overflow: 'hidden',
  },
  quickActionGradient: {
    padding: 20,
    alignItems: 'center',
  },
  quickActionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginTop: 8,
    marginBottom: 4,
  },
  quickActionSubtitle: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
  },
  activitiesContainer: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  activitiesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  seeAllText: {
    fontSize: 14,
    color: '#6366f1',
    fontWeight: '500',
  },
  activitiesList: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  activityIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1e293b',
    marginBottom: 2,
  },
  activityTime: {
    fontSize: 12,
    color: '#64748b',
  },
});
