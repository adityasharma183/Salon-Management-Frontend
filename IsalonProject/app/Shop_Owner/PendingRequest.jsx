import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';

const PendingRequest = () => {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.statusCard}>
          <View style={styles.iconCircle}>
            <Icon name="hourglass-top" size={50} color="#333" />
          </View>
          
          <Text style={styles.title}>Approval Pending</Text>
          <Text style={styles.description}>
            Your shop **"The Royal Grooming Co."** is currently being reviewed by our Super Admin.
          </Text>

          <View style={styles.divider} />

          <View style={styles.stepRow}>
            <Icon name="check-circle" size={22} color="#4CAF50" />
            <Text style={styles.stepText}>Registration Received</Text>
          </View>
          <View style={styles.stepRow}>
            <Icon name="radio-button-checked" size={22} color="#F3CF8D" />
            <Text style={styles.stepText}>Admin Verification (In Progress)</Text>
          </View>

          <TouchableOpacity 
            style={styles.logoutBtn} 
            onPress={() => router.replace('/Login_Registration/LoginScreen')}
          >
            <Text style={styles.logoutText}>Logout & Check Later</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  content: { flex: 1, justifyContent: 'center', padding: 20 },
  statusCard: { backgroundColor: '#FFF', borderRadius: 24, padding: 30, alignItems: 'center', elevation: 4, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10 },
  iconCircle: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#F3CF8D', justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
  title: { fontSize: 22, fontWeight: '800', color: '#1A1A1A', marginBottom: 10 },
  description: { textAlign: 'center', color: '#666', lineHeight: 22, marginBottom: 25 },
  divider: { height: 1, width: '100%', backgroundColor: '#EEE', marginBottom: 25 },
  stepRow: { flexDirection: 'row', alignItems: 'center', width: '100%', marginBottom: 15, gap: 12 },
  stepText: { fontSize: 15, color: '#333', fontWeight: '500' },
  logoutBtn: { marginTop: 20, width: '100%', padding: 15, borderRadius: 12, backgroundColor: '#1A1A1A', alignItems: 'center' },
  logoutText: { color: '#F3CF8D', fontWeight: 'bold' }
});

export default PendingRequest;