import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Modal,
  TextInput,
  TouchableWithoutFeedback,
  Keyboard,
  Dimensions,
  useWindowDimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const { height: windowHeight } = Dimensions.get('window');

const Support = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [showIssueTypeDropdown, setShowIssueTypeDropdown] = useState(false);
  const [selectedIssueType, setSelectedIssueType] = useState('Technical');
  
  const { width } = useWindowDimensions();
  const isMobile = width < 768; // Tablet breakpoint
  const isLargeScreen = width > 1024; // Laptop breakpoint
  
  const issueTypes = ['Technical', 'Account', 'Job Application', 'Payment', 'Other'];

  const handleCreateTicket = () => {
    setModalVisible(true);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
    setSubject('');
    setDescription('');
    setShowIssueTypeDropdown(false);
    Keyboard.dismiss();
  };

  const handleSubmit = () => {
    // Handle form submission here
    console.log('Issue Type:', selectedIssueType);
    console.log('Subject:', subject);
    console.log('Description:', description);
    handleCloseModal();
  };

  const handleIssueTypeSelect = (type) => {
    setSelectedIssueType(type);
    setShowIssueTypeDropdown(false);
  };

  return (
    <>
      <ScrollView style={styles.container}>
        {/* Header Section with Create Ticket Button */}
        <View style={[styles.headerContainer, isMobile && styles.headerContainerMobile]}>
          <View style={styles.header}>
            <Text style={[styles.headerTitle, isMobile && styles.headerTitleMobile]}>Support Tickets</Text>
            <Text style={[styles.headerSubtitle, isMobile && styles.headerSubtitleMobile]}>
              Get help from Superadmin
            </Text>
          </View>
          <TouchableOpacity 
            style={[styles.createButton, isMobile && styles.createButtonMobile]} 
            onPress={handleCreateTicket}
          >
            <Icon name="add" size={isMobile ? 18 : 20} color="#000" />
            <Text style={[styles.createButtonText, isMobile && styles.createButtonTextMobile]}>
              Create Ticket
            </Text>
          </TouchableOpacity>
        </View>

        {/* Support Info Section with Transparent Blue Background */}
        <View style={[styles.infoCard, isMobile && styles.infoCardMobile]}>
          <View style={styles.iconItem}>
            <View style={[styles.iconCircle, isMobile && styles.iconCircleMobile]}>
              <Icon name="info-outline" size={isMobile ? 18 : 22} color="#2563EB" />
            </View>
            <View style={styles.infoContent}>
              <Text style={[styles.infoText, isMobile && styles.infoTextMobile]}>
                All support tickets go directly to Superadmin
              </Text>
              <Text style={[styles.infoSubtext, isMobile && styles.infoSubtextMobile]}>
                You'll receive responses from the admin team
              </Text>
            </View>
          </View>
        </View>

        {/* No Support Tickets Card */}
        <View style={[styles.emptyStateCard, isMobile && styles.emptyStateCardMobile]}>
          <Icon 
            name="help-outline" 
            size={isMobile ? 36 : 48} 
            color="#999" 
            style={styles.helpIcon} 
          />
          <Text style={[styles.emptyStateTitle, isMobile && styles.emptyStateTitleMobile]}>
            No Support Tickets
          </Text>
          <Text style={[styles.emptyStateSubtitle, isMobile && styles.emptyStateSubtitleMobile]}>
            Create a ticket to get help from Superadmin
          </Text>
        </View>
      </ScrollView>

      {/* Create Ticket Modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={handleCloseModal}
      >
        <TouchableWithoutFeedback onPress={() => {
          setShowIssueTypeDropdown(false);
          Keyboard.dismiss();
        }}>
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback onPress={(e) => e.stopPropagation()}>
              <View style={[
                styles.modalContainer, 
                isMobile ? styles.modalContainerMobile : 
                isLargeScreen ? styles.modalContainerLarge : styles.modalContainerTablet
              ]}>
                {/* Modal Header */}
                <View style={[styles.modalHeader, isMobile && styles.modalHeaderMobile]}>
                  <Text style={[styles.modalTitle, isMobile && styles.modalTitleMobile]}>
                    Create Support Ticket
                  </Text>
                  <TouchableOpacity onPress={handleCloseModal} style={styles.closeButton}>
                    <Icon name="close" size={isMobile ? 20 : 24} color="#666" />
                  </TouchableOpacity>
                </View>

                <ScrollView 
                  style={styles.modalContent} 
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={isMobile && styles.modalContentMobile}
                >
                  {/* Issue Type Dropdown Section with relative positioning */}
                  <View style={styles.dropdownSection}>
                    <Text style={[styles.formLabel, isMobile && styles.formLabelMobile]}>
                      Issue Type
                    </Text>
                    <TouchableOpacity 
                      style={[styles.issueTypeContainer, isMobile && styles.issueTypeContainerMobile]}
                      onPress={() => setShowIssueTypeDropdown(!showIssueTypeDropdown)}
                    >
                      <Text style={[styles.issueTypeText, isMobile && styles.issueTypeTextMobile]}>
                        {selectedIssueType}
                      </Text>
                      <Icon 
                        name={showIssueTypeDropdown ? "keyboard-arrow-up" : "keyboard-arrow-down"} 
                        size={isMobile ? 20 : 24} 
                        color="#666" 
                      />
                    </TouchableOpacity>
                    
                    {/* Dropdown Menu - Absolutely positioned to overlap content */}
                    {showIssueTypeDropdown && (
                      <View style={[
                        styles.dropdownContainer,
                        isMobile && styles.dropdownContainerMobile
                      ]}>
                        {issueTypes.map((type, index) => (
                          <TouchableOpacity
                            key={index}
                            style={[
                              styles.dropdownItem,
                              selectedIssueType === type && styles.selectedDropdownItem,
                              isMobile && styles.dropdownItemMobile
                            ]}
                            onPress={() => handleIssueTypeSelect(type)}
                          >
                            <Text style={[
                              styles.dropdownItemText,
                              selectedIssueType === type && styles.selectedDropdownItemText,
                              isMobile && styles.dropdownItemTextMobile
                            ]}>
                              {type}
                            </Text>
                            {selectedIssueType === type && (
                              <Icon name="check" size={isMobile ? 18 : 20} color="#2196F3" />
                            )}
                          </TouchableOpacity>
                        ))}
                      </View>
                    )}
                  </View>

                  {/* Subject Field */}
                  <View style={styles.formSection}>
                    <Text style={[styles.formLabel, isMobile && styles.formLabelMobile]}>
                      Subject <Text style={styles.requiredStar}>*</Text>
                    </Text>
                    <TextInput
                      style={[styles.textInput, isMobile && styles.textInputMobile]}
                      placeholder="Brief description of your issue"
                      placeholderTextColor="#999"
                      value={subject}
                      onChangeText={setSubject}
                    />
                  </View>

                  {/* Description Field */}
                  <View style={styles.formSection}>
                    <Text style={[styles.formLabel, isMobile && styles.formLabelMobile]}>
                      Description <Text style={styles.requiredStar}>*</Text>
                    </Text>
                    <TextInput
                      style={[
                        styles.textInput, 
                        styles.textArea,
                        isMobile && styles.textInputMobile,
                        isMobile && styles.textAreaMobile
                      ]}
                      placeholder="Please provide detailed information about your issue..."
                      placeholderTextColor="#999"
                      value={description}
                      onChangeText={setDescription}
                      multiline
                      numberOfLines={isMobile ? 3 : 4}
                      textAlignVertical="top"
                    />
                  </View>

                  {/* Info Note */}
                  <View style={[styles.infoNote, isMobile && styles.infoNoteMobile]}>
                    <Icon 
                      name="info-outline" 
                      size={isMobile ? 16 : 18} 
                      color="#2563EB" 
                      style={styles.infoIcon} 
                    />
                    <Text style={[styles.infoNoteText, isMobile && styles.infoNoteTextMobile]}>
                      Your ticket will be sent directly to Superadmin for review. You'll be notified when there's a response.
                    </Text>
                  </View>

                  {/* Action Buttons */}
                  <View style={[
                    styles.buttonsContainer,
                    isMobile && styles.buttonsContainerMobile
                  ]}>
                    <TouchableOpacity 
                      style={[
                        styles.modalButton, 
                        styles.cancelButton,
                        isMobile && styles.modalButtonMobile
                      ]} 
                      onPress={handleCloseModal}
                    >
                      <Text style={[
                        styles.cancelButtonText,
                        isMobile && styles.cancelButtonTextMobile
                      ]}>
                        Cancel
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                      style={[
                        styles.modalButton, 
                        styles.createTicketButton,
                        isMobile && styles.modalButtonMobile
                      ]} 
                      onPress={handleSubmit}
                    >
                      <Text style={[
                        styles.createTicketButtonText,
                        isMobile && styles.createTicketButtonTextMobile
                      ]}>
                        Create Ticket
                      </Text>
                    </TouchableOpacity>
                  </View>
                </ScrollView>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </>
  );
};

