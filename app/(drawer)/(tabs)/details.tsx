import React, { useState } from 'react';
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { DrawerToggleButton } from '@react-navigation/drawer';

const INGREDIENTS = [
    '1 cup Fresh Avocado (sliced)',
    '1/2 cup Quinoa or Brown Rice (cooked)',
    '1/2 cup Cherry Tomatoes (halved)',
    '100g Grilled Chicken Breast or Tofu',
    '1 tbsp Olive Oil & Lemon juice dressing',
    'A pinch of Salt and Black Pepper',
];

const PREPARATION_STEPS = [
    'Prepare the base by placing the cooked quinoa or brown rice into a clean, presentation bowl.',
    'Arrange the sliced fresh avocado, halved cherry tomatoes, and grilled chicken breast evenly on top of the base.',
    'Drizzle the mixture with olive oil and fresh lemon juice dressing for a refreshing zest.',
    'Season with a pinch of salt and cracked black pepper according to your taste preferences.',
    'Serve immediately and enjoy your ultimate nutrient-dense post-workout meal!',
];

export default function DetailsScreen() {
    const [checkedIngredients, setCheckedIngredients] = useState<boolean[]>(
        Array(INGREDIENTS.length).fill(false)
    );

    const toggleIngredient = (index: number) => {
        const newChecked = [...checkedIngredients];
        newChecked[index] = !newChecked[index];
        setCheckedIngredients(newChecked);
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Top Header */}
            <View style={styles.header}>
                <DrawerToggleButton tintColor="#fff" />
                <Text style={styles.headerTitle}>News Feed - Fitness</Text>
                <View style={{ width: 36 }} />
            </View>

            {/* Back Button Bar */}
            <TouchableOpacity
                style={styles.backBar}
                activeOpacity={0.8}
                onPress={() => router.back()}
            >
                <Ionicons name="chevron-back" size={20} color="#fff" />
                <Text style={styles.backText}>Back Special Recipe</Text>
            </TouchableOpacity>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Main Recipe Info Card */}
                <View style={styles.card}>
                    <Text style={styles.recipeTitle}>
                        Premium Healthy Avocado{'\n'}& Quinoa Bowl 🍲
                    </Text>
                    <Text style={styles.recipeDescription}>
                        A perfect balance of healthy fats, complex carbohydrates, and lean protein designed to refuel your body.
                    </Text>
                </View>

                <View style={styles.statsRow}>
                    <View style={styles.statCard}>
                        <Ionicons name="time-outline" size={22} color="#1877f2" />
                        <Text style={styles.statValue}>15 Mins</Text>
                        <Text style={styles.statLabel}>PREP TIME</Text>
                    </View>
                    <View style={styles.statCard}>
                        <Ionicons name="flame-outline" size={22} color="#dc2626" />
                        <Text style={styles.statValue}>350 kcal</Text>
                        <Text style={styles.statLabel}>CALORIES</Text>
                    </View>
                    <View style={styles.statCard}>
                        <Ionicons name="shield-checkmark-outline" size={22} color="#16a34a" />
                        <Text style={styles.statValue}>High</Text>
                        <Text style={styles.statLabel}>PROTEIN</Text>
                    </View>
                </View>


                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>Ingredients Checklist</Text>
                    <Text style={styles.sectionSubtitle}>Tap ingredients to check off what you have:</Text>

                    {INGREDIENTS.map((ingredient, index) => (
                        <TouchableOpacity
                            key={index}
                            style={styles.ingredientItem}
                            activeOpacity={0.7}
                            onPress={() => toggleIngredient(index)}
                        >
                            <View style={[
                                styles.checkbox,
                                checkedIngredients[index] && styles.checkboxChecked
                            ]}>
                                {checkedIngredients[index] && (
                                    <Ionicons name="checkmark" size={14} color="#fff" />
                                )}
                            </View>
                            <Text style={[
                                styles.ingredientText,
                                checkedIngredients[index] && styles.ingredientTextChecked
                            ]}>
                                {ingredient}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>


                <View style={styles.card}>
                    <View style={styles.stepsHeader}>
                        <Text style={styles.sectionTitle}>Preparation Steps</Text>
                        <View style={styles.stepBadge}>
                            <Ionicons name="restaurant-outline" size={16} color="#16a34a" />
                        </View>
                    </View>

                    {PREPARATION_STEPS.map((step, index) => (
                        <View key={index} style={styles.stepItem}>
                            <View style={styles.stepNumberCircle}>
                                <Text style={styles.stepNumberText}>{index + 1}</Text>
                            </View>
                            <Text style={styles.stepText}>{step}</Text>
                        </View>
                    ))}
                </View>
            </ScrollView>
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
    backBar: {
        backgroundColor: '#1877f2',
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderTopWidth: 1,
        borderTopColor: 'rgba(255, 255, 255, 0.1)',
    },
    backText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
        marginLeft: 6,
    },
    scrollContent: {
        padding: 12,
        paddingBottom: 24,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    recipeTitle: {
        fontSize: 20,
        fontWeight: '800',
        color: '#111827',
        lineHeight: 28,
        marginBottom: 8,
    },
    recipeDescription: {
        fontSize: 14,
        color: '#4b5563',
        lineHeight: 20,
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
        gap: 8,
    },
    statCard: {
        flex: 1,
        backgroundColor: '#fff',
        borderRadius: 12,
        paddingVertical: 14,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    statValue: {
        fontSize: 15,
        fontWeight: '800',
        color: '#111827',
        marginTop: 6,
        marginBottom: 2,
    },
    statLabel: {
        fontSize: 10,
        color: '#9ca3af',
        fontWeight: '700',
    },
    sectionTitle: {
        fontSize: 17,
        fontWeight: '700',
        color: '#111827',
        marginBottom: 4,
    },
    sectionSubtitle: {
        fontSize: 12,
        color: '#6b7280',
        marginBottom: 16,
    },
    ingredientItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#f3f4f6',
    },
    checkbox: {
        width: 20,
        height: 20,
        borderWidth: 2,
        borderColor: '#9ca3af',
        borderRadius: 4,
        marginRight: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    checkboxChecked: {
        backgroundColor: '#1877f2',
        borderColor: '#1877f2',
    },
    ingredientText: {
        fontSize: 14,
        color: '#374151',
        flex: 1,
    },
    ingredientTextChecked: {
        textDecorationLine: 'line-through',
        color: '#9ca3af',
    },
    stepsHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    stepBadge: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: '#f0fdf4',
        alignItems: 'center',
        justifyContent: 'center',
    },
    stepItem: {
        flexDirection: 'row',
        marginBottom: 16,
    },
    stepNumberCircle: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: '#1877f2',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
        marginTop: 2,
    },
    stepNumberText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '700',
    },
    stepText: {
        fontSize: 14,
        color: '#374151',
        lineHeight: 20,
        flex: 1,
    },
});
