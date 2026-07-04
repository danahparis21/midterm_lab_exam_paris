import { Drawer } from 'expo-router/drawer';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Ionicons } from '@expo/vector-icons';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter, usePathname } from 'expo-router';

function CustomDrawerContent(props: any) {
    const router = useRouter();
    const pathname = usePathname();
    const isHome =
        pathname === '/' ||
        pathname.includes('index') ||
        pathname.includes('explore');
    const isProfile = pathname.includes('profile');

    return (
        <DrawerContentScrollView {...props} contentContainerStyle={{ flex: 1 }}>
            <View style={styles.drawerHeader}>
                <Text style={styles.drawerTitle}>Drawer Menus</Text>
            </View>
            <View style={styles.divider} />

            <TouchableOpacity
                style={[styles.drawerItem, isHome && styles.drawerItemActive]}
                onPress={() => {
                    props.navigation.closeDrawer();
                    router.push('/');
                }}
            >
                <Ionicons name="home-outline" size={22} color={isHome ? '#1877f2' : '#374151'} />
                <Text style={[styles.drawerItemText, isHome && styles.drawerItemTextActive]}>
                    Home Dashboard
                </Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={[styles.drawerItem, isProfile && styles.drawerItemActive]}
                onPress={() => {
                    props.navigation.closeDrawer();
                    router.push('/profile');
                }}
            >
                <Ionicons name="people-outline" size={22} color={isProfile ? '#1877f2' : '#374151'} />
                <Text style={[styles.drawerItemText, isProfile && styles.drawerItemTextActive]}>
                    My Profile
                </Text>
            </TouchableOpacity>

            {/* Spacer pushes logout to the bottom */}
            <View style={{ flex: 1 }} />

            <View style={styles.divider} />
            <TouchableOpacity
                style={styles.logoutItem}
                onPress={() => {
                    props.navigation.closeDrawer();
                    router.replace('/(auth)');
                }}
            >
                <Ionicons name="log-out-outline" size={22} color="#dc2626" />
                <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>
        </DrawerContentScrollView>
    );
}

export default function RootLayout() {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <Drawer
                drawerContent={(props) => <CustomDrawerContent {...props} />}
                screenOptions={{
                    headerShown: false,
                    drawerStyle: { width: '85%' },
                }}
            />
        </GestureHandlerRootView>
    );
}

const styles = StyleSheet.create({
    drawerHeader: {
        paddingHorizontal: 16,
        paddingTop: 16,
        paddingBottom: 12,
    },
    drawerTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#111827',
    },
    divider: {
        height: 1,
        backgroundColor: '#ffffffff',
        marginBottom: 8,
    },
    drawerItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 14,
        paddingHorizontal: 16,
        marginHorizontal: 8,
        marginVertical: 2,
        borderRadius: 10,
        gap: 12,
    },
    drawerItemActive: {
        backgroundColor: '#EDE9FE'
    },
    drawerItemText: {
        fontSize: 16,
        color: '#374151'
    },
    drawerItemTextActive: {
        color: '#1877f2',
        fontWeight: '600'
    },
    logoutItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 14,
        paddingHorizontal: 16,
        marginHorizontal: 8,
        marginBottom: 16,
        borderRadius: 10,
        gap: 12,

    },
    logoutText: {
        fontSize: 16,
        color: '#dc2626',
        fontWeight: '600',
    },
});