export default Support;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  // Header Styles
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 20,
    backgroundColor: '#F5F5F5',
  },
  headerContainerMobile: {
    paddingHorizontal: 12,
    paddingTop: 16,
    paddingBottom: 16,
  },
  header: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  headerTitleMobile: {
    fontSize: 20,
    marginBottom: 6,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  headerSubtitleMobile: {
    fontSize: 13,
  },
  createButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3CF8D',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  createButtonMobile: {
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  createButtonText: {
    color: '#000',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
  createButtonTextMobile: {
    fontSize: 13,
    marginLeft: 4,
  },
  // Info Card Styles
  infoCard: {
    backgroundColor: '#2563EB20',
    marginHorizontal: 16,
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    borderWidth: 1,
    borderColor: '#2563EB40',
  },
  infoCardMobile: {
    marginHorizontal: 12,
    padding: 16,
    marginBottom: 12,
  },
  iconItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  
  iconCircleMobile: {
    width: 28,
    height: 28,
    borderRadius: 14,
    marginRight: 10,
  },
  infoContent: {
    flex: 1,
  },
  infoText: {
    fontSize: 16,
    color: '#2563EB',
    marginBottom: 8,
    fontWeight: '500',
  },
  infoTextMobile: {
    fontSize: 14,
    marginBottom: 6,
  },
  infoSubtext: {
    fontSize: 14,
    color: '#2563EBCC',
    fontStyle: 'italic',
    lineHeight: 20,
  },
  infoSubtextMobile: {
    fontSize: 13,
    lineHeight: 18,
  },
  // Empty State Styles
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
  emptyStateCardMobile: {
    marginHorizontal: 12,
    padding: 24,
    marginTop: 12,
    marginBottom: 12,
  },
  helpIcon: {
    marginBottom: 20,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
    textAlign: 'center',
  },
  emptyStateTitleMobile: {
    fontSize: 16,
    marginBottom: 8,
  },
  emptyStateSubtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },
  emptyStateSubtitleMobile: {
    fontSize: 13,
    lineHeight: 18,
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContainer: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    width: '55%',
    maxHeight: windowHeight * 0.8,
    overflow: 'hidden',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  modalContainerMobile: {
    width: '90%',
    maxHeight: windowHeight * 0.85,
  },
  modalContainerTablet: {
    width: '70%',
  },
  modalContainerLarge: {
    width: '40%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  modalHeaderMobile: {
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  modalTitleMobile: {
    fontSize: 16,
  },
  closeButton: {
    padding: 4,
  },
  modalContent: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  modalContentMobile: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  // Form Styles
  dropdownSection: {
    marginBottom: 16,
    position: 'relative',
    zIndex: 100,
  },
  formSection: {
    marginBottom: 16,
  },
  formLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    marginBottom: 6,
  },
  formLabelMobile: {
    fontSize: 13,
    marginBottom: 4,
  },
  requiredStar: {
    color: '#FF0000',
  },
  issueTypeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  issueTypeContainerMobile: {
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  issueTypeText: {
    fontSize: 16,
    color: '#333',
  },
  issueTypeTextMobile: {
    fontSize: 15,
  },
  dropdownContainer: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 6,
    marginTop: 4,
    zIndex: 1000,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  dropdownContainerMobile: {
    marginTop: 2,
  },
  dropdownItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
    backgroundColor: '#FFF',
  },
  dropdownItemMobile: {
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  selectedDropdownItem: {
    backgroundColor: '#F0F9FF',
  },
  dropdownItemText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  dropdownItemTextMobile: {
    fontSize: 15,
  },
  selectedDropdownItemText: {
    color: '#2196F3',
    fontWeight: '600',
  },
  textInput: {
    backgroundColor: '#F5F5F5',
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    color: '#333',
  },
  textInputMobile: {
    paddingHorizontal: 10,
    paddingVertical: 10,
    fontSize: 15,
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  textAreaMobile: {
    minHeight: 80,
  },
  // Info Note
  infoNote: {
    flexDirection: 'row',
    backgroundColor: '#EFF6FF',
    borderRadius: 6,
    padding: 12,
    marginBottom: 20,
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#2563EB30',
  },
  infoNoteMobile: {
    padding: 10,
    marginBottom: 16,
  },
  infoIcon: {
    marginRight: 8,
    marginTop: 2,
  },
  infoNoteText: {
    flex: 1,
    fontSize: 14,
    color: '#2563EB',
    lineHeight: 20,
  },
  infoNoteTextMobile: {
    fontSize: 13,
    lineHeight: 18,
  },
  // Buttons
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    marginTop: 8,
  },
  buttonsContainerMobile: {
    marginBottom: 8,
    marginTop: 4,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 6,
    alignItems: 'center',
  },
  modalButtonMobile: {
    paddingVertical: 12,
  },
  cancelButton: {
    backgroundColor: '#F3CF8D',
    marginRight: 8,
  },
  createTicketButton: {
    backgroundColor: '#F3CF8D',
    marginLeft: 8,
  },
  cancelButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '600',
  },
  cancelButtonTextMobile: {
    fontSize: 15,
  },
  createTicketButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '600',
  },
  createTicketButtonTextMobile: {
    fontSize: 15,
  },
});