import React, { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Dimensions,
  Alert
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import CommentSection from "./CommentSection";

const { width: screenWidth } = Dimensions.get('window');

const timeAgo = (timestamp) => {
  if (!timestamp) return "";
  const now = Date.now();
  const diff = Math.floor((now - timestamp) / 1000);
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
};

export default function PostList({ posts }) {
  const [reactions, setReactions] = useState({});
  const [expandedComments, setExpandedComments] = useState({});

  useEffect(() => {
    setReactions((prev) => {
      const next = { ...prev };
      posts.forEach((p) => {
        if (!next[p.id]) {
          next[p.id] = {
            liked: false,
            hearts: false,
            likesCount: p.likes || 0,
            heartsCount: 0,
          };
        }
      });
      return next;
    });
  }, [posts]);

  const toggleLike = (postId) => {
    setReactions((prev) => {
      const post = prev[postId];
      const newLiked = !post.liked;
      return {
        ...prev,
        [postId]: {
          ...post,
          liked: newLiked,
          likesCount: Math.max(0, post.likesCount + (newLiked ? 1 : -1)),
        },
      };
    });
  };

  const toggleHeart = (postId) => {
    setReactions((prev) => {
      const post = prev[postId];
      const newHeart = !post.hearts;
      return {
        ...prev,
        [postId]: {
          ...post,
          hearts: newHeart,
          heartsCount: Math.max(0, post.heartsCount + (newHeart ? 1 : -1)),
        },
      };
    });
  };

  const toggleComments = (postId) => {
    setExpandedComments(prev => ({
      ...prev,
      [postId]: !prev[postId]
    }));
  };

  const renderItem = useCallback(
    ({ item }) => {
      const r =
        reactions[item.id] || {
          liked: false,
          hearts: false,
          likesCount: 0,
          heartsCount: 0,
        };

      const showComments = expandedComments[item.id];

      return (
        <View style={styles.postWrapper}>
          <View style={styles.postCard}>
            {/* 👤 Header */}
            <View style={styles.header}>
              <Image
                source={typeof item.avatar === 'string' ? { uri: item.avatar } : item.avatar}
                style={styles.avatar}
                defaultSource={require('../assets/Pic.jpeg')}
              />
              <View style={styles.userInfo}>
                <Text style={styles.user}>{item.user}</Text>
                <Text style={styles.time}>{timeAgo(item.timestamp)}</Text>
              </View>
              <TouchableOpacity style={styles.moreButton}>
                <Ionicons name="ellipsis-horizontal" size={16} color="#666" />
              </TouchableOpacity>
            </View>

            {/* 🧠 Content - FIXED TEXT WRAPPING */}
            {item.content ? (
              <Text style={styles.content} numberOfLines={5}>
                {item.content}
              </Text>
            ) : null}

            {/* 🖼️ Image */}
            {item.image && (
              <Image
                source={typeof item.image === 'string' ? { uri: item.image } : item.image}
                style={styles.postImage}
                resizeMode="cover"
              />
            )}

            {/* 📊 Stats */}
            <View style={styles.statsContainer}>
              <Text style={styles.statsText}>
                {r.likesCount} likes • {item.comments || 0} comments
              </Text>
            </View>

            {/* ❤️ Reactions */}
            <View style={styles.reactionRow}>
              <TouchableOpacity 
                style={styles.reactionButton} 
                onPress={() => toggleLike(item.id)}
              >
                <Ionicons 
                  name={r.liked ? "thumbs-up" : "thumbs-up-outline"} 
                  size={20} 
                  color={r.liked ? "#007AFF" : "#666"} 
                />
                <Text style={[styles.reactionText, r.liked && styles.likedText]}>
                  Like
                </Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.reactionButton} 
                onPress={() => toggleHeart(item.id)}
              >
                <Ionicons 
                  name={r.hearts ? "heart" : "heart-outline"} 
                  size={20} 
                  color={r.hearts ? "#FF3B30" : "#666"} 
                />
                <Text style={[styles.reactionText, r.hearts && styles.heartedText]}>
                  Love
                </Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.reactionButton}
                onPress={() => toggleComments(item.id)}
              >
                <Ionicons name="chatbubble-outline" size={18} color="#666" />
                <Text style={styles.reactionText}>
                  Comment
                </Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.reactionButton}>
                <Ionicons name="arrow-redo-outline" size={18} color="#666" />
                <Text style={styles.reactionText}>
                  Share
                </Text>
              </TouchableOpacity>
            </View>

            {/* 💬 Comments */}
            {showComments && (
              <View style={styles.commentsSection}>
                <CommentSection />
              </View>
            )}
          </View>
        </View>
      );
    },
    [reactions, expandedComments]
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="always"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="newspaper-outline" size={64} color="#ccc" />
            <Text style={styles.emptyTitle}>No posts yet</Text>
            <Text style={styles.emptyText}>Be the first to share something!</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#f8f9fa' 
  },
  listContent: {
    paddingVertical: 10,
    paddingBottom: 20,
  },
  postWrapper: { 
    paddingHorizontal: 10,
    marginBottom: 15,
  },
  postCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    width: '100%', // FIXED: Ensure full width containment
    alignSelf: 'center', // FIXED: Center the card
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
    color: "#222",
    marginBottom: 2,
  },
  time: { 
    fontSize: 12, 
    color: "#888" 
  },
  moreButton: {
    padding: 4,
  },
  content: { 
    marginBottom: 12, 
    fontSize: 15, 
    color: "#333",
    lineHeight: 20,
    flexWrap: 'wrap', // FIXED: Text wrapping
  },
  postImage: {
    width: "100%",
    height: screenWidth * 0.7,
    borderRadius: 12,
    marginBottom: 12,
  },
  statsContainer: {
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    paddingBottom: 12,
    marginBottom: 8,
  },
  statsText: {
    fontSize: 14,
    color: '#666',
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
    color: "#666",
    marginLeft: 6,
    fontWeight: '500',
  },
  likedText: { 
    color: "#007AFF", 
    fontWeight: "700" 
  },
  heartedText: { 
    color: "#FF3B3B", 
    fontWeight: "700" 
  },
  commentsSection: {
    marginTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 12,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#666',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    lineHeight: 20,
  },
});