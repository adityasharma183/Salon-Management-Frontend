import { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const ProfileSettings = () => {
  const [fullName, setFullName] = useState('Dhanshree Mahadev Kharat');
  const [phoneNumber, setPhoneNumber] = useState('8605932136');
  
  // Password states
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  // Password visibility states
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  // Validation states
  const [errors, setErrors] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [touched, setTouched] = useState({
    oldPassword: false,
    newPassword: false,
    confirmPassword: false,
  });

  const handleSaveChanges = () => {
    // Handle save profile changes here
    console.log('Full Name:', fullName);
    console.log('Phone Number:', phoneNumber);
    // You would typically make an API call here
  };

  const validateField = (name, value) => {
    let error = '';
    
    switch (name) {
      case 'oldPassword':
        if (!value.trim()) {
          error = 'Old password is required';
        } else if (value.length < 6) {
          error = 'Old password must be at least 6 characters';
        }
        break;
        
      case 'newPassword':
        if (!value.trim()) {
          error = 'New password is required';
        } else if (value.length < 8) {
          error = 'Password must be at least 8 characters';
        } else if (!/[A-Z]/.test(value)) {
          error = 'Password must contain at least one uppercase letter';
        } else if (!/[0-9]/.test(value)) {
          error = 'Password must contain at least one number';
        } else if (oldPassword && value === oldPassword) {
          error = 'New password must be different from old password';
        }
        break;
        
      case 'confirmPassword':
        if (!value.trim()) {
          error = 'Please confirm your new password';
        } else if (value !== newPassword) {
          error = 'Passwords do not match';
        }
        break;
        
      default:
        break;
    }
    
    return error;
  };

  const handleBlur = (fieldName) => {
    setTouched({ ...touched, [fieldName]: true });
    const error = validateField(fieldName, getFieldValue(fieldName));
    setErrors({ ...errors, [fieldName]: error });
  };

  const handleChange = (fieldName, value) => {
    // Update the field value
    switch (fieldName) {
      case 'oldPassword':
        setOldPassword(value);
        break;
      case 'newPassword':
        setNewPassword(value);
        // If confirm password exists, validate it against new password
        if (confirmPassword) {
          const confirmError = validateField('confirmPassword', confirmPassword);
          setErrors({ ...errors, confirmPassword: confirmError });
        }
        break;
      case 'confirmPassword':
        setConfirmPassword(value);
        break;
      default:
        break;
    }
    
    // Validate field if it has been touched
    if (touched[fieldName]) {
      const error = validateField(fieldName, value);
      setErrors({ ...errors, [fieldName]: error });
    }
  };

  const getFieldValue = (fieldName) => {
    switch (fieldName) {
      case 'oldPassword':
        return oldPassword;
      case 'newPassword':
        return newPassword;
      case 'confirmPassword':
        return confirmPassword;
      default:
        return '';
    }
  };

  const handleChangePassword = () => {
    // Mark all fields as touched
    const allTouched = {
      oldPassword: true,
      newPassword: true,
      confirmPassword: true,
    };
    setTouched(allTouched);
    
    // Validate all fields
    const oldPasswordError = validateField('oldPassword', oldPassword);
    const newPasswordError = validateField('newPassword', newPassword);
    const confirmPasswordError = validateField('confirmPassword', confirmPassword);
    
    const newErrors = {
      oldPassword: oldPasswordError,
      newPassword: newPasswordError,
      confirmPassword: confirmPasswordError,
    };
    
    setErrors(newErrors);
    
    // Check if there are any errors
    const hasErrors = oldPasswordError || newPasswordError || confirmPasswordError;
    
    if (!hasErrors) {
      // Handle password change here
      console.log('Old Password:', oldPassword);
      console.log('New Password:', newPassword);
      console.log('Confirm Password:', confirmPassword);
      // You would typically make an API call here
      
      // Show success message (in real app, you might show a toast or modal)
      alert('Password changed successfully!');
      
      // Reset password fields after successful submission
      setOldPassword('');
      setNewPassword('');
      setConfirmPassword('');
      
      // Reset touched states
      setTouched({
        oldPassword: false,
        newPassword: false,
        confirmPassword: false,
      });
      
      // Reset errors
      setErrors({
        oldPassword: '',
        newPassword: '',
        confirmPassword: '',
      });
    } else {
      // Show error message
      alert('Please fix the errors before submitting.');
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile Settings</Text>
        <Text style={styles.headerSubtitle}>
          Manage your profile information
        </Text>
      </View>

      {/* Personal Information Card */}
      <View style={styles.infoCard}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Personal Information</Text>
        </View>

        {/* Hairstylist ID - Non-editable */}
        <View style={styles.fieldContainer}>
          <View style={styles.fieldLabelContainer}>
            <Text style={styles.fieldLabel}>Hairstylist ID (Non-editable)</Text>
          </View>
          <View style={styles.inputWithIconContainer}>
            <Icon name="assignment-ind" size={20} color="#333" style={styles.inputIcon} />
            <View style={styles.readOnlyField}>
              <Text style={styles.readOnlyText}>HS45389655</Text>
            </View>
          </View>
        </View>

        {/* Email - Non-editable */}
        <View style={styles.fieldContainer}>
          <View style={styles.fieldLabelContainer}>
            <Text style={styles.fieldLabel}>Email (Non-editable)</Text>
          </View>
          <View style={styles.inputWithIconContainer}>
            <Icon name="email" size={20} color="#333" style={styles.inputIcon} />
            <View style={styles.readOnlyField}>
              <Text style={styles.readOnlyText}>dhanshrik6@gmail.com</Text>
            </View>
          </View>
        </View>

        {/* Full Name - Editable */}
        <View style={styles.fieldContainer}>
          <View style={styles.fieldLabelContainer}>
            <Text style={styles.fieldLabel}>
              Full Name <Text style={styles.requiredStar}>*</Text>
            </Text>
          </View>
          <View style={styles.inputWithIconContainer}>
            <Icon name="person" size={20} color="#333" style={styles.inputIcon} />
            <TextInput
              style={styles.textInput}
              value={fullName}
              onChangeText={setFullName}
              placeholder="Enter your full name"
              placeholderTextColor="#918e8e"
            />
          </View>
        </View>

        {/* Phone Number - Editable */}
        <View style={styles.fieldContainer}>
          <View style={styles.fieldLabelContainer}>
            <Text style={styles.fieldLabel}>
              Phone Number <Text style={styles.requiredStar}>*</Text>
              <Text style={styles.phoneHint}> (10 digits)</Text>
            </Text>
          </View>
          <View style={styles.inputWithIconContainer}>
            <Icon name="phone-android" size={20} color="#333" style={styles.inputIcon} />
            <TextInput
              style={styles.textInput}
              value={phoneNumber}
              onChangeText={setPhoneNumber}
              placeholder="Enter your phone number"
              placeholderTextColor="#918e8e"
              keyboardType="phone-pad"
              maxLength={10}
            />
          </View>
        </View>

        {/* Save Button */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.saveButton} onPress={handleSaveChanges}>
            <Icon name="save" size={20} color="#000" style={styles.saveIcon} />
            <Text style={styles.saveButtonText}>Save Profile Changes</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Change Password Card */}
      <View style={styles.passwordCard}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Change Password</Text>
        </View>

        {/* Old Password */}
        <View style={styles.fieldContainer}>
          <View style={styles.fieldLabelContainer}>
            <Text style={styles.fieldLabel}>
              Old Password <Text style={styles.requiredStar}>*</Text>
            </Text>
          </View>
          <View style={styles.passwordInputContainer}>
            <Icon name="vpn-key" size={20} color="#333" style={styles.inputIcon} />
            <TextInput
              style={[
                styles.passwordTextInput,
                touched.oldPassword && errors.oldPassword ? styles.inputError : null
              ]}
              value={oldPassword}
              onChangeText={(value) => handleChange('oldPassword', value)}
              onBlur={() => handleBlur('oldPassword')}
              placeholder="Enter old password"
              placeholderTextColor="#918e8e"
              secureTextEntry={!showOldPassword}
            />
            <TouchableOpacity 
              style={styles.eyeIconContainer}
              onPress={() => setShowOldPassword(!showOldPassword)}
            >
              <Icon 
                name={showOldPassword ? "visibility-off" : "visibility"} 
                size={20} 
                color="#666" 
              />
            </TouchableOpacity>
          </View>
          {touched.oldPassword && errors.oldPassword ? (
            <Text style={styles.errorText}>{errors.oldPassword}</Text>
          ) : null}
        </View>

        {/* New Password */}
        <View style={styles.fieldContainer}>
          <View style={styles.fieldLabelContainer}>
            <Text style={styles.fieldLabel}>
              New Password <Text style={styles.requiredStar}>*</Text>
            </Text>
          </View>
          <View style={styles.passwordInputContainer}>
            <Icon name="password" size={20} color="#333" style={styles.inputIcon} />
            <TextInput
              style={[
                styles.passwordTextInput,
                touched.newPassword && errors.newPassword ? styles.inputError : null
              ]}
              value={newPassword}
              onChangeText={(value) => handleChange('newPassword', value)}
              onBlur={() => handleBlur('newPassword')}
              placeholder="Min 8 chars, 1 capital, 1 number"
              placeholderTextColor="#918e8e"
              secureTextEntry={!showNewPassword}
            />
            <TouchableOpacity 
              style={styles.eyeIconContainer}
              onPress={() => setShowNewPassword(!showNewPassword)}
            >
              <Icon 
                name={showNewPassword ? "visibility-off" : "visibility"} 
                size={20} 
                color="#666" 
              />
            </TouchableOpacity>
          </View>
          <Text style={styles.passwordHint}>
            Min 8 chars, 1 capital, 1 number
          </Text>
          {touched.newPassword && errors.newPassword ? (
            <Text style={styles.errorText}>{errors.newPassword}</Text>
          ) : null}
        </View>

        {/* Confirm New Password */}
        <View style={styles.fieldContainer}>
          <View style={styles.fieldLabelContainer}>
            <Text style={styles.fieldLabel}>
              Confirm New Password <Text style={styles.requiredStar}>*</Text>
            </Text>
          </View>
          <View style={styles.passwordInputContainer}>
            <Icon name="lock" size={20} color="#333" style={styles.inputIcon} />
            <TextInput
              style={[
                styles.passwordTextInput,
                touched.confirmPassword && errors.confirmPassword ? styles.inputError : null
              ]}
              value={confirmPassword}
              onChangeText={(value) => handleChange('confirmPassword', value)}
              onBlur={() => handleBlur('confirmPassword')}
              placeholder="Re-enter new password"
              placeholderTextColor="#918e8e"
              secureTextEntry={!showConfirmPassword}
            />
            <TouchableOpacity 
              style={styles.eyeIconContainer}
              onPress={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              <Icon 
                name={showConfirmPassword ? "visibility-off" : "visibility"} 
                size={20} 
                color="#666" 
              />
            </TouchableOpacity>
          </View>
          {touched.confirmPassword && errors.confirmPassword ? (
            <Text style={styles.errorText}>{errors.confirmPassword}</Text>
          ) : null}
        </View>

        {/* Change Password Button */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.passwordButton} onPress={handleChangePassword}>
            <Icon name="lock" size={20} color="#000" style={styles.saveIcon} />
            <Text style={styles.passwordButtonText}>Change Password</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

export default ProfileSettings;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    padding: 20,
    backgroundColor: '#F5F5F5',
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
  infoCard: {
    backgroundColor: '#FFF',
    marginHorizontal: 16,
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  passwordCard: {
    backgroundColor: '#FFF',
    marginHorizontal: 16,
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  sectionIcon: {
    marginRight: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  fieldContainer: {
    marginBottom: 20,
  },
  fieldLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  labelIcon: {
    marginRight: 8,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  requiredStar: {
    color: '#FF0000',
  },
  phoneHint: {
    fontSize: 12,
    color: '#666',
    fontWeight: 'normal',
  },
  passwordHint: {
    fontSize: 12,
    color: '#666',
    fontStyle: 'italic',
    marginTop: 4,
    marginLeft: 40,
  },
  inputWithIconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
  },
  passwordInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
  },
  inputIcon: {
    position: 'absolute',
    left: 12,
    zIndex: 1,
  },
  readOnlyField: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 12,
    paddingLeft: 40,
    flex: 1,
  },
  lockIcon: {
    marginRight: 8,
  },
  readOnlyText: {
    fontSize: 16,
    color: '#666',
    flex: 1,
  },
  textInput: {
    backgroundColor: '#F5F5F5',
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 12,
    paddingLeft: 40,
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  passwordTextInput: {
    backgroundColor: '#F5F5F5',
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 12,
    paddingLeft: 40,
    paddingRight: 40,
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  inputError: {
    borderColor: '#FF0000',
    borderWidth: 1.5,
  },
  eyeIconContainer: {
    position: 'absolute',
    right: 12,
    zIndex: 1,
    padding: 5,
  },
  errorText: {
    color: '#FF0000',
    fontSize: 12,
    marginTop: 4,
    marginLeft: 0,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginTop: 10,
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3CF8D',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 6,
    width: 'auto',
  },
  passwordButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3CF8D',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 6,
    width: 'auto',
  },
  saveIcon: {
    marginRight: 8,
  },
  saveButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '600',
  },
  passwordButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '600',
  },
});