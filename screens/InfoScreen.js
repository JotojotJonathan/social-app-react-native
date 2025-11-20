// screens/InfoScreen.js - UPDATE TO SHOW CURRENT USER
import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Linking
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const YourPhoto = require('../assets/Pic.jpeg'); // Your photo

export default function InfoScreen({ route, navigation }) {
  const { currentUser } = route.params;

  const yourInfo = {
    name: currentUser?.username || "User", // Use logged-in user's name
    submittedTo: "Jay Ian Camelotes",
    bio: "I am a passionate mobile app developer with experience in React Native. I love creating beautiful and functional applications that solve real-world problems. Currently focused on building social networking apps and exploring new technologies.",
    address: "Cebu, Philippines",
    email: currentUser?.email || "your.email@example.com",
    phone: "+1234567890"
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <LinearGradient 
        colors={['#667eea', '#764ba2']} 
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="chevron-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Developer Info</Text>
          <View style={styles.placeholder} />
        </View>
      </LinearGradient>

      <ScrollView 
        style={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <LinearGradient
          colors={['#ffffff', '#f8f9fe']}
          style={styles.profileCard}
        >
          <Image 
            source={YourPhoto} 
            style={styles.profileImage}
            defaultSource={require('../assets/Pic.jpeg')}
          />
          <Text style={styles.name}>{yourInfo.name}</Text>
          <Text style={styles.role}>Mobile App Developer</Text>
        </LinearGradient>

        <LinearGradient
          colors={['#ffffff', '#f8f9fe']}
          style={styles.infoCard}
        >
          <Text style={styles.sectionTitle}>Project Information</Text>
          
          <View style={styles.infoItem}>
            <Ionicons name="person-outline" size={20} color="#667eea" />
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Submitted by:</Text>
              <Text style={styles.infoValue}>{yourInfo.name}</Text>
            </View>
          </View>

          <View style={styles.infoItem}>
            <Ionicons name="school-outline" size={20} color="#667eea" />
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Submitted To:</Text>
              <Text style={styles.infoValue}>{yourInfo.submittedTo}</Text>
            </View>
          </View>

          <View style={styles.infoItem}>
            <Ionicons name="calendar-outline" size={20} color="#667eea" />
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Date Submitted:</Text>
              <Text style={styles.infoValue}>{new Date().toLocaleDateString()}</Text>
            </View>
          </View>

          <View style={styles.infoItem}>
            <Ionicons name="location-outline" size={20} color="#667eea" />
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Address:</Text>
              <Text style={styles.infoValue}>{yourInfo.address}</Text>
            </View>
          </View>
        </LinearGradient>

        <LinearGradient
          colors={['#ffffff', '#f8f9fe']}
          style={styles.bioCard}
        >
          <Text style={styles.sectionTitle}>About Me</Text>
          <Text style={styles.bioText}>{yourInfo.bio}</Text>
        </LinearGradient>

        <LinearGradient
          colors={['#ffffff', '#f8f9fe']}
          style={styles.contactCard}
        >
          <Text style={styles.sectionTitle}>Contact Information</Text>
          
          <TouchableOpacity 
            style={styles.contactItem}
            onPress={() => Linking.openURL(`mailto:${yourInfo.email}`)}
          >
            <Ionicons name="mail-outline" size={20} color="#667eea" />
            <Text style={styles.contactText}>{yourInfo.email}</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.contactItem}
            onPress={() => Linking.openURL(`tel:${yourInfo.phone}`)}
          >
            <Ionicons name="call-outline" size={20} color="#667eea" />
            <Text style={styles.contactText}>{yourInfo.phone}</Text>
          </TouchableOpacity>
        </LinearGradient>

        <TouchableOpacity 
          style={styles.closeButton}
          onPress={() => navigation.goBack()}
        >
          <LinearGradient
            colors={['#667eea', '#764ba2']}
            style={styles.closeButtonGradient}
          >
            <Text style={styles.closeButtonText}>Close</Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f2f5',
  },
  header: {
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  profileCard: {
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
    borderWidth: 4,
    borderColor: '#667eea',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  role: {
    fontSize: 16,
    color: '#667eea',
    fontWeight: '500',
  },
  infoCard: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  bioCard: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  contactCard: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  infoContent: {
    marginLeft: 12,
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  bioText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 22,
    textAlign: 'justify',
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  contactText: {
    fontSize: 14,
    color: '#333',
    marginLeft: 12,
  },
  closeButton: {
    borderRadius: 15,
    overflow: 'hidden',
    marginBottom: 30,
  },
  closeButtonGradient: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});