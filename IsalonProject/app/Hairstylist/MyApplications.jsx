import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const MyApplications = () => {
  const [activeTab, setActiveTab] = useState('status'); // 'status' or 'notifications'

  return (
    <ScrollView style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Applications</Text>
        <Text style={styles.headerSubtitle}>
          Track your job application status and notifications
        </Text>
      </View>

      {/* Horizontal Navigation Tabs - No boxes */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity 
          style={styles.tab}
          onPress={() => setActiveTab('status')}
        >
          <Text style={[
            styles.tabText,
            activeTab === 'status' && styles.activeTabText
          ]}>
            Application Status
          </Text>
          {activeTab === 'status' && (
            <View style={styles.activeIndicator} />
          )}
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.tab}
          onPress={() => setActiveTab('notifications')}
        >
          <Text style={[
            styles.tabText,
            activeTab === 'notifications' && styles.activeTabText
          ]}>
            Notifications Received
          </Text>
          {activeTab === 'notifications' && (
            <View style={styles.activeIndicator} />
          )}
        </TouchableOpacity>
      </View>

      <View style={styles.divider} />

      {/* Content based on active tab */}
      {activeTab === 'status' ? (
        <>
          {/* Stats Cards Section (shown when Application Status is selected) */}
          <View style={styles.statsContainer}>
            {/* Total Applications Card */}
            <View style={styles.statCard}>
              <Text style={styles.statCardTitle}>Total Applications</Text>
              <Text style={styles.statCardValue}>0</Text>
            </View>

            {/* Accepted Card */}
            <View style={[styles.statCard, styles.acceptedCard]}>
              <Text style={styles.statCardTitle}>Accepted</Text>
              <Text style={styles.statCardValue}>0</Text>
            </View>

            {/* Pending Card */}
            <View style={[styles.statCard, styles.pendingCard]}>
              <Text style={styles.statCardTitle}>Pending</Text>
              <Text style={styles.statCardValue}>0</Text>
            </View>
          </View>

          {/* Full Width Empty State Card */}
          <View style={styles.emptyStateCard}>
            <Icon name="work-outline" size={40} color="#999" style={styles.bagIcon} />
            <Text style={styles.emptyStateTitle}>No applications yet</Text>
            <Text style={styles.emptyStateSubtitle}>Start applying to job listings</Text>
          </View>
        </>
      ) : (
        /* Notifications Content (when Notifications Received is selected) */
        <View style={styles.notificationCard}>
          <Icon name="notifications-none" size={48} color="#999" style={styles.notificationIcon} />
          <Text style={styles.notificationTitle}>No notifications yet</Text>
          <Text style={styles.notificationDescription}>
            You'll receive notifications when shop owners respond to your applications
          </Text>
        </View>
      )}
    </ScrollView>
  );
};

export default MyApplications;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    padding: 20,
    backgroundColor: '#FFF',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
    
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingBottom: 12,
    marginHorizontal: 8,
  },
  tabText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
   
  },
  activeTabText: {
    color: '#333',
    fontWeight: '600',
  },
  activeIndicator: {
    position: 'absolute',
    bottom: 0,
    height: 2,
    width: '100%',
    backgroundColor: '#F3CF8D',
    borderTopLeftRadius: 2,
    borderTopRightRadius: 2,
  },
  divider: {
    height: 1,
    backgroundColor: '#EEE',
    marginVertical: 8,
  },
  statsContainer: {
    padding: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    backgroundColor: '#F5F5F5',
  },
  statCard: {
    width: '31%',
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    alignItems: 'flex-start',
    justifyContent: 'center',
    minHeight: 120,
    borderWidth: 1,
    borderColor: '#c2bfbfff',
  },
  acceptedCard: {
    borderColor: '#4CAF50',
  },
  pendingCard: {
    borderColor: '#FFA000',
  },
  statCardTitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
    textAlign: 'center',
  },
  statCardValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
  },
  emptyStateCard: {
    backgroundColor: '#FFF',
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 16,
    borderRadius: 12,
    padding: 32,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  bagIcon: {
    marginBottom: 16,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyStateSubtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  notificationCard: {
    backgroundColor: '#FFF',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    padding: 32,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  notificationIcon: {
    marginBottom: 20,
  },
  notificationTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
    textAlign: 'center',
  },
  notificationDescription: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },
});