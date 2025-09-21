import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';

export default function NotificationsScreen({ navigation }) {
  const [refreshing, setRefreshing] = useState(false);
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'New Event: Annual Alumni Meet 2024',
      message: 'Join us for the biggest alumni gathering of the year with networking, food, and fun activities.',
      type: 'event',
      time: '2 hours ago',
      isRead: false,
      icon: 'calendar',
      color: '#3b82f6',
    },
    {
      id: 2,
      title: 'Connection Request',
      message: 'John Smith wants to connect with you. He graduated in 2020 from Computer Science.',
      type: 'connection',
      time: '4 hours ago',
      isRead: false,
      icon: 'person-add',
      color: '#10b981',
    },
    {
      id: 3,
      title: 'Job Opportunity',
      message: 'New job posting matching your profile: Senior Software Engineer at Tech Corp.',
      type: 'job',
      time: '1 day ago',
      isRead: true,
      icon: 'briefcase',
      color: '#f59e0b',
    },
    {
      id: 4,
      title: 'Mentorship Program',
      message: 'You have been matched with a mentee. Check your mentorship dashboard for details.',
      type: 'mentorship',
      time: '2 days ago',
      isRead: true,
      icon: 'school',
      color: '#8b5cf6',
    },
    {
      id: 5,
      title: 'Profile Update Reminder',
      message: 'Your profile is 80% complete. Add more details to help others find you.',
      type: 'profile',
      time: '3 days ago',
      isRead: true,
      icon: 'person-circle',
      color: '#6366f1',
    },
    {
      id: 6,
      title: 'Event Reminder',
      message: 'Tech Talk: AI in Healthcare is starting in 1 hour. Don\'t forget to join!',
      type: 'reminder',
      time: '1 week ago',
      isRead: true,
      icon: 'time',
      color: '#ef4444',
    },
  ]);

  const [filter, setFilter] = useState('all'); // all, unread, read

  const onRefresh = async () => {
    setRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  };

  const markAsRead = (notificationId) => {
    setNotifications(prev => prev.map(notification => 
      notification.id === notificationId 
        ? { ...notification, isRead: true }
        : notification
    ));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(notification => ({ ...notification, isRead: true })));
  };

  const deleteNotification = (notificationId) => {
    setNotifications(prev => prev.filter(notification => notification.id !== notificationId));
  };

  const filteredNotifications = notifications.filter(notification => {
    if (filter === 'unread') return !notification.isRead;
    if (filter === 'read') return notification.isRead;
    return true;
  });

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const getTypeColor = (type) => {
    const colors = {
      event: '#3b82f6',
      connection: '#10b981',
      job: '#f59e0b',
      mentorship: '#8b5cf6',
      profile: '#6366f1',
      reminder: '#ef4444',
    };
    return colors[type] || '#64748b';
  };

  const getTypeIcon = (type) => {
    const icons = {
      event: 'calendar',
      connection: 'person-add',
      job: 'briefcase',
      mentorship: 'school',
      profile: 'person-circle',
      reminder: 'time',
    };
    return icons[type] || 'notifications';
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
                <Text style={styles.title}>Notifications</Text>
                <Text style={styles.subtitle}>
                  {unreadCount > 0 ? `${unreadCount} unread notifications` : 'All caught up!'}
                </Text>
              </View>
              {unreadCount > 0 && (
                <TouchableOpacity style={styles.markAllButton} onPress={markAllAsRead}>
                  <Text style={styles.markAllText}>Mark All Read</Text>
                </TouchableOpacity>
              )}
            </View>
          </LinearGradient>
        </Animatable.View>

        {/* Filter Tabs */}
        <Animatable.View animation="fadeInUp" duration={1000} delay={200} style={styles.filterContainer}>
          <View style={styles.filterTabs}>
            <TouchableOpacity
              style={[styles.filterTab, filter === 'all' && styles.filterTabActive]}
              onPress={() => setFilter('all')}
            >
              <Text style={[styles.filterTabText, filter === 'all' && styles.filterTabTextActive]}>
                All
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.filterTab, filter === 'unread' && styles.filterTabActive]}
              onPress={() => setFilter('unread')}
            >
              <Text style={[styles.filterTabText, filter === 'unread' && styles.filterTabTextActive]}>
                Unread ({unreadCount})
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.filterTab, filter === 'read' && styles.filterTabActive]}
              onPress={() => setFilter('read')}
            >
              <Text style={[styles.filterTabText, filter === 'read' && styles.filterTabTextActive]}>
                Read
              </Text>
            </TouchableOpacity>
          </View>
        </Animatable.View>

        {/* Notifications List */}
        <Animatable.View animation="fadeInUp" duration={1000} delay={400} style={styles.notificationsContainer}>
          {filteredNotifications.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Ionicons name="notifications-off" size={64} color="#cbd5e1" />
              <Text style={styles.emptyTitle}>No notifications</Text>
              <Text style={styles.emptySubtitle}>
                {filter === 'unread' 
                  ? 'You\'re all caught up!' 
                  : 'No notifications to show'
                }
              </Text>
            </View>
          ) : (
            filteredNotifications.map((notification, index) => (
              <Animatable.View
                key={notification.id}
                animation="fadeInUp"
                duration={1000}
                delay={600 + index * 100}
              >
                <TouchableOpacity
                  style={[
                    styles.notificationCard,
                    !notification.isRead && styles.unreadNotification
                  ]}
                  onPress={() => markAsRead(notification.id)}
                >
                  <View style={styles.notificationContent}>
                    <View style={styles.notificationIcon}>
                      <View style={[
                        styles.iconContainer,
                        { backgroundColor: getTypeColor(notification.type) + '20' }
                      ]}>
                        <Ionicons
                          name={getTypeIcon(notification.type)}
                          size={20}
                          color={getTypeColor(notification.type)}
                        />
                      </View>
                      {!notification.isRead && <View style={styles.unreadDot} />}
                    </View>
                    
                    <View style={styles.notificationText}>
                      <Text style={[
                        styles.notificationTitle,
                        !notification.isRead && styles.unreadText
                      ]}>
                        {notification.title}
                      </Text>
                      <Text style={styles.notificationMessage} numberOfLines={2}>
                        {notification.message}
                      </Text>
                      <Text style={styles.notificationTime}>
                        {notification.time}
                      </Text>
                    </View>
                    
                    <TouchableOpacity
                      style={styles.deleteButton}
                      onPress={() => deleteNotification(notification.id)}
                    >
                      <Ionicons name="trash-outline" size={18} color="#ef4444" />
                    </TouchableOpacity>
                  </View>
                </TouchableOpacity>
              </Animatable.View>
            ))
          )}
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
  markAllButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  markAllText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
  },
  filterContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  filterTabs: {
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
  filterTab: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  filterTabActive: {
    backgroundColor: '#6366f1',
  },
  filterTabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#64748b',
  },
  filterTabTextActive: {
    color: '#ffffff',
  },
  notificationsContainer: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#64748b',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#94a3b8',
    textAlign: 'center',
  },
  notificationCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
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
  unreadNotification: {
    borderLeftWidth: 4,
    borderLeftColor: '#6366f1',
  },
  notificationContent: {
    flexDirection: 'row',
    padding: 16,
    alignItems: 'flex-start',
  },
  notificationIcon: {
    position: 'relative',
    marginRight: 12,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  unreadDot: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#ef4444',
  },
  notificationText: {
    flex: 1,
    marginRight: 8,
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 4,
  },
  unreadText: {
    fontWeight: 'bold',
  },
  notificationMessage: {
    fontSize: 14,
    color: '#64748b',
    lineHeight: 20,
    marginBottom: 8,
  },
  notificationTime: {
    fontSize: 12,
    color: '#94a3b8',
  },
  deleteButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#fef2f2',
  },
});
