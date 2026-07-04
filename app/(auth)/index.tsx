import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function WelcomeScreen() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>Welcome to Fitness{"\n"}-Diet App</Text>

                <MaterialCommunityIcons
                    name="heart-pulse"
                    size={150}
                    color="#555"
                    style={styles.icon}
                />

                <TouchableOpacity
                    style={styles.button}
                    onPress={() => router.replace("/(drawer)/(tabs)/" as any)}
                >
                    <Text style={styles.buttonText}>Get Started</Text>
                </TouchableOpacity>
            </View>

            <Text style={styles.footer}>© 2026 Midterm Lab Exam. React Native</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f0f4f8",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 60,
    },
    content: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 32,
    },
    title: {
        fontSize: 28,
        fontWeight: "700",
        textAlign: "center",
        color: "#1a1a2e",
        lineHeight: 36,
    },
    icon: {
        marginVertical: 8,
    },
    button: {
        backgroundColor: "#1877f2",
        paddingVertical: 14,
        paddingHorizontal: 80,
        borderRadius: 30,

    },
    buttonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
        letterSpacing: 0.5,
    },
    footer: {
        fontSize: 11,
        color: "#aaa",
        textAlign: "center",
    },
});
