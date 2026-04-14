import React, { useState, useEffect } from 'react';
import { 
  SafeAreaView, View, Text, ScrollView, StyleSheet, 
  TouchableOpacity, FlatList, Image, ActivityIndicator, Alert, useWindowDimensions 
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import { getAllShopsApi, updateShopStatusApi } from '../../API/adminAPI';
import { useAuth } from '../../context/AuthContext'

const SuperAdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('approvals');
  const [shops, setShops] = useState([]);
  const [loading, setLoading] = useState(true);
  const { width } = useWindowDimensions();
  const isMobile = width < 768;
  const router = useRouter();
  const { logout } = useAuth();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const data = await getAllShopsApi("admin-token");
      setShops(data);
    } catch (err) {
      Alert.alert("Error", "Could not fetch platform data.");
    } finally {
      setLoading(false);
    }
  };



  const handleStatusUpdate = async (id, status) => {
    try {
      await updateShopStatusApi(id, status, "admin-token");
      Alert.alert("Success", `Shop has been ${status.toLowerCase()}`);
      setShops(prev => prev.map(s => s.id === id ? { ...s, status } : s));
    } catch (err) {
      Alert.alert("Error", "Action failed.");
    }
  };

  // --- SUB-VIEWS ---

  const ApprovalsView = () => (
    <FlatList
      data={shops.filter(s => s.status === 'PENDING')}
      keyExtractor={item => item.id.toString()}
      renderItem={renderApprovalCard}
      contentContainerStyle={styles.listPadding}
      ListEmptyComponent={<Text style={styles.emptyText}>No pending shops found.</Text>}
    />
  );

  const UserDirectoryView = () => (
    <View style={styles.placeholderView}>
      <Icon name="people-outline" size={60} color="#CCC" />
      <Text style={styles.placeholderText}>User Management coming soon...</Text>
    </View>
  );

  const AnalyticsView = () => (
    <ScrollView contentContainerStyle={styles.scrollPadding}>
      <View style={styles.revenueCard}>
        <Text style={styles.revLabel}>Total Platform Revenue</Text>
        <Text style={styles.revValue}>₹0</Text>
        <Text style={styles.revSub}>+12% from last month</Text>
      </View>
      <View style={styles.statRow}>
        <View style={[styles.statBox, { borderLeftColor: '#4CAF50' }]}><Text style={styles.sLabel}>Stylists</Text><Text style={styles.sVal}>10</Text></View>
        <View style={[styles.statBox, { borderLeftColor: '#2196F3' }]}><Text style={styles.sLabel}>Bookings</Text><Text style={styles.sVal}>100</Text></View>
      </View>
    </ScrollView>
  );

  const renderApprovalCard = ({ item }) => (
    <View style={styles.shopCard}>
      <View style={styles.cardHeader}>
        <View style={styles.logoBox}><Image source={{ uri: item.logo }} style={styles.logo} /></View>
        <View style={styles.shopInfo}>
          <Text style={styles.shopName}>{item.shopName}</Text>
          <Text style={styles.ownerName}>Owner: {item.owner}</Text>
        </View>
        {!isMobile && <Text style={styles.dateText}>{item.date}</Text>}
      </View>
      <View style={styles.cardActions}>
        <TouchableOpacity style={[styles.actionBtn, styles.rejectBtn]} onPress={() => handleStatusUpdate(item.id, 'REJECTED')}>
          <Text style={styles.rejectText}>Reject</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionBtn, styles.approveBtn]} onPress={() => handleStatusUpdate(item.id, 'APPROVED')}>
          <Text style={styles.approveText}>Approve Shop</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const handleLogout = async () => {
  try {
    // 1. Clear state and AsyncStorage via the Context
    await logout(); 
    
    // 2. Navigation will be handled automatically by _layout.jsx, 
   
    router.replace('/Login_Registration/LoginScreen');
  } catch (error) {
    console.error("Logout failed", error);
  }
};

  if (loading) return <ActivityIndicator size="large" color="#F3CF8D" style={styles.loader} />;

  return (
    <SafeAreaView style={styles.container}>
      {isMobile && (
        <View style={styles.mobileTopBar}>
          <Icon name="admin-panel-settings" size={24} color="#333" />
          <Text style={styles.mobileTitle}>iSalon SuperAdmin</Text>
        </View>
      )}

      <View style={styles.mainLayout}>
        {/* UPDATED SIDEBAR WITH NEW TABS */}
        {!isMobile && (
          <View style={styles.sidebar}>
            <View style={styles.brandSection}>
              <View style={styles.brandIcon}><Icon name="security" size={24} color="#333" /></View>
              <Text style={styles.brandName}>iSalon Admin</Text>
            </View>

            <View style={styles.menuGroup}>
              <MenuTab id="approvals" title="Onboarding" icon="verified-user" activeTab={activeTab} setTab={setActiveTab} />
              <MenuTab id="users" title="Users" icon="people" activeTab={activeTab} setTab={setActiveTab} />
              <MenuTab id="salons" title="Salons" icon="store" activeTab={activeTab} setTab={setActiveTab} />
              <MenuTab id="analytics" title="Analytics" icon="analytics" activeTab={activeTab} setTab={setActiveTab} />
              <MenuTab id="settings" title="Settings" icon="settings" activeTab={activeTab} setTab={setActiveTab} />
            </View>

            <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
              <Icon name="logout" size={20} color="#FFF" />
              <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* MAIN CONTENT AREA */}
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</Text>
            <Text style={styles.subtitle}>Super Admin Panel • Platform Management</Text>
          </View>

          {activeTab === 'approvals' && <ApprovalsView />}
          {activeTab === 'users' && <UserDirectoryView />}
          {activeTab === 'analytics' && <AnalyticsView />}
        </View>
      </View>
    </SafeAreaView>
  );
};

