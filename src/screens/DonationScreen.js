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
  Alert,
  ActivityIndicator,
  TextInput,
  Modal,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
import { useAuth } from '../context/AuthContext';

const { width } = Dimensions.get('window');

export default function DonationScreen({ navigation }) {
  const { user } = useAuth();
  const [refreshing, setRefreshing] = useState(false);
  const [donationModalVisible, setDonationModalVisible] = useState(false);
  const [donationAmount, setDonationAmount] = useState('');
  const [donationMessage, setDonationMessage] = useState('');
  const [selectedCause, setSelectedCause] = useState('');
  const [loading, setLoading] = useState(false);

  const [donationStats, setDonationStats] = useState({
    totalDonated: 0,
    totalDonations: 0,
    thisMonth: 0,
    rank: 0,
    points: 0,
    badges: [],
  });

  const [leaderboard, setLeaderboard] = useState([]);
  const [recentDonations, setRecentDonations] = useState([]);
  const [causes, setCauses] = useState([]);

  const causesData = [
    {
      id: 1,
      name: 'Student Scholarships',
      description: 'Support deserving students with financial aid',
      icon: 'school-outline',
      color: '#3b82f6',
      gradient: ['#3b82f6', '#1d4ed8'],
      raised: 25000,
      goal: 50000,
    },
    {
      id: 2,
      name: 'Infrastructure Development',
      description: 'Improve campus facilities and technology',
      icon: 'construct-outline',
      color: '#10b981',
      gradient: ['#10b981', '#059669'],
      raised: 15000,
      goal: 75000,
    },
    {
      id: 3,
      name: 'Research & Innovation',
      description: 'Fund cutting-edge research projects',
      icon: 'flask-outline',
      color: '#f59e0b',
      gradient: ['#f59e0b', '#d97706'],
      raised: 35000,
      goal: 100000,
    },
    {
      id: 4,
      name: 'Alumni Events',
      description: 'Organize reunions and networking events',
      icon: 'people-outline',
      color: '#8b5cf6',
      gradient: ['#8b5cf6', '#7c3aed'],
      raised: 8000,
      goal: 25000,
    },
  ];

  const badges = [
    { id: 1, name: 'First Donation', description: 'Made your first donation', icon: 'star', color: '#f59e0b', earned: true },
    { id: 2, name: 'Generous Giver', description: 'Donated over $1000', icon: 'heart', color: '#ef4444', earned: true },
    { id: 3, name: 'Monthly Supporter', description: 'Donated for 3 consecutive months', icon: 'calendar', color: '#10b981', earned: false },
    { id: 4, name: 'Top Contributor', description: 'In top 10% of donors', icon: 'trophy', color: '#8b5cf6', earned: false },
    { id: 5, name: 'Alumni Champion', description: 'Donated to all causes', icon: 'medal', color: '#6366f1', earned: false },
  ];

  useEffect(() => {
    loadDonationData();
  }, []);

  const loadDonationData = async () => {
    try {
      setLoading(true);
      // Simulate API calls
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setDonationStats({
        totalDonated: 2500,
        totalDonations: 12,
        thisMonth: 500,
        rank: 15,
        points: 1250,
        badges: badges.filter(badge => badge.earned),
      });

      setLeaderboard([
        { id: 1, name: 'John Smith', amount: 5000, rank: 1, avatar: 'https://via.placeholder.com/40' },
        { id: 2, name: 'Sarah Johnson', amount: 4500, rank: 2, avatar: 'https://via.placeholder.com/40' },
        { id: 3, name: 'Mike Wilson', amount: 4000, rank: 3, avatar: 'https://via.placeholder.com/40' },
        { id: 4, name: 'Emily Davis', amount: 3500, rank: 4, avatar: 'https://via.placeholder.com/40' },
        { id: 5, name: 'David Brown', amount: 3000, rank: 5, avatar: 'https://via.placeholder.com/40' },
      ]);

      setRecentDonations([
        { id: 1, cause: 'Student Scholarships', amount: 200, date: '2024-01-15', anonymous: false },
        { id: 2, cause: 'Research & Innovation', amount: 500, date: '2024-01-10', anonymous: true },
        { id: 3, cause: 'Infrastructure Development', amount: 100, date: '2024-01-05', anonymous: false },
      ]);

      setCauses(causesData);
    } catch (error) {
      Alert.alert('Error', 'Failed to load donation data');
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadDonationData();
    setRefreshing(false);
  };

  const handleDonate = async () => {
    if (!donationAmount || !selectedCause) {
      Alert.alert('Error', 'Please enter amount and select a cause');
      return;
    }

    try {
      setLoading(true);
      // Simulate donation processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      Alert.alert('Success', 'Thank you for your generous donation!');
      setDonationModalVisible(false);
      setDonationAmount('');
      setDonationMessage('');
      setSelectedCause('');
      
      // Refresh data
      await loadDonationData();
    } catch (error) {
      Alert.alert('Error', 'Failed to process donation');
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const getProgressPercentage = (raised, goal) => {
    return Math.min((raised / goal) * 100, 100);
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
                <Text style={styles.title}>Donations</Text>
                <Text style={styles.subtitle}>Support your alma mater</Text>
              </View>
              <TouchableOpacity 
                style={styles.donateButton}
                onPress={() => setDonationModalVisible(true)}
              >
                <Ionicons name="add" size={24} color="#ffffff" />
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
                <Ionicons name="cash-outline" size={24} color="#ffffff" />
                <Text style={styles.statNumber}>{formatCurrency(donationStats.totalDonated)}</Text>
                <Text style={styles.statLabel}>Total Donated</Text>
              </LinearGradient>
            </View>
            <View style={styles.statCard}>
              <LinearGradient
                colors={['#10b981', '#059669']}
                style={styles.statGradient}
              >
                <Ionicons name="trophy-outline" size={24} color="#ffffff" />
                <Text style={styles.statNumber}>#{donationStats.rank}</Text>
                <Text style={styles.statLabel}>Your Rank</Text>
              </LinearGradient>
            </View>
          </View>
          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <LinearGradient
                colors={['#f59e0b', '#d97706']}
                style={styles.statGradient}
              >
                <Ionicons name="star-outline" size={24} color="#ffffff" />
                <Text style={styles.statNumber}>{donationStats.points}</Text>
                <Text style={styles.statLabel}>Points Earned</Text>
              </LinearGradient>
            </View>
            <View style={styles.statCard}>
              <LinearGradient
                colors={['#8b5cf6', '#7c3aed']}
                style={styles.statGradient}
              >
                <Ionicons name="medal-outline" size={24} color="#ffffff" />
                <Text style={styles.statNumber}>{donationStats.badges.length}</Text>
                <Text style={styles.statLabel}>Badges Earned</Text>
              </LinearGradient>
            </View>
          </View>
        </Animatable.View>

        {/* Causes */}
        <Animatable.View animation="fadeInUp" duration={1000} delay={400} style={styles.causesContainer}>
          <Text style={styles.sectionTitle}>Support Our Causes</Text>
          {causes.map((cause, index) => (
            <Animatable.View
              key={cause.id}
              animation="fadeInUp"
              duration={1000}
              delay={600 + index * 100}
            >
              <TouchableOpacity 
                style={styles.causeCard}
                onPress={() => {
                  setSelectedCause(cause.name);
                  setDonationModalVisible(true);
                }}
              >
                <View style={styles.causeHeader}>
                  <View style={styles.causeIconContainer}>
                    <LinearGradient
                      colors={cause.gradient}
                      style={styles.causeIcon}
                    >
                      <Ionicons name={cause.icon} size={24} color="#ffffff" />
                    </LinearGradient>
                  </View>
                  <View style={styles.causeInfo}>
                    <Text style={styles.causeName}>{cause.name}</Text>
                    <Text style={styles.causeDescription}>{cause.description}</Text>
                  </View>
                </View>
                
                <View style={styles.causeProgress}>
                  <View style={styles.progressBar}>
                    <View 
                      style={[
                        styles.progressFill, 
                        { 
                          width: `${getProgressPercentage(cause.raised, cause.goal)}%`,
                          backgroundColor: cause.color
                        }
                      ]} 
                    />
                  </View>
                  <View style={styles.progressText}>
                    <Text style={styles.progressAmount}>{formatCurrency(cause.raised)}</Text>
                    <Text style={styles.progressGoal}>of {formatCurrency(cause.goal)}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            </Animatable.View>
          ))}
        </Animatable.View>

        {/* Leaderboard */}
        <Animatable.View animation="fadeInUp" duration={1000} delay={800} style={styles.leaderboardContainer}>
          <Text style={styles.sectionTitle}>Top Donors</Text>
          <View style={styles.leaderboardCard}>
            {leaderboard.map((donor, index) => (
              <View key={donor.id} style={styles.leaderboardItem}>
                <View style={styles.leaderboardRank}>
                  <Text style={styles.rankNumber}>{donor.rank}</Text>
                </View>
                <View style={styles.leaderboardInfo}>
                  <Text style={styles.donorName}>{donor.name}</Text>
                  <Text style={styles.donorAmount}>{formatCurrency(donor.amount)}</Text>
                </View>
                {donor.rank <= 3 && (
                  <Ionicons 
                    name={donor.rank === 1 ? 'trophy' : donor.rank === 2 ? 'medal' : 'ribbon'} 
                    size={20} 
                    color={donor.rank === 1 ? '#f59e0b' : donor.rank === 2 ? '#c0c0c0' : '#cd7f32'} 
                  />
                )}
              </View>
            ))}
          </View>
        </Animatable.View>

        {/* Badges */}
        <Animatable.View animation="fadeInUp" duration={1000} delay={1000} style={styles.badgesContainer}>
          <Text style={styles.sectionTitle}>Your Badges</Text>
          <View style={styles.badgesGrid}>
            {badges.map((badge, index) => (
              <Animatable.View
                key={badge.id}
                animation="fadeInUp"
                duration={1000}
                delay={1200 + index * 100}
              >
                <View style={[
                  styles.badgeCard,
                  !badge.earned && styles.badgeCardLocked
                ]}>
                  <View style={[
                    styles.badgeIcon,
                    { backgroundColor: badge.earned ? badge.color : '#e2e8f0' }
                  ]}>
                    <Ionicons 
                      name={badge.earned ? badge.icon : 'lock-closed'} 
                      size={24} 
                      color={badge.earned ? '#ffffff' : '#94a3b8'} 
                    />
                  </View>
                  <Text style={[
                    styles.badgeName,
                    !badge.earned && styles.badgeNameLocked
                  ]}>
                    {badge.name}
                  </Text>
                  <Text style={[
                    styles.badgeDescription,
                    !badge.earned && styles.badgeDescriptionLocked
                  ]}>
                    {badge.description}
                  </Text>
                </View>
              </Animatable.View>
            ))}
          </View>
        </Animatable.View>
      </ScrollView>

      {/* Donation Modal */}
      <Modal
        visible={donationModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setDonationModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Make a Donation</Text>
              <TouchableOpacity onPress={() => setDonationModalVisible(false)}>
                <Ionicons name="close" size={24} color="#64748b" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalBody}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Select Cause</Text>
                <View style={styles.causeSelector}>
                  {causes.map((cause) => (
                    <TouchableOpacity
                      key={cause.id}
                      style={[
                        styles.causeOption,
                        selectedCause === cause.name && styles.causeOptionSelected
                      ]}
                      onPress={() => setSelectedCause(cause.name)}
                    >
                      <Ionicons 
                        name={cause.icon} 
                        size={20} 
                        color={selectedCause === cause.name ? '#ffffff' : cause.color} 
                      />
                      <Text style={[
                        styles.causeOptionText,
                        selectedCause === cause.name && styles.causeOptionTextSelected
                      ]}>
                        {cause.name}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Amount (USD)</Text>
                <TextInput
                  style={styles.amountInput}
                  placeholder="Enter amount"
                  value={donationAmount}
                  onChangeText={setDonationAmount}
                  keyboardType="numeric"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Message (Optional)</Text>
                <TextInput
                  style={styles.messageInput}
                  placeholder="Add a personal message..."
                  value={donationMessage}
                  onChangeText={setDonationMessage}
                  multiline
                  numberOfLines={3}
                />
              </View>
            </ScrollView>

            <View style={styles.modalFooter}>
              <TouchableOpacity
                style={styles.donateButtonLarge}
                onPress={handleDonate}
                disabled={loading}
              >
                <LinearGradient
                  colors={['#6366f1', '#4f46e5']}
                  style={styles.donateButtonGradient}
                >
                  {loading ? (
                    <ActivityIndicator color="#ffffff" />
                  ) : (
                    <>
                      <Ionicons name="heart" size={20} color="#ffffff" />
                      <Text style={styles.donateButtonText}>Donate Now</Text>
                    </>
                  )}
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
  donateButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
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
    fontSize: 20,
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
  causesContainer: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 15,
  },
  causeCard: {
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
  causeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  causeIconContainer: {
    marginRight: 15,
  },
  causeIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  causeInfo: {
    flex: 1,
  },
  causeName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 4,
  },
  causeDescription: {
    fontSize: 14,
    color: '#64748b',
  },
  causeProgress: {
    marginTop: 10,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#e2e8f0',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressText: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressAmount: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1e293b',
  },
  progressGoal: {
    fontSize: 14,
    color: '#64748b',
  },
  leaderboardContainer: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  leaderboardCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  leaderboardItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  leaderboardRank: {
    width: 30,
    alignItems: 'center',
    marginRight: 15,
  },
  rankNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  leaderboardInfo: {
    flex: 1,
  },
  donorName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1e293b',
    marginBottom: 2,
  },
  donorAmount: {
    fontSize: 14,
    color: '#64748b',
  },
  badgesContainer: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  badgesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  badgeCard: {
    width: (width - 60) / 2,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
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
  badgeCardLocked: {
    opacity: 0.6,
  },
  badgeIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  badgeName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1e293b',
    textAlign: 'center',
    marginBottom: 4,
  },
  badgeNameLocked: {
    color: '#94a3b8',
  },
  badgeDescription: {
    fontSize: 12,
    color: '#64748b',
    textAlign: 'center',
  },
  badgeDescriptionLocked: {
    color: '#cbd5e1',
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
    maxHeight: '80%',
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
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 8,
  },
  causeSelector: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  causeOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginRight: 8,
    marginBottom: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    backgroundColor: '#f8fafc',
  },
  causeOptionSelected: {
    backgroundColor: '#6366f1',
    borderColor: '#6366f1',
  },
  causeOptionText: {
    marginLeft: 6,
    fontSize: 14,
    color: '#64748b',
  },
  causeOptionTextSelected: {
    color: '#ffffff',
  },
  amountInput: {
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    color: '#1e293b',
    backgroundColor: '#f8fafc',
  },
  messageInput: {
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    color: '#1e293b',
    backgroundColor: '#f8fafc',
    textAlignVertical: 'top',
  },
  modalFooter: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
  },
  donateButtonLarge: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  donateButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  donateButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});
