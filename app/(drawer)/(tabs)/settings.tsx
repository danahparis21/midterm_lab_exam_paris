import React, { useState } from 'react';
import {
    SafeAreaView,
    View,
    Text,
    StyleSheet,
    Switch,
    TouchableOpacity,
    ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { DrawerToggleButton } from '@react-navigation/drawer';

export default function SettingsScreen() {
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [isNotificationsEnabled, setIsNotificationsEnabled] = useState(true);

    // Dynamic theme colors
    const theme = {
        background: isDarkMode ? '#121212' : '#e9ebee',
        cardBackground: isDarkMode ? '#1e1e1e' : '#ffffff',
        textColor: isDarkMode ? '#ffffff' : '#111827',
        subTextColor: isDarkMode ? '#9ca3af' : '#6b7280',
        borderColor: isDarkMode ? '#2d2d2d' : '#f3f4f6',
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>

            <View style={styles.header}>
                <DrawerToggleButton tintColor="#fff" />
                <Text style={styles.headerTitle}>News Feed - Fitness</Text>
                <View style={{ width: 36 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>

                <Text style={[styles.sectionTitle, { color: theme.subTextColor }]}>
                    APP PREFERENCES
                </Text>

                <View style={[styles.card, { backgroundColor: theme.cardBackground }]}>
                    {/*  Dark Mode */}
                    <View style={[styles.row, { borderBottomColor: theme.borderColor }]}>
                        <View style={styles.rowLeft}>
                            <View style={[styles.iconContainer, { backgroundColor: '#1f2937' }]}>
                                <Ionicons name="moon" size={18} color="#fff" />
                            </View>
                            <Text style={[styles.rowText, { color: theme.textColor }]}>Dark Mode</Text>
                        </View>
                        <Switch
                            value={isDarkMode}
                            onValueChange={(val) => setIsDarkMode(val)}
                            trackColor={{ false: '#767577', true: '#1877f2' }}
                            thumbColor={isDarkMode ? '#ffffff' : '#f4f3f4'}
                        />
                    </View>


                    <View style={styles.row}>
                        <View style={styles.rowLeft}>
                            <View style={[styles.iconContainer, { backgroundColor: '#f97316' }]}>
                                <Ionicons name="notifications" size={18} color="#fff" />
                            </View>
                            <Text style={[styles.rowText, { color: theme.textColor }]}>Push Notifications</Text>
                        </View>
                        <Switch
                            value={isNotificationsEnabled}
                            onValueChange={(val) => setIsNotificationsEnabled(val)}
                            trackColor={{ false: '#767577', true: '#1877f2' }}
                            thumbColor={isNotificationsEnabled ? '#ffffff' : '#f4f3f4'}
                        />
                    </View>
                </View>

                {/* Section: SYSTEM & SUPPORT */}
                <Text style={[styles.sectionTitle, { color: theme.subTextColor }]}>
                    SYSTEM & SUPPORT
                </Text>

                <View style={[styles.card, { backgroundColor: theme.cardBackground }]}>
                    {/* Row 1: Language */}
                    <TouchableOpacity
                        style={[styles.row, { borderBottomColor: theme.borderColor }]}
                        activeOpacity={0.7}
                    >
                        <View style={styles.rowLeft}>
                            <View style={[styles.iconContainer, { backgroundColor: '#22c55e' }]}>
                                <Ionicons name="globe" size={18} color="#fff" />
                            </View>
                            <Text style={[styles.rowText, { color: theme.textColor }]}>Language</Text>
                        </View>
                        <View style={styles.rowRight}>
                            <Text style={[styles.rightValueText, { color: theme.subTextColor }]}>English</Text>
                            <Ionicons name="chevron-forward" size={18} color={theme.subTextColor} />
                        </View>
                    </TouchableOpacity>

                    {/* Row 2: Help & Feedback */}
                    <TouchableOpacity
                        style={styles.row}
                        activeOpacity={0.7}
                    >
                        <View style={styles.rowLeft}>
                            <View style={[styles.iconContainer, { backgroundColor: '#3b82f6' }]}>
                                <Ionicons name="help-circle" size={18} color="#fff" />
                            </View>
                            <Text style={[styles.rowText, { color: theme.textColor }]}>Help & Feedback</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={18} color={theme.subTextColor} />
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f9f9f9',
    },
    header: {
        backgroundColor: '#1877f2',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 8,
        paddingVertical: 10,
    },
    headerTitle: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '700',
    },
    scrollContent: {
        paddingTop: 16,
        paddingHorizontal: 16,
    },
    sectionTitle: {
        fontSize: 12,
        fontWeight: '700',
        marginBottom: 8,
        marginLeft: 4,
        letterSpacing: 0.5,
    },
    card: {
        borderRadius: 12,
        marginBottom: 20,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 2,
        elevation: 2,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 14,
        paddingHorizontal: 16,
        borderBottomWidth: 1,
    },
    rowLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconContainer: {
        width: 32,
        height: 32,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    rowText: {
        fontSize: 15,
        fontWeight: '500',
    },
    rowRight: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    rightValueText: {
        fontSize: 14,
        marginRight: 4,
    },
});
