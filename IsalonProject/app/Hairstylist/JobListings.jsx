import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const JobListings = () => {
  return (
    <>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.pageTitle}>Job Listings</Text>
        <Text style={styles.subtitle}>
          Browse and apply to job opportunities
        </Text>
      </View>

      <ScrollView>
        {/* FILTER */}
        <View style={styles.filterContainer}>
          <View style={styles.filterInputWrapper}>
            <Icon name="location-on" size={22} color="#F3B43F" />
            <Text style={styles.filterPlaceholder}>
              Filter by location/area...
            </Text>
          </View>
        </View>

        {/* EMPTY STATE */}
        <View style={styles.emptyStateCard}>
          <Icon name="work-outline" size={60} color="#444" />
          <Text style={styles.emptyStateText}>
            No Jobs Available in Your Area
          </Text>
        </View>
      </ScrollView>
    </>
  );
};

export default JobListings;

const styles = StyleSheet.create({
  header: {
    padding: 20,
  },

  pageTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#333',
  },

  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },

  filterContainer: {
    paddingHorizontal: 20,
    marginTop: 10,
  },

  filterInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#EEE',
  },

  filterPlaceholder: {
    marginLeft: 12,
    fontSize: 15,
    color: '#999',
  },

  emptyStateCard: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    marginHorizontal: 20,
    marginTop: 40,
    paddingVertical: 60,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#EEE',
  },

  emptyStateText: {
    marginTop: 16,
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
});
