import React, { useState, useEffect } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View, useWindowDimensions, ActivityIndicator, FlatList } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import { getShopProfileApi } from '../../API/shopOwnerAPI';
import PendingRequest from './PendingRequest';
import { useAuth } from '../../context/AuthContext'

const ShopOwnerDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [shopData, setShopData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { width } = useWindowDimensions();
  const isMobile = width < 768;
  const router = useRouter();
  const { logout } = useAuth();
  

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    try {
      const data = await getShopProfileApi("token");
      setShopData(data);
    } catch (err) { console.log(err); }
    finally { setLoading(false); }
  };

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
  if (shopData?.status === "PENDING") return <PendingRequest />;

  // --- SUB-VIEWS ---

  const OverviewView = () => (
    <ScrollView showsVerticalScrollIndicator={false}>
      {/* Stats Cards */}
      <View style={[styles.statsRow, isMobile && styles.statsCol]}>
        {[
          { title: "Today's Jobs", value: shopData.stats.bookings, icon: 'event', bg: '#4CAF50' },
          { title: "Active Team", value: '5', icon: 'people', bg: '#2196F3' },
          { title: "Revenue", value: shopData.stats.revenue, icon: 'payments', bg: '#F3CF8D' },
        ].map((s, i) => (
          <View key={i} style={[styles.statCard, isMobile && styles.fullWidth]}>
            <View style={[styles.iconContainer, { backgroundColor: s.bg + '15' }]}><Icon name={s.icon} size={24} color={s.bg} /></View>
            <Text style={styles.statValue}>{s.value}</Text>
            <Text style={styles.statTitle}>{s.title}</Text>
          </View>
        ))}
      </View>

      {/* Stylist Action Card */}
      <View style={styles.actionCard}>
        <View style={{ flex: 1 }}>
          <Text style={styles.actionTitle}>New Stylist Requests</Text>
          <Text style={styles.actionSub}>You have {shopData.stats.requests} stylists waiting for approval.</Text>
        </View>
        <TouchableOpacity style={styles.actionBtn} onPress={() => setActiveTab('team')}>
          <Text style={styles.actionBtnText}>Review</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );

  const TeamView = () => (
    <View style={styles.innerContent}>
      <Text style={styles.sectionTitle}>Manage Stylists</Text>
      <View style={styles.placeholderCard}>
        <Icon name="person-search" size={40} color="#CCC" />
        <Text style={styles.placeholderText}>Stylist request list goes here...</Text>
      </View>
    </View>
  );
  

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.mainLayout}>
        {/* SIDEBAR */}
        {!isMobile && (
          <View style={styles.sidebar}>
            <View style={styles.sidebarBrand}>
                <View style={styles.brandIcon}><Icon name="content-cut" size={20} color="#333" /></View>
                <Text style={styles.logoText}>iSalon</Text>
            </View>
            
            <View style={styles.navGroup}>
              <NavTab id="overview" title="Overview" icon="dashboard" activeTab={activeTab} setTab={setActiveTab} />
              <NavTab id="bookings" title="Bookings" icon="event-note" activeTab={activeTab} setTab={setActiveTab} />
              <NavTab id="team" title="Team Members" icon="groups" activeTab={activeTab} setTab={setActiveTab} />
              <NavTab id="services" title="Services" icon="list-alt" activeTab={activeTab} setTab={setActiveTab} />
            </View>

            <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
                <Icon name="logout" size={20} color="#FFF" />
                <Text style={styles.logoutText} >Logout</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.welcomeText}>Welcome, {shopData.name.split(' ')[0]}</Text>
            <Text style={styles.shopName}>{shopData.shopName} • <Text style={{color: '#4CAF50'}}>Online</Text></Text>
          </View>

          {activeTab === 'overview' && <OverviewView />}
          {activeTab === 'team' && <TeamView />}
          {activeTab === 'bookings' && <Text>Bookings View</Text>}
        </View>
      </View>
    </SafeAreaView>
  );
};

// Helper Nav Component
const NavTab = ({ id, title, icon, activeTab, setTab }) => (
    <TouchableOpacity 
      style={[styles.sidebarItem, activeTab === id && styles.sidebarItemActive]} 
      onPress={() => setTab(id)}
    >
        <Icon name={icon} size={22} color={activeTab === id ? '#1A1A1A' : '#666'} />
        <Text style={[styles.navText, activeTab === id && styles.navTextActive]}>{title}</Text>
    </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  loader: { flex: 1, justifyContent: 'center' },
  mainLayout: { flex: 1, flexDirection: 'row' },
  
  // Sidebar
  sidebar: { width: 260, backgroundColor: '#FFF', padding: 20, borderRightWidth: 1, borderColor: '#EEE' },
  sidebarBrand: { flexDirection: 'row', alignItems: 'center', marginBottom: 40, gap: 10 },
  brandIcon: { backgroundColor: '#F3CF8D', padding: 8, borderRadius: 10 },
  logoText: { fontSize: 22, fontWeight: '900', color: '#1A1A1A' },
  navGroup: { flex: 1 },
  sidebarItem: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 12, marginBottom: 8, gap: 12 },
  sidebarItemActive: { backgroundColor: '#F3CF8D' },
  navText: { color: '#666', fontWeight: '500' },
  navTextActive: { color: '#1A1A1A', fontWeight: '700' },

  // Content
  content: { flex: 1, padding: 25 },
  header: { marginBottom: 30 },
  welcomeText: { fontSize: 26, fontWeight: '800', color: '#1A1A1A' },
  shopName: { color: '#666', fontSize: 14, marginTop: 4 },
  
  // Stats
  statsRow: { flexDirection: 'row', gap: 15 },
  statsCol: { flexDirection: 'column' },
  statCard: { flex: 1, backgroundColor: '#FFF', padding: 20, borderRadius: 18, elevation: 3, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10 },
  fullWidth: { width: '100%' },
  iconContainer: { width: 48, height: 48, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginBottom: 15 },
  statValue: { fontSize: 24, fontWeight: '900', color: '#1A1A1A' },
  statTitle: { color: '#999', fontSize: 13, fontWeight: '500', marginTop: 2 },
  
  // Action Card
  actionCard: { backgroundColor: '#1A1A1A', padding: 25, borderRadius: 18, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20 },
  actionTitle: { color: '#F3CF8D', fontSize: 18, fontWeight: 'bold' },
  actionSub: { color: '#FFF', opacity: 0.7, marginTop: 4, fontSize: 13 },
  actionBtn: { backgroundColor: '#F3CF8D', paddingVertical: 12, paddingHorizontal: 20, borderRadius: 10 },
  actionBtnText: { fontWeight: '800', color: '#1A1A1A' },

  // Other UI
  logoutBtn: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 15, backgroundColor: '#FF5252', borderRadius: 12, justifyContent: 'center' },
  logoutText: { color: '#FFF', fontWeight: 'bold' },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 20 },
  placeholderCard: { flex: 1, minHeight: 200, backgroundColor: '#FFF', borderRadius: 18, borderStyle: 'dashed', borderWidth: 1, borderColor: '#CCC', justifyContent: 'center', alignItems: 'center' },
  placeholderText: { color: '#999', marginTop: 10 }
});

export default ShopOwnerDashboard;