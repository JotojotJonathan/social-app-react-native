// screens/ProfileScreen.js - FIXED NO DEFAULT AVATAR IMAGE
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image,
  ScrollView,
  StatusBar,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';

export default function ProfileScreen({ currentUser, setIsLoggedIn, navigation }) {
  const [profilePic, setProfilePic] = useState(null);
  const [hasProfilePic, setHasProfilePic] = useState(false);

  // Load user profile picture when component mounts
  useEffect(() => {
    if (currentUser?.avatar) {
      // User has a profile picture
      setProfilePic({ uri: currentUser.avatar });
      setHasProfilePic(true);
    } else {
      // New user - no profile picture
      setProfilePic(null);
      setHasProfilePic(false);
    }
  }, [currentUser]);

  const takeSelfie = async () => {
    try {
      const permission = await ImagePicker.requestCameraPermissionsAsync();
      if (!permission.granted) {
        Alert.alert('Permission required', 'Please allow camera access.');
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled) {
        await updateProfilePicture(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to take picture');
    }
  };

  const pickFromGallery = async () => {
    try {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) {
        Alert.alert('Permission required', 'Please allow gallery access.');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled) {
        await updateProfilePicture(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick image from gallery');
    }
  };

  const updateProfilePicture = async (imageUri) => {
    try {
      const dbUtils = await import('../utils/db');
      await dbUtils.updateUserProfile(currentUser.id, imageUri);
      
      // Update local state
      setProfilePic({ uri: imageUri });
      setHasProfilePic(true);
      
      Alert.alert('Success', 'Profile picture updated!');
    } catch (error) {
      console.log('Update profile error:', error);
      Alert.alert('Error', error.message || 'Failed to update profile picture');
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive',
          onPress: () => setIsLoggedIn(false)
        }
      ]
    );
  };

  // FIXED: Info button handler
  const handleInfoPress = () => {
    navigation.navigate('Info', { currentUser });
  };

  // Recent activity
  const recentActivity = [
    { type: 'like', text: 'Liked Smith\'s post', time: '2 hours ago', icon: 'heart', color: '#FF6B6B' },
    { type: 'comment', text: 'Commented on Ryan\'s photo', time: '5 hours ago', icon: 'chatbubble', color: '#667eea' },
    { type: 'follow', text: 'Started following Jonathan', time: '1 day ago', icon: 'person-add', color: '#4CAF50' },
  ];

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <StatusBar barStyle="light-content" />
      
      {/* Header Background */}
      <LinearGradient 
        colors={['#667eea', '#764ba2']} 
        style={styles.headerBackground}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        <View style={styles.headerContent}>
          <View style={styles.profileHeader}>
            <View style={styles.avatarContainer}>
              {hasProfilePic ? (
                <Image 
                  source={profilePic} 
                  style={styles.avatar} 
                />
              ) : (
                <View style={styles.defaultAvatar}>
                  <Ionicons name="person-circle-outline" size={100} color="rgba(255,255,255,0.7)" />
                </View>
              )}
              <TouchableOpacity style={styles.cameraButton} onPress={takeSelfie}>
                <Ionicons name="camera" size={16} color="#fff" />
              </TouchableOpacity>
              
              {/* Show "Add Photo" badge for new users */}
              {!hasProfilePic && (
                <View style={styles.addPhotoBadge}>
                  <Text style={styles.addPhotoText}>Add Photo</Text>
                </View>
              )}
            </View>
            
            <Text style={styles.username}>{currentUser?.username || 'User'}</Text>
            <Text style={styles.userBio}>
              {hasProfilePic ? 'SocialApp User • Connect with friends worldwide' : 'Click "Add Photo" to set your profile picture'}
            </Text>
            
            {/* Stats */}
            <View style={styles.statsContainer}>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>0</Text>
                <Text style={styles.statLabel}>Posts</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>0</Text>
                <Text style={styles.statLabel}>Followers</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>0</Text>
                <Text style={styles.statLabel}>Following</Text>
              </View>
            </View>
          </View>
        </View>
      </LinearGradient>

      <ScrollView 
        style={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Profile Actions */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity style={styles.actionButton} onPress={pickFromGallery}>
            <LinearGradient
              colors={['#667eea', '#764ba2']}
              style={styles.actionButtonGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Ionicons name="image-outline" size={20} color="#fff" />
              <Text style={styles.actionButtonText}>
                {hasProfilePic ? 'Change Photo' : 'Add Photo'}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionButton} onPress={takeSelfie}>
            <LinearGradient
              colors={['#4CAF50', '#45a049']}
              style={styles.actionButtonGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Ionicons name="camera-outline" size={20} color="#fff" />
              <Text style={styles.actionButtonText}>Take Selfie</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* FIXED: Info button with correct navigation */}
          <TouchableOpacity 
            style={styles.infoButton}
            onPress={handleInfoPress}
          >
            <LinearGradient
              colors={['#FF6B6B', '#FF8E53']}
              style={styles.infoButtonGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Ionicons name="information-circle-outline" size={20} color="#fff" />
              <Text style={styles.infoButtonText}>Info</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Profile Picture Status */}
        {!hasProfilePic && (
          <LinearGradient
            colors={['#FFF3CD', '#FFEAA7']}
            style={styles.reminderCard}
          >
            <Ionicons name="camera-outline" size={24} color="#856404" />
            <View style={styles.reminderTextContainer}>
              <Text style={styles.reminderTitle}>Complete Your Profile</Text>
              <Text style={styles.reminderMessage}>
                Add a profile picture to personalize your account
              </Text>
            </View>
          </LinearGradient>
        )}

        {/* About Section */}
        <LinearGradient
          colors={['#ffffff', '#f8f9fe']}
          style={styles.section}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Text style={styles.sectionTitle}>About</Text>
          <View style={styles.aboutItem}>
            <Ionicons name="mail-outline" size={18} color="#667eea" />
            <Text style={styles.aboutText}>{currentUser?.email || 'No email provided'}</Text>
          </View>
          <View style={styles.aboutItem}>
            <Ionicons name="person-outline" size={18} color="#667eea" />
            <Text style={styles.aboutText}>@{currentUser?.username || 'username'}</Text>
          </View>
          <View style={styles.aboutItem}>
            <Ionicons name="calendar-outline" size={18} color="#667eea" />
            <Text style={styles.aboutText}>Joined recently</Text>
          </View>
          <View style={styles.aboutItem}>
            <Ionicons name="location-outline" size={18} color="#667eea" />
            <Text style={styles.aboutText}>Cebu, Philippines</Text>
          </View>
        </LinearGradient>

        {/* Recent Activity */}
        <LinearGradient
          colors={['#ffffff', '#f8f9fe']}
          style={styles.section}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          {recentActivity.map((activity, index) => (
            <View key={index} style={styles.activityItem}>
              <View style={[styles.activityIcon, { backgroundColor: activity.color }]}>
                <Ionicons name={activity.icon} size={16} color="#fff" />
              </View>
              <View style={styles.activityContent}>
                <Text style={styles.activityText}>{activity.text}</Text>
                <Text style={styles.activityTime}>{activity.time}</Text>
              </View>
            </View>
          ))}
        </LinearGradient>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={20} color="#FF6B6B" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f2f5',
  },
  headerBackground: {
    paddingTop: 50,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  headerContent: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  profileHeader: {
    alignItems: 'center',
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 15,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  defaultAvatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: 'rgba(255,255,255,0.3)',
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cameraButton: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    backgroundColor: '#667eea',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  addPhotoBadge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },
  addPhotoText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  username: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  userBio: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
    marginBottom: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
  },
  content: {
    flex: 1,
    marginTop: -20,
  },
  actionsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 10,
  },
  actionButton: {
    flex: 1,
    borderRadius: 15,
    overflow: 'hidden',
  },
  actionButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  infoButton: {
    borderRadius: 15,
    overflow: 'hidden',
  },
  infoButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 15,
  },
  infoButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  reminderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 15,
    padding: 15,
    borderWidth: 1,
    borderColor: '#FFEAA7',
  },
  reminderTextContainer: {
    marginLeft: 12,
    flex: 1,
  },
  reminderTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#856404',
    marginBottom: 4,
  },
  reminderMessage: {
    fontSize: 14,
    color: '#856404',
  },
  section: {
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  aboutItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  aboutText: {
    fontSize: 14,
    color: '#333',
    marginLeft: 12,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  activityIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  activityContent: {
    flex: 1,
  },
  activityText: {
    fontSize: 14,
    color: '#333',
    marginBottom: 2,
  },
  activityTime: {
    fontSize: 12,
    color: '#999',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginBottom: 30,
    padding: 16,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#FF6B6B',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  logoutText: {
    marginLeft: 10,
    fontSize: 16,
    color: '#FF6B6B',
    fontWeight: '600',
  },
});