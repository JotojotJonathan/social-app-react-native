// screens/NewsFeedScreen.js
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
  FlatList,
  StatusBar,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  ScrollView
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";

const { width: screenWidth } = Dimensions.get('window');

const Pic = require("../assets/Pic.jpeg");
const Pic1 = require("../assets/Pic1.jpeg");
const Pic2 = require("../assets/Pic2.jpeg");
const Pic4 = require("../assets/Pic4.jpeg");
const Pic5 = require("../assets/Pic5.jpeg");
const Pic6 = require("../assets/Pic6.jpeg");

export default function NewsFeedScreen({ currentUser, navigation }) {
  const [search, setSearch] = useState("");
  const [postText, setPostText] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeTab, setActiveTab] = useState("forYou");

  const [posts, setPosts] = useState([
    {
      id: "1",
      user: "Jonathan",
      avatar: Pic,
      content: "Beautiful sunset at the beach! 🌅 The colors today were absolutely amazing.",
      image: Pic4,
      timestamp: Date.now() - 1000 * 60 * 60 * 2,
      likes: 24,
      comments: 5,
      userId: 1
    },
    {
      id: "2",
      user: "Smith",
      avatar: Pic1,
      content: "Working on some exciting new projects! 💻 Coding late into the night.",
      image: Pic5,
      timestamp: Date.now() - 1000 * 60 * 60 * 5,
      likes: 42,
      comments: 12,
      userId: 2
    },
    {
      id: "3",
      user: "Ryan",
      avatar: Pic2,
      content: "Weekend vibes! 🎉 Time to relax and enjoy quality time.",
      image: Pic6,
      timestamp: Date.now() - 1000 * 60 * 60 * 24,
      likes: 18,
      comments: 3,
      userId: 3
    },
  ]);

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Permission required", "Please allow access to gallery.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
    }
  };

  const handlePost = () => {
    if (!postText.trim() && !selectedImage) return;

    const newPost = {
      id: Date.now().toString(),
      user: currentUser?.username || "User",
      avatar: currentUser?.avatar || Pic,
      content: postText.trim(),
      image: selectedImage ? { uri: selectedImage } : null,
      timestamp: Date.now(),
      likes: 0,
      comments: 0,
      userId: currentUser?.id || 0
    };

    setPosts([newPost, ...posts]);
    setPostText("");
    setSelectedImage(null);
    Alert.alert("Success", "Post published!");
  };

  const filteredPosts = posts.filter(
    (p) =>
      p.user.toLowerCase().includes(search.toLowerCase()) ||
      p.content.toLowerCase().includes(search.toLowerCase())
  );

  const renderHeader = () => (
    <View>
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#667eea" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Discover posts..."
          placeholderTextColor="#999"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <View style={styles.tabsContainer}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === "forYou" && styles.activeTab]}
          onPress={() => setActiveTab("forYou")}
        >
          <Text style={[styles.tabText, activeTab === "forYou" && styles.activeTabText]}>
            For You
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, activeTab === "following" && styles.activeTab]}
          onPress={() => setActiveTab("following")}
        >
          <Text style={[styles.tabText, activeTab === "following" && styles.activeTabText]}>
            Following
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, activeTab === "trending" && styles.activeTab]}
          onPress={() => setActiveTab("trending")}
        >
          <Text style={[styles.tabText, activeTab === "trending" && styles.activeTabText]}>
            Trending
          </Text>
        </TouchableOpacity>
      </View>

      <LinearGradient
        colors={['#ffffff', '#f8f9fe']}
        style={styles.createPostCard}
      >
        <View style={styles.postHeader}>
          <Image 
            source={currentUser?.avatar || Pic} 
            style={styles.userAvatar} 
            defaultSource={Pic}
          />
          <TextInput
            style={styles.postInput}
            placeholder="What's on your mind?"
            placeholderTextColor="#999"
            value={postText}
            onChangeText={setPostText}
            multiline
            maxLength={500}
          />
        </View>

        {selectedImage && (
          <View style={styles.previewContainer}>
            <Image source={{ uri: selectedImage }} style={styles.previewImage} />
            <TouchableOpacity
              style={styles.removeImageButton}
              onPress={() => setSelectedImage(null)}
            >
              <Ionicons name="close-circle" size={24} color="#FF6B6B" />
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.postActions}>
          <TouchableOpacity style={styles.actionButton} onPress={pickImage}>
            <Ionicons name="image-outline" size={20} color="#667eea" />
            <Text style={styles.actionText}>Photo</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="videocam-outline" size={20} color="#FF6B6B" />
            <Text style={styles.actionText}>Video</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="location-outline" size={20} color="#4CAF50" />
            <Text style={styles.actionText}>Location</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handlePost}
            style={[styles.postButton, (!postText.trim() && !selectedImage) && styles.postButtonDisabled]}
            disabled={!postText.trim() && !selectedImage}
          >
            <LinearGradient
              colors={['#667eea', '#764ba2']}
              style={styles.postButtonGradient}
            >
              <Text style={styles.postButtonText}>Post</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <View style={styles.postsCountContainer}>
        <Text style={styles.postsCountText}>
          {filteredPosts.length} {filteredPosts.length === 1 ? 'post' : 'posts'} found
        </Text>
      </View>
    </View>
  );

  const renderItem = ({ item }) => (
    <View style={styles.postWrapper}>
      <View style={styles.postCard}>
        <View style={styles.header}>
          <Image
            source={typeof item.avatar === 'string' ? { uri: item.avatar } : item.avatar}
            style={styles.avatar}
            defaultSource={Pic}
          />
          <View style={styles.userInfo}>
            <Text style={styles.user}>{item.user}</Text>
            <Text style={styles.time}>
              {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </Text>
          </View>
          <TouchableOpacity style={styles.moreButton}>
            <Ionicons name="ellipsis-horizontal" size={16} color="#666" />
          </TouchableOpacity>
        </View>

        {item.content ? (
          <ScrollView 
            style={styles.contentScrollView}
            showsVerticalScrollIndicator={false}
            nestedScrollEnabled={true}
          >
            <Text style={styles.content}>{item.content}</Text>
          </ScrollView>
        ) : null}

        {item.image && (
          <Image
            source={typeof item.image === 'string' ? { uri: item.image } : item.image}
            style={styles.postImage}
            resizeMode="cover"
          />
        )}

        <View style={styles.statsContainer}>
          <Text style={styles.statsText}>
            {item.likes} likes • {item.comments} comments
          </Text>
        </View>

        <View style={styles.reactionRow}>
          <TouchableOpacity style={styles.reactionButton}>
            <Ionicons name="thumbs-up-outline" size={20} color="#666" />
            <Text style={styles.reactionText}>Like</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.reactionButton}>
            <Ionicons name="chatbubble-outline" size={18} color="#666" />
            <Text style={styles.reactionText}>Comment</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.reactionButton}>
            <Ionicons name="arrow-redo-outline" size={18} color="#666" />
            <Text style={styles.reactionText}>Share</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <StatusBar barStyle="light-content" />
      
      <LinearGradient 
        colors={['#667eea', '#764ba2']} 
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.headerTitle}>NewsFeed</Text>
            <Text style={styles.headerSubtitle}>Share your moments</Text>
          </View>
          
          <View style={styles.headerButtons}>
            <TouchableOpacity style={styles.notificationButton}>
              <Ionicons name="notifications-outline" size={22} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>

      <FlatList
        data={filteredPosts}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f23',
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
    paddingTop: 10,
  },
  headerButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
  },
  notificationButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    paddingBottom: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a2e',
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 15,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#2d2d4d',
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 15,
    fontSize: 16,
    color: '#fff',
  },
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginTop: 20,
    marginBottom: 10,
    backgroundColor: '#1a1a2e',
    borderRadius: 15,
    marginHorizontal: 20,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: '#2d2d4d',
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 10,
  },
  activeTab: {
    backgroundColor: '#667eea',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#aaa',
  },
  activeTabText: {
    color: '#fff',
  },
  createPostCard: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginBottom: 15,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
    overflow: 'hidden',
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  userAvatar: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    marginRight: 12,
  },
  postInput: {
    flex: 1,
    fontSize: 16,
    color: '#1e293b',
    paddingVertical: 8,
    minHeight: 40,
    maxHeight: 100,
  },
  previewContainer: {
    marginBottom: 15,
    position: 'relative',
  },
  previewImage: {
    width: '100%',
    height: 200,
    borderRadius: 15,
  },
  removeImageButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#1a1a2e',
    borderRadius: 12,
  },
  postActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: '#2d2d4d',
    flex: 1,
    minWidth: '30%',
    justifyContent: 'center',
  },
  actionText: {
    marginLeft: 6,
    fontSize: 14,
    color: '#aaa',
    fontWeight: '500',
  },
  postButton: {
    borderRadius: 12,
    overflow: 'hidden',
    flex: 2,
    minWidth: '40%',
  },
  postButtonDisabled: {
    opacity: 0.5,
  },
  postButtonGradient: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  postButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  postsCountContainer: {
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  postsCountText: {
    fontSize: 14,
    color: '#aaa',
    fontWeight: '500',
  },
  postWrapper: { 
    paddingHorizontal: 10,
    marginBottom: 15,
    width: '100%',
  },
  postCard: {
    backgroundColor: "#1a1a2e",
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#2d2d4d',
    width: '100%',
    alignSelf: 'center',
    overflow: 'hidden',
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    marginRight: 12,
  },
  userInfo: {
    flex: 1,
  },
  user: { 
    fontWeight: "bold", 
    fontSize: 16, 
    color: "#fff",
    marginBottom: 2,
  },
  time: { 
    fontSize: 12, 
    color: "#aaa" 
  },
  moreButton: {
    padding: 4,
  },
  contentScrollView: {
    maxHeight: 150,
    marginBottom: 12,
  },
  content: { 
    fontSize: 15, 
    color: "#fff",
    lineHeight: 20,
    flexWrap: 'wrap',
  },
  postImage: {
    width: "100%",
    height: screenWidth * 0.7,
    borderRadius: 12,
    marginBottom: 12,
  },
  statsContainer: {
    borderBottomWidth: 1,
    borderBottomColor: '#2d2d4d',
    paddingBottom: 12,
    marginBottom: 8,
  },
  statsText: {
    fontSize: 14,
    color: '#aaa',
    fontWeight: '500',
  },
  reactionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
  },
  reactionButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  reactionText: { 
    fontSize: 14, 
    color: "#aaa",
    marginLeft: 6,
    fontWeight: '500',
  },
});