// Helper component for Sidebar items
const MenuTab = ({ id, title, icon, activeTab, setTab }) => (
  <TouchableOpacity 
    style={[styles.menuItem, activeTab === id && styles.menuItemActive]} 
    onPress={() => setTab(id)}
  >
    <Icon name={icon} size={20} color={activeTab === id ? '#1A1A1A' : '#666'} />
    <Text style={[styles.menuText, activeTab === id && styles.menuTextActive]}>{title}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  loader: { flex: 1, justifyContent: 'center' },
  mainLayout: { flex: 1, flexDirection: 'row' },
  sidebar: { width: 260, backgroundColor: '#FFF', borderRightWidth: 1, borderColor: '#EEE', padding: 20 },
  brandSection: { flexDirection: 'row', alignItems: 'center', marginBottom: 40, gap: 10 },
  brandIcon: { backgroundColor: '#F3CF8D', padding: 8, borderRadius: 10 },
  brandName: { fontSize: 20, fontWeight: '800', color: '#1A1A1A' },
  menuGroup: { flex: 1 },
  menuItem: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 12, marginBottom: 8, gap: 12 },
  menuItemActive: { backgroundColor: '#F3CF8D' },
  menuText: { fontSize: 15, color: '#666', fontWeight: '500' },
  menuTextActive: { color: '#1A1A1A', fontWeight: '700' },
  logoutBtn: { backgroundColor: '#1A1A1A', flexDirection: 'row', padding: 14, borderRadius: 12, justifyContent: 'center', alignItems: 'center', gap: 10 },
  logoutText: { color: '#F3CF8D', fontWeight: 'bold' },
  content: { flex: 1, padding: 25 },
  header: { marginBottom: 30 },
  title: { fontSize: 26, fontWeight: '900', color: '#1A1A1A' },
  subtitle: { color: '#777', marginTop: 5 },
  mobileTopBar: { backgroundColor: '#FFF', padding: 15, flexDirection: 'row', alignItems: 'center', gap: 10, borderBottomWidth: 1, borderColor: '#EEE' },
  mobileTitle: { fontWeight: 'bold', fontSize: 16 },
  shopCard: { backgroundColor: '#FFF', borderRadius: 20, padding: 20, marginBottom: 16, elevation: 3, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 15 },
  logoBox: { width: 50, height: 50, borderRadius: 12, backgroundColor: '#F5F5F5', overflow: 'hidden' },
  logo: { width: '100%', height: '100%' },
  shopInfo: { flex: 1 },
  shopName: { fontSize: 17, fontWeight: 'bold', color: '#1A1A1A' },
  ownerName: { color: '#666', fontSize: 13, marginTop: 2 },
  dateText: { color: '#BBB', fontSize: 12 },
  cardActions: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 20, gap: 12 },
  actionBtn: { paddingVertical: 10, paddingHorizontal: 20, borderRadius: 10, minWidth: 100, alignItems: 'center' },
  approveBtn: { backgroundColor: '#1A1A1A' },
  rejectBtn: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#EEE' },
  approveText: { color: '#F3CF8D', fontWeight: 'bold' },
  rejectText: { color: '#666', fontWeight: '600' },
  listPadding: { paddingBottom: 50 },
  emptyText: { textAlign: 'center', marginTop: 40, color: '#999' },
  placeholderView: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  placeholderText: { marginTop: 15, color: '#999', fontSize: 16 },
  revenueCard: { backgroundColor: '#1A1A1A', padding: 25, borderRadius: 20, marginBottom: 20 },
  revLabel: { color: '#F3CF8D', fontSize: 14, fontWeight: '600' },
  revValue: { color: '#FFF', fontSize: 32, fontWeight: '900', marginVertical: 8 },
  revSub: { color: '#4CAF50', fontSize: 12 },
  statRow: { flexDirection: 'row', gap: 15 },
  statBox: { flex: 1, backgroundColor: '#FFF', padding: 20, borderRadius: 16, borderLeftWidth: 5 },
  sLabel: { fontSize: 12, color: '#999' },
  sVal: { fontSize: 24, fontWeight: 'bold', color: '#333', marginTop: 5 }
});

export default SuperAdminDashboard;