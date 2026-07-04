import React from 'react';
import {
  SafeAreaView,
  StyleSheet,
  View,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import { DrawerToggleButton } from '@react-navigation/drawer';
import { router } from 'expo-router';

const POSTS = [
  {
    id: '1',
    initials: 'CP',
    name: 'Chef Pinoy',
    time: '2 hrs ago',
    body: 'Sharing my top-secret Healthy Bowl recipe today! Best for breakfast or post-workout meals. 🍲🥑',
    link: { label: 'Special Healthy Recipe', sub: 'Click to view details and ingredients' },
    likes: 124,
    comments: 42,
  },
  {
    id: '2',
    initials: 'MS',
    name: 'Maria Santos',
    time: '5 hrs ago',
    body: 'Just finished my 5K morning run around the campus! Feels so refreshing. Keep moving guys! 🏃‍♂️⚡',
    link: null,
    likes: 89,
    comments: 12,
  },
  {
    id: '3',
    initials: 'FG',
    name: 'Fitness Guide',
    time: 'Yesterday',
    body: 'Quick reminder: Drinking water before meals helps boost metabolism by 24–30% over a period of 1–1.5 hours. 💧',
    link: null,
    likes: 210,
    comments: 37,
  },
];

function Avatar({ initials, size = 44 }: { initials: string; size?: number }) {
  return (
    <View style={[styles.avatar, { width: size, height: size, borderRadius: size / 2 }]}>
      <Text style={styles.avatarText}>{initials}</Text>
    </View>
  );
}

// ─── Single post card ─────────────────────────────────────────────────────────
function PostCard({ post }: { post: (typeof POSTS)[0] }) {
  return (
    <View style={styles.card}>
      {/* Post header */}
      <View style={styles.postHeader}>
        <Avatar initials={post.initials} />
        <View style={styles.postMeta}>
          <Text style={styles.postName}>{post.name}</Text>
          <Text style={styles.postTime}>{post.time}</Text>
        </View>
        <TouchableOpacity style={styles.moreBtn}>
          <Ionicons name="ellipsis-horizontal" size={20} color="#6b7280" />
        </TouchableOpacity>
      </View>

      <Text style={styles.postBody}>{post.body}</Text>

      {post.link && (
        <TouchableOpacity style={styles.linkPreview} activeOpacity={0.8}
          onPress={() => router.push('../details')}>
          <Ionicons name="restaurant-outline" size={24} color="#1877f2" style={{ marginRight: 10 }} />
          <View style={{ flex: 1 }}>
            <Text style={styles.linkTitle}>{post.link.label}</Text>
            <Text style={styles.linkSub}>{post.link.sub}</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#6b7280" />

        </TouchableOpacity>

      )}

      {/* Counts */}
      <View style={styles.countRow}>
        <View style={styles.countLeft}>
          <Ionicons name="thumbs-up" size={15} color="#1877f2" />
          <Text style={styles.countText}>{post.likes} Likes</Text>
        </View>
        <Text style={styles.countText}>{post.comments} Comments</Text>
      </View>

      {/* Divider */}
      <View style={styles.divider} />

      {/* Action buttons */}
      <View style={styles.actionRow}>
        <TouchableOpacity style={styles.actionBtn}>
          <Ionicons name="thumbs-up-outline" size={18} color="#6b7280" />
          <Text style={styles.actionText}>Like</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn}>
          <Ionicons name="chatbubble-outline" size={18} color="#6b7280" />
          <Text style={styles.actionText}>Comment</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn}>
          <Ionicons name="arrow-redo-outline" size={18} color="#6b7280" />
          <Text style={styles.actionText}>Share</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ─── Main screen ──────────────────────────────────────────────────────────────
export default function NewsFeedScreen() {
  return (
    <SafeAreaView style={styles.container}>
      {/* drawer codedeee for all */}
      <View style={styles.header}>
        <DrawerToggleButton tintColor="#fff" />
        <Text style={styles.headerTitle}>News Feed - Fitness</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>

        <View style={styles.card}>
          <View style={styles.composerRow}>

            <View style={[styles.avatar, styles.avatarUser]}>
              <Ionicons name="person" size={22} color="#fff" />
            </View>
            <TouchableOpacity style={styles.composerInput} activeOpacity={0.7}>
              <Text style={styles.composerPlaceholder}>What's on your mind, Jason?</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.divider} />


          <View style={styles.composerActions}>
            <TouchableOpacity style={styles.composerAction}>
              <Ionicons name="videocam" size={18} color="#e53e3e" />
              <Text style={styles.composerActionText}>Live</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.composerAction}>
              <Ionicons name="image" size={18} color="#38a169" />
              <Text style={styles.composerActionText}>Photo</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.composerAction}>
              <Text style={{ fontSize: 18 }}>😊</Text>
              <Text style={styles.composerActionText}>Feeling</Text>
            </TouchableOpacity>
          </View>
        </View>


        {POSTS.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}

        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e9ebee',
  },

  // Header
  header: {
    backgroundColor: '#1877f2',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    paddingVertical: 12,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },


  card: {
    backgroundColor: '#fff',
    marginBottom: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },

  avatar: {
    backgroundColor: '#1877f2',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  avatarUser: {
    backgroundColor: '#9ca3af',
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  avatarText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },

  // Composer
  composerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  composerInput: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: '#d1a84b',
    borderRadius: 25,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  composerPlaceholder: {
    color: '#6b7280',
    fontSize: 14,
  },
  composerActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 8,
  },
  composerAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  composerActionText: {
    fontSize: 14,
    color: '#374151',
    marginLeft: 4,
  },

  divider: {
    height: 1,
    backgroundColor: '#e5e7eb',
    marginVertical: 8,
  },

  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  postMeta: {
    flex: 1,
  },
  postName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
  },
  postTime: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 1,
  },
  moreBtn: {
    padding: 4,
  },
  postBody: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
    marginBottom: 10,
  },

  // Link preview
  linkPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    backgroundColor: '#f9fafb',
  },
  linkTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1877f2',
  },
  linkSub: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 2,
  },


  countRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  countLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  countText: {
    fontSize: 13,
    color: '#6b7280',
    marginLeft: 3,
  },

  // Action buttons
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
    gap: 4,
  },
  actionText: {
    fontSize: 14,
    color: '#6b7280',
    marginLeft: 4,
  },
});