
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const INFO = [
    { label: 'SR-Code:', value: '15-96819' },
    { label: 'Full name:', value: 'Jason Cabalag Magsino' },
    { label: 'Account Status:', value: 'Enrolled' },
    { label: 'Course:', value: 'Bachelor of Science in Information Technology (BSIT)' },
    { label: 'Address:', value: 'Brgy. Reparo, Sitio Tampisaw Nasugbu Batangas' },
];

export default function AccountDetailsScreen() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.backBtn}
                    onPress={() => router.push('/(drawer)/profile')}
                >
                    <Ionicons name="chevron-back" size={18} color="#fff" />
                    <Text style={styles.backText}>Back Account Details</Text>
                </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} style={styles.scroll}>
                <Text style={styles.pageTitle}>Detailed Account Info</Text>

                {INFO.map((item, idx) => (
                    <View key={idx} style={styles.infoBlock}>
                        <Text style={styles.infoLabel}>{item.label}</Text>
                        <Text style={styles.infoValue}>{item.value}</Text>
                    </View>
                ))}

                <View style={{ flex: 1, minHeight: 80 }} />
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
        backgroundColor: '#1877f2',
        paddingTop: 48,
        paddingBottom: 14,
        paddingHorizontal: 16,
    },
    backBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    backText: {
        color: '#fff',
        fontSize: 15,
        fontWeight: '500',
    },
    scroll: {
        flex: 1,
        padding: 20,
    },
    pageTitle: {
        fontSize: 22,
        fontWeight: '700',
        color: '#1877f2',
        marginBottom: 24,
    },
    infoBlock: {
        marginBottom: 18,
    },
    infoLabel: {
        fontSize: 12,
        color: '#888',
        marginBottom: 2,
    },
    infoValue: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1a1a2e',
    },
    footer: {
        textAlign: 'center',
        fontSize: 11,
        color: '#aaa',
        marginTop: 80,
    },
});
