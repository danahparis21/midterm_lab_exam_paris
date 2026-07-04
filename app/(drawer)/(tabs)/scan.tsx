import React from 'react';
import { SafeAreaView, View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { DrawerToggleButton } from '@react-navigation/drawer';

export default function ScanScreen() {
    return (
        <SafeAreaView style={styles.container}>
            {/* drawer codedeee for all */}
            <View style={styles.header}>
                <DrawerToggleButton tintColor="#fff" />
                <Text style={styles.headerTitle}>News Feed - Fitness</Text>
                <View style={{ width: 36 }} />
            </View>


            <View style={styles.body}>

                <Ionicons name="scan-outline" size={60} color="#1877f2" />

                <Text style={styles.title}>Scan QR Code</Text>


                <View style={styles.scannerFrame} />


                <Text style={styles.instructionLabel}>Place QR code inside the frame</Text>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#e9ebee',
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
    body: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 24,
        gap: 16,
    },
    title: {
        fontSize: 20,
        fontWeight: '700',
        color: '#1a1a2e',
        marginBottom: 8,
    },
    scannerFrame: {
        width: 220,
        height: 220,
        borderWidth: 2,
        borderColor: '#1877f2',
        borderStyle: 'dashed',
        borderRadius: 16,
        backgroundColor: 'rgba(24, 119, 242, 0.03)',
        marginBottom: 8,
    },
    instructionLabel: {
        fontSize: 14,
        color: '#6b7280',
        fontWeight: '500',
    },
});
