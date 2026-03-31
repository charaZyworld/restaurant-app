import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import { useState } from 'react';
import { router } from 'expo-router';

export default function DeliveryAddressScreen() {
    const [address, setAddress] = useState('');
    const [city, setCity] = useState('');
    const [zip, setZip] = useState('');
    const [phone, setPhone] = useState('');

    const verifyAddress = () => {
        if (!address || !city || !zip) {
            Alert.alert('Missing Info', 'Please fill address, city, and zip code');
            return;
        }
        // Fake verification for now - later we'll add real Google Places / address check
        Alert.alert('✅ Address Verified!', 'Delivery is available to this address.');
        router.back(); // go back to home for now
    };

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>Delivery Address</Text>
            <Text style={styles.subtitle}>We need this for delivery orders only</Text>

            <TextInput
                style={styles.input}
                placeholder="Street Address"
                value={address}
                onChangeText={setAddress}
            />

            <TextInput
                style={styles.input}
                placeholder="City"
                value={city}
                onChangeText={setCity}
            />

            <TextInput
                style={styles.input}
                placeholder="ZIP Code"
                value={zip}
                onChangeText={setZip}
                keyboardType="numeric"
                maxLength={5}
            />

            <TextInput
                style={styles.input}
                placeholder="Phone Number"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
            />

            <TouchableOpacity style={styles.button} onPress={verifyAddress}>
                <Text style={styles.buttonText}>Verify Address & Continue</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.skipButton}
                onPress={() => router.back()}
            >
                <Text style={styles.skipText}>Cancel</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#fff' },
    title: { fontSize: 26, fontWeight: 'bold', marginBottom: 8 },
    subtitle: { fontSize: 16, color: '#666', marginBottom: 30 },
    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        padding: 15,
        marginBottom: 15,
        borderRadius: 8,
        fontSize: 16
    },
    button: {
        backgroundColor: '#e63939',
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 10
    },
    buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
    skipButton: { marginTop: 20, alignItems: 'center' },
    skipText: { color: '#666', fontSize: 16 },
});