import { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import JobListings from './JobListings';
import MyApplications from './MyApplications';
import Support from './Support';
import LoginScreen from '../Login_Registration/LoginScreen';
import ProfileSettings from './ProfileSettings';
import { useRouter } from 'expo-router'; // Change from React Navigation to Expo Router
import { useAuth } from '../../context/AuthContext'

const HairstylistDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const { width } = useWindowDimensions();
  const isMobile = width < 768;
  const isTablet = width >= 768 && width < 1024;
  const isLargeScreen = width >= 1024;
  const { logout } = useAuth();
  
  // Use Expo Router instead of React Navigation
  const router = useRouter();

  const userData = {
    name: 'Dhanshree Mahadev Kharat',
    email: 'dhamik1916@gmail.com',
  };

  const sidebarTabs = [
    { id: 'dashboard', title: 'Overview', icon: 'home' },
    { id: 'jobs', title: 'Job Listings', icon: 'work' },
    { id: 'applications', title: 'My Applications', icon: 'description' },
    { id: 'support', title: 'Support', icon: 'help' },
    { id: 'profile', title: 'Profile Settings', icon: 'settings' },
  ];

  const statsData = [
    { 
      title: 'Total Applications', 
      value: '0', 
      icon: 'list-alt',
      iconBg: '#4A6572'
    },
    { 
      title: 'Pending Review', 
      value: '0', 
      icon: 'hourglass-empty',
      iconBg: '#FFA000'
    },
    { 
      title: 'Accepted Jobs', 
      value: '0', 
      icon: 'check-circle',
      iconBg: '#4CAF50'
    },
    { 
      title: 'Total Earnings', 
      value: '₹0', 
      icon: 'attach-money',
      iconBg: '#2196F3'
    },
  ];

  const jobCards = [
    {
      title: 'Active Job Openings',
      value: '0',
      icon: 'work-outline',
      iconBg: '#4A6572',
      subtitle: 'No jobs available at the moment'
    },
    {
      title: 'Total Earnings',
      value: '₹0',
      icon: 'trending-up',
      iconBg: '#4CAF50',
      subtitle: 'No earnings recorded yet'
    }
  ];

  const [sidebarVisible, setSidebarVisible] = useState(!isMobile);
  
  const toggleSidebar = () => {
    setSidebarVisible(!sidebarVisible);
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

  
  
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F5F5" />

      {isMobile && (
        <View style={styles.mobileHeader}>
          <TouchableOpacity onPress={toggleSidebar} style={styles.menuButton}>
            <Icon name="menu" size={24} color="#333" />
          </TouchableOpacity>
          <View style={styles.mobileHeaderContent}>
            <Text style={styles.mobileHeaderTitle}>iSalon</Text>
            <Text style={styles.mobileHeaderRole}>Hairstylist</Text>
          </View>
        </View>
      )}

      <View style={styles.mainLayout}>
        {/* ================= SIDEBAR ================= */}
        {(sidebarVisible || !isMobile) && (
          <View style={[
            styles.sidebar, 
            isMobile && styles.sidebarMobile,
            isTablet && styles.sidebarTablet
          ]}>
            {isMobile && (
              <TouchableOpacity onPress={toggleSidebar} style={styles.closeSidebarButton}>
                <Icon name="close" size={24} color="#333" />
              </TouchableOpacity>
            )}
            
            <View style={[styles.sidebarHeader, isMobile && styles.sidebarHeaderMobile]}>
              <View style={styles.logoRow}>
                <View style={[styles.iconWrapper, isMobile && styles.iconWrapperMobile]}>
                  <Icon name="content-cut" size={isMobile ? 18 : 22} color="#333" />
                </View>
                {!isMobile && (
                  <View>
                    <Text style={[styles.isalonText, isTablet && styles.isalonTextTablet]}>iSalon</Text>
                    <Text style={[styles.roleText, isTablet && styles.roleTextTablet]}>Hairstylist</Text>
                  </View>
                )}
              </View>
            </View>

            <ScrollView style={isMobile && styles.sidebarScrollMobile}>
              {sidebarTabs.map(item => {
                const isActive = activeTab === item.id;

                return (
                  <TouchableOpacity
                    key={item.id}
                    style={[
                      styles.sidebarMenuItem,
                      isMobile && styles.sidebarMenuItemMobile,
                      isTablet && styles.sidebarMenuItemTablet,
                      isActive && styles.activeMenuItem,
                    ]}
                    onPress={() => {
                      setActiveTab(item.id);
                      if (isMobile) setSidebarVisible(false);
                    }}
                  >
                    <View
                      style={[
                        styles.menuIconWrapper,
                        isMobile && styles.menuIconWrapperMobile,
                        isActive && styles.activeIconWrapper,
                      ]}
                    >
                      <Icon
                        name={item.icon}
                        size={isMobile ? 20 : 22}
                        color={isActive ? '#333' : '#666'}
                      />
                    </View>

                    <Text
                      style={[
                        styles.sidebarMenuItemText,
                        isMobile && styles.sidebarMenuItemTextMobile,
                        isTablet && styles.sidebarMenuItemTextTablet,
                        isActive && styles.activeMenuText,
                      ]}
                    >
                      {item.title}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            <View style={[styles.sidebarFooter, isMobile && styles.sidebarFooterMobile]}>
              <View style={styles.profileSection}>
                <Text style={[
                  styles.sidebarUserName,
                  isMobile && styles.sidebarUserNameMobile,
                  isTablet && styles.sidebarUserNameTablet
                ]}>
                  {userData.name}
                </Text>
                <Text style={[
                  styles.sidebarUserEmail,
                  isMobile && styles.sidebarUserEmailMobile,
                  isTablet && styles.sidebarUserEmailTablet
                ]}>
                  {userData.email}
                </Text>
              </View>

              <TouchableOpacity 
                style={[
                  styles.exitButton,
                  isMobile && styles.exitButtonMobile
                ]}
                onPress={handleLogout}
              >
                <Icon name="logout" size={isMobile ? 18 : 20} color="#FFF" />
                <Text style={[
                  styles.exitText,
                  isMobile && styles.exitTextMobile
                ]}>
                  Logout
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* ================= CONTENT ================= */}
        <View style={[
          styles.contentArea,
          isMobile && !sidebarVisible && styles.contentAreaFull
        ]}>
          {activeTab === 'dashboard' && (
            <>
              <View style={[styles.header, isMobile && styles.headerMobile]}>
                <Text style={[
                  styles.welcomeText,
                  isMobile && styles.welcomeTextMobile,
                  isTablet && styles.welcomeTextTablet
                ]}>
                  Welcome, {userData.name}
                </Text>
                <Text style={[
                  styles.subtitle,
                  isMobile && styles.subtitleMobile,
                  isTablet && styles.subtitleTablet
                ]}>
                  Find and apply for new opportunities
                </Text>
              </View>

              <ScrollView showsVerticalScrollIndicator={!isMobile}>
                {/* ===== STATS CARDS ===== */}
                <View style={[
                  styles.statsContainer,
                  isMobile && styles.statsContainerMobile,
                  isTablet && styles.statsContainerTablet
                ]}>
                  {statsData.map((item, index) => (
                    <View key={index} style={[
                      styles.statCard,
                      isMobile && styles.statCardMobile,
                      isTablet && styles.statCardTablet
                    ]}>
                      <View style={[
                        styles.statIconContainer, 
                        { backgroundColor: `${item.iconBg}20` },
                        isMobile && styles.statIconContainerMobile
                      ]}>
                        <Icon name={item.icon} size={isMobile ? 20 : 24} color={item.iconBg} />
                      </View>
                      <View style={[
                        styles.statContent,
                        isMobile && styles.statContentMobile
                      ]}>
                        <Text style={[
                          styles.statTitle,
                          isMobile && styles.statTitleMobile,
                          isTablet && styles.statTitleTablet
                        ]}>
                          {item.title}
                        </Text>
                        <Text style={[
                          styles.statValue,
                          isMobile && styles.statValueMobile,
                          isTablet && styles.statValueTablet
                        ]}>
                          {item.value}
                        </Text>
                      </View>
                    </View>
                  ))}
                </View>

                {/* ===== EMPLOYMENT CARD - UPDATED ===== */}
                <View style={[
                  styles.employmentCard,
                  isMobile && styles.employmentCardMobile,
                  isTablet && styles.employmentCardTablet
                ]}>
                  <View style={styles.employmentCardContent}>
                    {/* Icon above the title */}
                    <View style={[
                      styles.employmentIconContainer, 
                      { backgroundColor: '#33333320' },
                      isMobile && styles.employmentIconContainerMobile
                    ]}>
                      <Icon name="work-off" size={isMobile ? 32 : 36} color="#333" />
                    </View>
                    
                    <View style={styles.employmentTextContainer}>
                      <Text style={[
                        styles.employmentTitle,
                        isMobile && styles.employmentTitleMobile,
                        isTablet && styles.employmentTitleTablet
                      ]}>
                        No Current Employment
                      </Text>
                      <Text style={[
                        styles.employmentText,
                        isMobile && styles.employmentTextMobile,
                        isTablet && styles.employmentTextTablet
                      ]}>
                        Browse job listings and apply to find opportunities
                      </Text>
                    </View>
                  </View>
                </View>

                {/* ===== JOB CARDS ===== */}
                <View style={[
                  styles.jobCardsContainer,
                  isMobile && styles.jobCardsContainerMobile,
                  isTablet && styles.jobCardsContainerTablet
                ]}>
                  {jobCards.map((item, index) => (
                    <View key={index} style={[
                      styles.jobCard,
                      isMobile && styles.jobCardMobile,
                      isTablet && styles.jobCardTablet
                    ]}>
                      <View style={styles.jobCardHeader}>
                        <View style={[
                          styles.jobCardIconContainer, 
                          { backgroundColor: `${item.iconBg}20` },
                          isMobile && styles.jobCardIconContainerMobile
                        ]}>
                          <Icon name={item.icon} size={isMobile ? 20 : 24} color={item.iconBg} />
                        </View>
                        <View style={styles.jobCardTextContent}>
                          <Text style={[
                            styles.jobCardTitle,
                            isMobile && styles.jobCardTitleMobile,
                            isTablet && styles.jobCardTitleTablet
                          ]}>
                            {item.title}
                          </Text>
                          <Text style={[
                            styles.jobCardValue, 
                            { color: item.iconBg },
                            isMobile && styles.jobCardValueMobile,
                            isTablet && styles.jobCardValueTablet
                          ]}>
                            {item.value}
                          </Text>
                        </View>
                      </View>
                      <Text style={[
                        styles.jobCardSubtitle,
                        isMobile && styles.jobCardSubtitleMobile,
                        isTablet && styles.jobCardSubtitleTablet
                      ]}>
                        {item.subtitle}
                      </Text>
                    </View>
                  ))}
                </View>
              </ScrollView>
            </>
          )}
          {activeTab === 'jobs' && <JobListings />}
          {activeTab === 'applications' && <MyApplications />}
          {activeTab === 'support' && <Support />}
          {activeTab === 'profile' && <ProfileSettings />}
        </View>
      </View>
    </SafeAreaView>
  );
};

export default HairstylistDashboard;

const styles = StyleSheet.create({
  // ... keep all your existing styles exactly as they are ...
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  mainLayout: {
    flex: 1,
    flexDirection: 'row',
  },
  // Mobile Header
  mobileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  menuButton: {
    padding: 8,
    marginRight: 12,
  },
  mobileHeaderContent: {
    flex: 1,
  },
  mobileHeaderTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  mobileHeaderRole: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  // Sidebar Styles
  sidebar: {
    width: 260,
    backgroundColor: '#FFF',
    borderRightWidth: 1,
    borderRightColor: '#EEE',
  },
  sidebarMobile: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    width: '85%',
    zIndex: 1000,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  sidebarTablet: {
    width: 220,
  },
  closeSidebarButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    padding: 8,
    zIndex: 1001,
  },
  sidebarHeader: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  sidebarHeaderMobile: {
    padding: 16,
    paddingTop: 40,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconWrapper: {
    backgroundColor: '#F3CF8D',
    padding: 10,
    borderRadius: 12,
  },
  iconWrapperMobile: {
    padding: 8,
    borderRadius: 10,
  },
  isalonText: {
    fontSize: 20,
    fontWeight: '600',
    marginLeft: 8,
  },
  isalonTextTablet: {
    fontSize: 18,
  },
  roleText: {
    fontSize: 13,
    color: '#666',
    marginLeft: 8,
    marginTop: 2,
  },
  roleTextTablet: {
    fontSize: 12,
  },
  sidebarScrollMobile: {
    flex: 1,
  },
  sidebarMenuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  sidebarMenuItemMobile: {
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  sidebarMenuItemTablet: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  activeMenuItem: {
    backgroundColor: '#FFF8E6',
  },
  menuIconWrapper: {
    padding: 8,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuIconWrapperMobile: {
    padding: 6,
    borderRadius: 8,
  },
  activeIconWrapper: {
    backgroundColor: '#F3CF8D',
  },
  sidebarMenuItemText: {
    marginLeft: 12,
    fontSize: 14,
    color: '#666',
  },
  sidebarMenuItemTextMobile: {
    fontSize: 15,
    marginLeft: 10,
  },
  sidebarMenuItemTextTablet: {
    fontSize: 13,
    marginLeft: 10,
  },
  activeMenuText: {
    fontWeight: 'bold',
    color: '#333',
  },
  sidebarFooter: {
    borderTopWidth: 1,
    borderTopColor: '#EEE',
    padding: 16,
  },
  sidebarFooterMobile: {
    padding: 14,
  },
  profileSection: {
    alignItems: 'center',
    marginBottom: 16,
  },
  sidebarUserName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  sidebarUserNameMobile: {
    fontSize: 15,
  },
  sidebarUserNameTablet: {
    fontSize: 14,
  },
  sidebarUserEmail: {
    fontSize: 12,
    color: '#666',
    marginTop: 6,
  },
  sidebarUserEmailMobile: {
    fontSize: 11,
  },
  sidebarUserEmailTablet: {
    fontSize: 11,
  },
  exitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FF5252',
    paddingVertical: 10,
    borderRadius: 6,
  },
  exitButtonMobile: {
    paddingVertical: 8,
  },
  exitText: {
    color: '#FFF',
    fontWeight: '600',
    marginLeft: 8,
  },
  exitTextMobile: {
    fontSize: 14,
    marginLeft: 6,
  },
  // Content Area
  contentArea: {
    flex: 1,
  },
  contentAreaFull: {
    width: '100%',
  },
  header: {
    padding: 20,
  },
  headerMobile: {
    padding: 16,
  },
  welcomeText: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  welcomeTextMobile: {
    fontSize: 20,
  },
  welcomeTextTablet: {
    fontSize: 21,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  subtitleMobile: {
    fontSize: 13,
  },
  subtitleTablet: {
    fontSize: 13,
  },
  // Stats Container
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    paddingVertical: 8,
    justifyContent: 'space-between',
  },
  statsContainerMobile: {
    flexDirection: 'column',
    paddingHorizontal: 12,
  },
  statsContainerTablet: {
    paddingHorizontal: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 20,
    marginHorizontal: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    minHeight: 140,
    alignItems: 'flex-start',
  },
  statCardMobile: {
    width: '100%',
    marginHorizontal: 0,
    marginVertical: 6,
    minHeight: 'auto',
    padding: 16,
  },
  statCardTablet: {
    padding: 18,
    minHeight: 130,
  },
  statIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statIconContainerMobile: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginBottom: 10,
  },
  statContent: {
    width: '100%',
  },
  statContentMobile: {
    width: '100%',
  },
  statTitle: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
    marginBottom: 8,
  },
  statTitleMobile: {
    fontSize: 13,
    marginBottom: 6,
  },
  statTitleTablet: {
    fontSize: 13,
    marginBottom: 8,
  },
  statValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  statValueMobile: {
    fontSize: 24,
  },
  statValueTablet: {
    fontSize: 26,
  },
  // Employment Card - UPDATED
  employmentCard: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    minHeight: 260,
    justifyContent: 'center',
  },
  employmentCardMobile: {
    marginHorizontal: 12,
    marginTop: 12,
    marginBottom: 12,
    minHeight: 220,
  },
  employmentCardTablet: {
    marginHorizontal: 12,
    minHeight: 240,
  },
  employmentCardContent: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
    flex: 1,
  },
  employmentIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  employmentIconContainerMobile: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginBottom: 16,
  },
  employmentTextContainer: {
    alignItems: 'center',
  },
  employmentTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
    textAlign: 'center',
  },
  employmentTitleMobile: {
    fontSize: 20,
  },
  employmentTitleTablet: {
    fontSize: 21,
  },
  employmentText: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
    textAlign: 'center',
  },
  employmentTextMobile: {
    fontSize: 15,
    lineHeight: 22,
  },
  employmentTextTablet: {
    fontSize: 15,
    lineHeight: 23,
  },
  // Job Cards
  jobCardsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    paddingVertical: 16,
    justifyContent: 'space-between',
  },
  jobCardsContainerMobile: {
    flexDirection: 'column',
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  jobCardsContainerTablet: {
    paddingHorizontal: 12,
  },
  jobCard: {
    width: '48%',
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 20,
    marginVertical: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  jobCardMobile: {
    width: '100%',
    padding: 16,
    marginVertical: 6,
  },
  jobCardTablet: {
    width: '48%',
    padding: 16,
  },
  jobCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  jobCardIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  jobCardIconContainerMobile: {
    width: 45,
    height: 45,
    borderRadius: 22,
    marginRight: 10,
  },
  jobCardTextContent: {
    flex: 1,
  },
  jobCardTitle: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
    marginBottom: 4,
  },
  jobCardTitleMobile: {
    fontSize: 13,
  },
  jobCardTitleTablet: {
    fontSize: 13,
  },
  jobCardValue: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  jobCardValueMobile: {
    fontSize: 20,
  },
  jobCardValueTablet: {
    fontSize: 22,
  },
  jobCardSubtitle: {
    fontSize: 12,
    color: '#999',
    fontStyle: 'italic',
  },
  jobCardSubtitleMobile: {
    fontSize: 11,
  },
  jobCardSubtitleTablet: {
    fontSize: 11,
  },
});