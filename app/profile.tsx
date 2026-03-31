import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { router } from 'expo-router';
import { View, Text,TouchableOpacity, StyleSheet } from 'react-native'
export default function ProfileScreen() {
    const [profile, setProfile] = useState<any>(null);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return;

        const { data } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', user.id)
            .single();

        setProfile(data || { loyalty_points: 0, preferred_customer: false });
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>My Profile</Text>
            <Text style={styles.points}>Loyalty Points: {profile?.loyalty_points || 0}</Text>
            <Text style={styles.status}>
                Preferred Customer: {profile?.preferred_customer ? '✅ Yes' : 'No (need 10+ orders)'}
            </Text>

            <Text style={styles.info}>1 point earned per $1 spent</Text>

            <TouchableOpacity style={styles.button} onPress={() => router.back()}>
                <Text style={styles.buttonText}>Back</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#fff' },
    title: { fontSize: 26, fontWeight: 'bold', marginBottom: 20 },
    points: { fontSize: 22, marginBottom: 10 },
    status: { fontSize: 18, marginBottom: 20 },
    info: { fontSize: 16, color: '#666', marginBottom: 30 },
    button: { backgroundColor: '#e63939', padding: 15, borderRadius: 8, alignItems: 'center' },
    buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});