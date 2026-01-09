import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { LogOut, Home, PieChart, Target, User } from 'lucide-react-native';

export default function Dashboard() {
    const { user, logout } = useAuth();

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.welcome}>Hello,</Text>
                    <Text style={styles.name}>{user?.email?.split('@')[0]}</Text>
                </View>
                <TouchableOpacity onPress={logout} style={styles.logoutBtn}>
                    <LogOut size={24} color="#ef4444" />
                </TouchableOpacity>
            </View>

            <View style={styles.content}>
                <View style={styles.statCard}>
                    <Text style={styles.statLabel}>Monthly Balance</Text>
                    <Text style={styles.statValue}>$0.00</Text>
                </View>
                <Text style={styles.placeholder}>Bank connection coming soon...</Text>
            </View>

            <View style={styles.tabBar}>
                <Home size={24} color="#6366f1" />
                <PieChart size={24} color="#94a3b8" />
                <Target size={24} color="#94a3b8" />
                <User size={24} color="#94a3b8" />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f8fafc' },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 25, marginTop: 10 },
    welcome: { fontSize: 16, color: '#64748b' },
    name: { fontSize: 24, fontWeight: 'bold', color: '#1e293b' },
    logoutBtn: { padding: 10, backgroundColor: '#fee2e2', borderRadius: 12 },
    content: { flex: 1, padding: 25 },
    statCard: { backgroundColor: '#6366f1', padding: 25, borderRadius: 24, shadowColor: '#6366f1', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.3, shadowRadius: 20, elevation: 10 },
    statLabel: { color: 'rgba(255,255,255,0.7)', fontSize: 14, marginBottom: 5 },
    statValue: { color: '#fff', fontSize: 32, fontWeight: 'bold' },
    placeholder: { marginTop: 40, textAlign: 'center', color: '#94a3b8', fontSize: 16 },
    tabBar: { flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 20, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#f1f5f9' }
});
