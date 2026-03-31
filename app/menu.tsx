import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { router } from 'expo-router';

const categories = [
    "Neapolitan Pizza",
    "Sicilian Pizza",
    "Specialty Pizza",
    "Stromboli & Calzone",
    "Hot Subs",
    "Cold Subs",
    "Sandwiches",
    "Salads",
    "Dinners",
    "Side Orders",
    "Beverages"
];

export default function MenuScreen() {
    return (
        <ScrollView style={styles.container}>
            <Text style={styles.header}>🍕 Italian Village Pizza</Text>
            <Text style={styles.subheader}>Lebanon, PA • Pickup & Delivery</Text>

            <Text style={styles.title}>Menu Categories</Text>

            {categories.map((cat, index) => (
                <TouchableOpacity
                    key={index}
                    style={styles.categoryButton}
                    onPress={() => router.push(`/menu/${cat.toLowerCase().replace(/ /g, '-')}`)}
                >
                    <Text style={styles.categoryText}>{cat}</Text>
                </TouchableOpacity>
            ))}

            <TouchableOpacity
                style={styles.backButton}
                onPress={() => router.back()}
            >
                <Text style={styles.backText}>← Back to Home</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff', padding: 20 },
    header: { fontSize: 26, fontWeight: 'bold', textAlign: 'center', marginBottom: 4 },
    subheader: { fontSize: 16, color: '#666', textAlign: 'center', marginBottom: 30 },
    title: { fontSize: 20, fontWeight: 'bold', marginBottom: 15, color: '#e63939' },
    categoryButton: {
        backgroundColor: '#f8f8f8',
        padding: 18,
        marginBottom: 12,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#eee'
    },
    categoryText: { fontSize: 18, fontWeight: '600' },
    backButton: { marginTop: 20, alignItems: 'center' },
    backText: { fontSize: 16, color: '#e63939' }
});