import { Ionicons } from '@expo/vector-icons';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const MENU_ITEMS = [
    {
        id: 'about',
        icon: 'information-circle-outline' as const,
        label: 'About',
        iconLib: 'ionicons',
    },
    {
        id: 'security',
        icon: 'lock-closed-outline' as const,
        label: 'Account Security',
        iconLib: 'ionicons',
    },
    {
        id: 'notifications',
        icon: 'notifications-outline' as const,
        label: 'Notifications',
        iconLib: 'ionicons',
    },
];

export default function ProfileScreen() {
    const navigation = useNavigation();
    const router = useRouter();

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity
                    onPress={() => navigation.dispatch(DrawerActions.toggleDrawer())}
                    style={styles.menuBtn}
                >
                    <Ionicons name="menu" size={24} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>User Profile</Text>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Avatar + name */}
                <View style={styles.avatarSection}>
                    <View style={styles.avatarCircle}>
                        <Ionicons name="person" size={48} color="#fff" />
                    </View>
                    <Text style={styles.userName}>Jason C. Magsino</Text>
                    <Text style={styles.userEmail}>jason.magsino@g.batstate-u.edu.ph</Text>
                </View>

                {/* Settings card */}
                <View style={styles.settingsCard}>
                    <View style={styles.settingsCardHeader}>
                        <Ionicons name="settings-outline" size={18} color="#29b6f6" />
                        <View style={styles.settingsCardText}>
                            <Text style={styles.settingsCardTitle}>User Profile Settings:</Text>
                            <Text style={styles.settingsCardSubtitle}>Manage account and personal data.</Text>
                        </View>
                    </View>
                </View>

                {/* Menu list */}
                <View style={styles.menuList}>
                    {MENU_ITEMS.map((item, idx) => (
                        <TouchableOpacity
                            key={item.id}
                            style={[
                                styles.menuItem,
                                idx < MENU_ITEMS.length - 1 && styles.menuItemBorder,
                            ]}
                            onPress={() => {
                                if (item.id === 'about') {
                                    router.push('/(drawer)/account-details' as any);
                                }
                            }}
                        >
                            <Ionicons name={item.icon} size={20} color="#666" />
                            <Text style={styles.menuItemText}>{item.label}</Text>
                            <Ionicons name="chevron-forward" size={16} color="#ccc" />
                        </TouchableOpacity>
                    ))}
                </View>

                <View style={{ height: 40 }} />
                <Text style={styles.footer}>© 2026 Midterm Lab Exam. React Native</Text>
                <View style={{ height: 24 }} />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f0f4f8',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1877f2',
        paddingTop: 48,
        paddingBottom: 14,
        paddingHorizontal: 16,
        gap: 12,
    },
    menuBtn: {},
    headerTitle: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '600',
    },
    avatarSection: {
        alignItems: 'center',
        paddingTop: 32,
        paddingBottom: 20,
        backgroundColor: '#fff',
        marginBottom: 12,
    },
    avatarCircle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#1877f2',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    userName: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1a1a2e',
        marginBottom: 4,
    },
    userEmail: {
        fontSize: 13,
        color: '#888',
    },
    settingsCard: {
        backgroundColor: '#fff',
        marginHorizontal: 16,
        marginBottom: 12,
        borderRadius: 10,
        padding: 14,
        borderLeftWidth: 3,
        borderLeftColor: '#29b6f6',
        elevation: 1,
    },
    settingsCardHeader: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 10,
    },
    settingsCardText: {
        flex: 1,
    },
    settingsCardTitle: {
        fontWeight: '700',
        fontSize: 14,
        color: '#1a1a2e',
    },
    settingsCardSubtitle: {
        fontSize: 12,
        color: '#888',
        marginTop: 2,
    },
    menuList: {
        backgroundColor: '#fff',
        marginHorizontal: 16,
        borderRadius: 10,
        elevation: 1,
        overflow: 'hidden',
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 16,
        paddingHorizontal: 16,
        gap: 14,
    },
    menuItemBorder: {
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    menuItemText: {
        flex: 1,
        fontSize: 15,
        color: '#333',
    },
    footer: {
        textAlign: 'center',
        fontSize: 11,
        color: '#aaa',
    },
});
