import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { router } from 'expo-router';

export default function HomeScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>🍕 Italian Village Pizza</Text>
            <Text style={styles.subtitle}>Pickup • Delivery • Loyalty Points</Text>

            <TouchableOpacity
                style={styles.button}
                onPress={() => router.push('/auth')}
            >
                <Text style={styles.buttonText}>Sign Up / Login</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={[styles.button, { backgroundColor: '#1d3557', marginTop: 15 }]}
                onPress={() => router.push('/menu')}
            >
                <Text style={styles.buttonText}>View Full Menu</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 20,
    },
    title: { fontSize: 28, fontWeight: 'bold', marginBottom: 8 },
    subtitle: { fontSize: 18, color: '#666', marginBottom: 40, textAlign: 'center' },
    button: {
        backgroundColor: '#e63939',
        paddingVertical: 16,
        paddingHorizontal: 40,
        borderRadius: 10,
        width: '100%',
        alignItems: 'center',
    },
    buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});