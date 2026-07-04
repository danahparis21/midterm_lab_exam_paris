import React, { useState } from 'react';
import {
    Image, SafeAreaView,
    StyleSheet, View, ScrollView, Text, TextInput,
    TouchableOpacity
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { DrawerToggleButton } from '@react-navigation/drawer';
import { Stack } from 'expo-router';




export default function Layout() {
    return (
        <Stack>
            {/* This renders your index.tsx file inside the Stack */}
            <Stack.Screen
                name="index"
                options={{
                    headerShown: false,
                }}
            />
        </Stack>
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f3f4f6'
    },
    header: {
        backgroundColor: '#4c00cfff',
        padding: 15,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    hamburgerIcon: {
        color: '#fff',
        fontSize: 24,
    },
    appTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#fff',
    },
    searchSection: {
        padding: 15,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#d8d8d8ff',
        borderRadius: 30,
        paddingHorizontal: 15,
    },
    searchIcon: {
        marginRight: 10,
    },
    searchInput: {
        flex: 1,
        paddingVertical: 10,
        fontSize: 15,
    },
    messageListHeader: {
        fontSize: 18,
        fontWeight: '700',
        marginTop: 10,
    },
    messageList: {
        flex: 1,
    },
    message: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#e5e7eb',
    },
    profileImage: {
        width: 50,
        height: 50,
        borderRadius: 25,
        marginRight: 15,
    },
    messageContent: {
        flex: 1,
    },
    messageHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    messageName: {
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 5,
    },
    messageTime: {
        fontSize: 12,
        color: '#6b7280',
    },
    messageText: {
        fontSize: 15,
        color: '#6b7280',
    },
});