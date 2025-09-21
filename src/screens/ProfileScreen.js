import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Dimensions, Alert, Image, TextInput, RefreshControl } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
import * as ImagePicker from 'expo-image-picker';
import { useAuth } from '../context/AuthContext';

const { width } = Dimensions.get('window');
const API_BASE_URL = 'http://localhost:8000'; // Same URL as in AuthContext

export default function ProfileScreen({ navigation }) {
  const { user, logout, updateProfile, uploadProfilePicture, refreshUserData, isAuthenticated } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    bio: user?.bio || '',
    skills: user?.skills || [],
    interests: user?.interests || [],
    current_position: user?.current_position || '',
    company: user?.company || '',
  });
  const [newSkill, setNewSkill] = useState('');
  const [newInterest, setNewInterest] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [showSettingsMenu, setShowSettingsMenu] = useState(false);

  // Use a single state for the profile picture URI to simplify
  const [profilePictureUri, setProfilePictureUri] = useState(
    user?.profile_picture_url 
      ? user.profile_picture_url.startsWith('http') 
        ? user.profile_picture_url 
        : `${API_BASE_URL}${user.profile_picture_url}`
      : null
  );

  useEffect(() => {
    // Refresh user data when component mounts
    const refreshData = async () => {
      if (user) {
        console.log('ProfileScreen: Refreshing user data on mount');
        await refreshUserData();
      }
    };
    refreshData();
  }, []);

  // Monitor authentication state changes
  useEffect(() => {
    console.log('ProfileScreen: Authentication state changed');
    console.log('ProfileScreen: isAuthenticated =', isAuthenticated);
    console.log('ProfileScreen: user =', user);
    
    if (!isAuthenticated) {
      console.log('ProfileScreen: User is not authenticated, should navigate to login');
    }
  }, [isAuthenticated, user]);

  useEffect(() => {
    // Update local state when the global user state changes
    console.log('ProfileScreen: User data updated:', user);
    setProfileData({
      bio: user?.bio || '',
      skills: user?.skills || [],
      interests: user?.interests || [],
      current_position: user?.current_position || '',
      company: user?.company || '',
    });
    setProfilePictureUri(
      user?.profile_picture_url 
        ? user.profile_picture_url.startsWith('http') 
          ? user.profile_picture_url 
          : `${API_BASE_URL}${user.profile_picture_url}`
        : null
    );
  }, [user]);

  const handleSaveProfile = async () => {
    const result = await updateProfile(profileData);
    if (result.success) {
      setIsEditing(false);
      Alert.alert('Success', 'Profile updated successfully');
    } else {
      Alert.alert('Error', result.error);
    }
  };

  const handleImagePicker = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permissionResult.granted === false) {
      Alert.alert('Permission Required', 'Permission to access camera roll is required!');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
      base64: false,
    });
    if (!result.canceled) {
      const uploadResult = await uploadProfilePicture(result.assets[0].uri);
      if (uploadResult.success) {
        Alert.alert('Success', 'Profile picture updated successfully');
      } else {
        Alert.alert('Error', uploadResult.error);
      }
    }
  };

  const addSkill = () => {
    if (newSkill.trim() && !profileData.skills.includes(newSkill.trim())) {
      setProfileData(prev => ({
        ...prev,
        skills: [...prev.skills, newSkill.trim()]
      }));
      setNewSkill('');
    }
  };

  const removeSkill = (skill) => {
    setProfileData(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s !== skill)
    }));
  };

  const addInterest = () => {
    if (newInterest.trim() && !profileData.interests.includes(newInterest.trim())) {
      setProfileData(prev => ({
        ...prev,
        interests: [...prev.interests, newInterest.trim()]
      }));
      setNewInterest('');
    }
  };

  const removeInterest = (interest) => {
    setProfileData(prev => ({
      ...prev,
      interests: prev.interests.filter(i => i !== interest)
    }));
  };

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      console.log('ProfileScreen: Manual refresh triggered');
      await refreshUserData();
    } catch (error) {
      console.error('Profile refresh error:', error);
      Alert.alert('Error', 'Failed to refresh profile data');
    } finally {
      setRefreshing(false);
    }
  };

  const handleSettingsPress = () => {
    setShowSettingsMenu(!showSettingsMenu);
  };

  const handleLogout = () => {
    console.log('Logout button pressed');
    setShowSettingsMenu(false); // Close settings menu
    Alert.alert(
      'Logout',
      'Are you sure you want to log out?',
      [
        { 
          text: 'No', 
          style: 'cancel',
          onPress: () => {
            console.log('User cancelled logout');
            // Stay on profile page - no action needed
          }
        },
        { 
          text: 'Yes', 
          style: 'destructive', 
          onPress: async () => {
            try {
              console.log('User confirmed logout - starting logout process');
              const result = await logout();
              console.log('Logout completed successfully:', result);
              
              // Navigation will happen automatically due to isAuthenticated state change
              // No need for additional success alert as it's redundant
            } catch (error) {
              console.error('Logout error:', error);
              Alert.alert('Error', 'Failed to logout. Please try again.');
            }
          }
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity 
        style={styles.container} 
        activeOpacity={1} 
        onPress={() => setShowSettingsMenu(false)}
      >
        <ScrollView 
          style={styles.scrollView} 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          bounces={true}
          scrollEnabled={true}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={['#6366f1']}
              tintColor="#6366f1"
            />
          }
        >
        {/* Header */}
        <Animatable.View animation="fadeInDown" duration={1000} style={styles.header}>
          <LinearGradient colors={['#6366f1', '#8b5cf6']} style={styles.headerGradient}>
            <View style={styles.headerContent}>
              <Text style={styles.title}>Profile</Text>
              <TouchableOpacity style={styles.settingsButton} onPress={handleSettingsPress}>
                <Ionicons name="settings-outline" size={24} color="#ffffff" />
              </TouchableOpacity>
            </View>
          </LinearGradient>
        </Animatable.View>

        {/* Settings Menu */}
        {showSettingsMenu && (
          <TouchableOpacity 
            style={styles.settingsMenuOverlay} 
            activeOpacity={1} 
            onPress={() => setShowSettingsMenu(false)}
          >
            <TouchableOpacity 
              style={styles.settingsMenu} 
              activeOpacity={1} 
              onPress={(e) => e.stopPropagation()}
            >
              <Animatable.View animation="fadeInDown" duration={300}>
                <View style={styles.settingsMenuContent}>
                  <TouchableOpacity style={styles.settingsMenuItem} onPress={handleLogout}>
                    <Ionicons name="log-out-outline" size={20} color="#ef4444" />
                    <Text style={styles.settingsMenuText}>Logout</Text>
                  </TouchableOpacity>
                </View>
              </Animatable.View>
            </TouchableOpacity>
          </TouchableOpacity>
        )}

        {/* Profile Card */}
        <Animatable.View animation="fadeInUp" duration={1000} delay={200} style={styles.profileCard}>
          <View style={styles.profileImageContainer}>
            <TouchableOpacity onPress={handleImagePicker}>
              <Image
                source={{
                  uri: profilePictureUri || 'https://via.placeholder.com/120x120/6366f1/ffffff?text=' + (user?.full_name?.charAt(0) || 'A')
                }}
                style={styles.profileImage}
              />
              <View style={styles.editImageButton}>
                <Ionicons name="camera" size={16} color="#ffffff" />
              </View>
            </TouchableOpacity>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{user?.full_name || 'Alumni'}</Text>
            <Text style={styles.profileRole}>{user?.role?.charAt(0).toUpperCase() + user?.role?.slice(1)}</Text>
            <Text style={styles.profileEmail}>{user?.email}</Text>
            {user?.department && (<Text style={styles.profileDepartment}>{user?.department}</Text>)}
            {user?.batch_year && (<Text style={styles.profileBatch}>Batch of {user?.batch_year}</Text>)}
          </View>
          <TouchableOpacity style={styles.editButton} onPress={isEditing ? handleSaveProfile : () => setIsEditing(true)}>
            <LinearGradient colors={['#6366f1', '#4f46e5']} style={styles.editButtonGradient}>
              <Ionicons name={isEditing ? 'checkmark' : 'create-outline'} size={20} color="#ffffff" />
              <Text style={styles.editButtonText}>{isEditing ? 'Save' : 'Edit Profile'}</Text>
            </LinearGradient>
          </TouchableOpacity>
        </Animatable.View>

        {/* Profile Details */}
        <Animatable.View animation="fadeInUp" duration={1000} delay={400} style={styles.detailsContainer}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About</Text>
            {isEditing ? (<View style={styles.inputContainer}><TextInput style={styles.textInput} placeholder="Tell us about yourself..." value={profileData.bio} onChangeText={(text) => setProfileData(prev => ({ ...prev, bio: text }))} multiline numberOfLines={4} /></View>) : (<Text style={styles.sectionContent}>{profileData.bio || 'No bio available'}</Text>)}
          </View>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Current Position</Text>
            {isEditing ? (<View style={styles.inputContainer}><TextInput style={styles.textInput} placeholder="Your current position..." value={profileData.current_position} onChangeText={(text) => setProfileData(prev => ({ ...prev, current_position: text }))} /></View>) : (<Text style={styles.sectionContent}>{profileData.current_position || 'Not specified'}</Text>)}
          </View>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Company</Text>
            {isEditing ? (<View style={styles.inputContainer}><TextInput style={styles.textInput} placeholder="Your company..." value={profileData.company} onChangeText={(text) => setProfileData(prev => ({ ...prev, company: text }))} /></View>) : (<Text style={styles.sectionContent}>{profileData.company || 'Not specified'}</Text>)}
          </View>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Skills</Text>
            {isEditing ? (
              <View>
                <View style={styles.addItemContainer}>
                  <TextInput style={styles.addItemInput} placeholder="Add a skill..." value={newSkill} onChangeText={setNewSkill} onSubmitEditing={addSkill} />
                  <TouchableOpacity style={styles.addButton} onPress={addSkill}>
                    <Ionicons name="add" size={20} color="#ffffff" />
                  </TouchableOpacity>
                </View>
                <View style={styles.tagsContainer}>
                  {profileData.skills.map((skill, index) => (<View key={index} style={styles.tag}><Text style={styles.tagText}>{skill}</Text><TouchableOpacity onPress={() => removeSkill(skill)}><Ionicons name="close" size={16} color="#64748b" /></TouchableOpacity></View>))}
                </View>
              </View>
            ) : (<View style={styles.tagsContainer}>{profileData.skills.length > 0 ? (profileData.skills.map((skill, index) => (<View key={index} style={styles.tag}><Text style={styles.tagText}>{skill}</Text></View>))) : (<Text style={styles.sectionContent}>No skills added</Text>)}</View>)}
          </View>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Interests</Text>
            {isEditing ? (
              <View>
                <View style={styles.addItemContainer}>
                  <TextInput style={styles.addItemInput} placeholder="Add an interest..." value={newInterest} onChangeText={setNewInterest} onSubmitEditing={addInterest} />
                  <TouchableOpacity style={styles.addButton} onPress={addInterest}>
                    <Ionicons name="add" size={20} color="#ffffff" />
                  </TouchableOpacity>
                </View>
                <View style={styles.tagsContainer}>
                  {profileData.interests.map((interest, index) => (<View key={index} style={styles.tag}><Text style={styles.tagText}>{interest}</Text><TouchableOpacity onPress={() => removeInterest(interest)}><Ionicons name="close" size={16} color="#64748b" /></TouchableOpacity></View>))}
                </View>
              </View>
            ) : (<View style={styles.tagsContainer}>{profileData.interests.length > 0 ? (profileData.interests.map((interest, index) => (<View key={index} style={styles.tag}><Text style={styles.tagText}>{interest}</Text></View>))) : (<Text style={styles.sectionContent}>No interests added</Text>)}</View>)}
          </View>
        </Animatable.View>
        </ScrollView>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

// Styles remain the same as in your original code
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
  },
  settingsButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingsMenuOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000,
    backgroundColor: 'transparent',
  },
  settingsMenu: {
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    marginTop: 80,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
    alignSelf: 'flex-end',
    minWidth: 150,
  },
  settingsMenuContent: {
    padding: 8,
  },
  settingsMenuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  settingsMenuText: {
    marginLeft: 12,
    fontSize: 16,
    fontWeight: '500',
    color: '#ef4444',
  },
  profileCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
    marginBottom: 20,
  },
  profileImageContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: '#ffffff',
  },
  editImageButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#6366f1',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#ffffff',
  },
  profileInfo: {
    alignItems: 'center',
    marginBottom: 20,
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 4,
  },
  profileRole: {
    fontSize: 16,
    color: '#6366f1',
    fontWeight: '600',
    marginBottom: 4,
    textTransform: 'capitalize',
  },
  profileEmail: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 4,
  },
  profileDepartment: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 4,
  },
  profileBatch: {
    fontSize: 14,
    color: '#64748b',
  },
  editButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  editButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  editButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  detailsContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  section: {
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
  inputContainer: {
    marginBottom: 12,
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
  addItemContainer: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  addItemInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    color: '#1e293b',
    backgroundColor: '#f8fafc',
    marginRight: 8,
  },
  addButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#6366f1',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f1f5f9',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
    marginBottom: 8,
  },
  tagText: {
    fontSize: 14,
    color: '#475569',
    marginRight: 6,
  },
});