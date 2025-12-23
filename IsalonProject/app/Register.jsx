import React, { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useWindowDimensions,
  View
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';

const Register = ({ onRegister }) => {
  const { width, height } = useWindowDimensions();
  
  const [role, setRole] = useState('hairstylist');
  
  // Common fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  // Hairstylist specific field
  const [gender, setGender] = useState('');
  
  // Shop owner specific fields
  const [shopName, setShopName] = useState('');
  const [shopAddress, setShopAddress] = useState('');
  
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Responsive sizing
  const isSmallScreen = width < 375;
  const isMediumScreen = width >= 375 && width < 768;
  const isLargeScreen = width >= 768;
  
  const responsiveStyles = useMemo(() => ({
    // Font sizes
    titleSize: isLargeScreen ? 32 : isMediumScreen ? 28 : 24,
    subtitleSize: isLargeScreen ? 18 : isMediumScreen ? 16 : 14,
    labelSize: isLargeScreen ? 17 : isMediumScreen ? 16 : 15,
    inputSize: isLargeScreen ? 17 : isMediumScreen ? 16 : 15,
    buttonTextSize: isLargeScreen ? 18 : isMediumScreen ? 17 : 16,
    
    // Spacing
    cardPadding: isLargeScreen ? 32 : isMediumScreen ? 24 : 20,
    inputPadding: isLargeScreen ? 16 : isMediumScreen ? 14 : 12,
    buttonPadding: isLargeScreen ? 20 : isMediumScreen ? 16 : 14,
    sectionMargin: isLargeScreen ? 28 : isMediumScreen ? 24 : 20,
    inputMargin: isLargeScreen ? 20 : isMediumScreen ? 16 : 12,
    
    // Button sizes
    roleIconSize: isLargeScreen ? 24 : isMediumScreen ? 20 : 18,
    iconSize: isLargeScreen ? 22 : isMediumScreen ? 20 : 18,
    submitIconSize: isLargeScreen ? 20 : isMediumScreen ? 18 : 16,
    
    // Border radius
    borderRadius: isLargeScreen ? 16 : isMediumScreen ? 14 : 12,
    
    // Heights
    inputHeight: isLargeScreen ? 56 : isMediumScreen ? 52 : 48,
    buttonHeight: isLargeScreen ? 56 : isMediumScreen ? 52 : 48,
    genderButtonHeight: isLargeScreen ? 48 : isMediumScreen ? 44 : 40,
  }), [width]);

  const validateForm = () => {
    const newErrors = {};

    if (name.trim().length < 3) {
      newErrors.name = 'Name must be at least 3 characters';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      newErrors.email = 'Enter a valid email address';
    }

    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length !== 10) {
      newErrors.phone = 'Phone number must be exactly 10 digits';
    }

    if (password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }
    if (!/[A-Z]/.test(password)) {
      newErrors.password = 'Password must contain at least 1 capital letter';
    }
    if (!/[0-9]/.test(password)) {
      newErrors.password = 'Password must contain at least 1 number';
    }

    if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (role === 'shop_owner') {
      if (shopName.trim().length < 3) {
        newErrors.shopName = 'Shop name is required (minimum 3 characters)';
      }
      if (shopAddress.trim().length < 10) {
        newErrors.shopAddress = 'Shop address must be at least 10 characters';
      }
    }

    if (role === 'hairstylist') {
      if (!gender) {
        newErrors.gender = 'Please select your gender';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    
    await new Promise(resolve => setTimeout(resolve, 500));
    
    try {
      const newUser = {
        id: Date.now().toString(),
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        role: role,
        approved: role === 'hairstylist',
        verified: true,
        gender: role === 'hairstylist' && gender ? gender : undefined,
        hairstylistId: role === 'hairstylist' ? `HS${Date.now().toString().slice(-8)}` : undefined,
      };

      console.log('Registered user:', newUser);
      
      setLoading(false);
      
      if (onRegister) {
        onRegister(newUser);
      } else {
        Alert.alert(
          'Registration Successful',
          'Your account has been created. Please wait for admin approval.',
          [
            {
              text: 'OK'
            }
          ]
        );
      }
      
    } catch (error) {
      console.error('Registration error:', error);
      setLoading(false);
      Alert.alert('Registration Failed', 'Please try again.');
    }
  };

  const handleBackToLogin = () => {
    // This function now does nothing on its own
    // The parent component should handle navigation
    // We'll keep the button but it won't navigate automatically
  };

  const roleOptions = [
    { value: 'hairstylist', label: 'Hairstylist', icon: 'briefcase', desc: 'Looking for job opportunities' },
    { value: 'shop_owner', label: 'Shop Owner', icon: 'building', desc: 'Managing salons and hiring staff' },
  ];

  const genderOptions = ['Male', 'Female', 'Other'];

  const renderInputField = ({
    label,
    value,
    onChangeText,
    placeholder,
    error,
    secureTextEntry = false,
    iconName,
    keyboardType = 'default',
    maxLength,
    multiline = false,
    numberOfLines = 1,
  }) => (
    <View style={[styles.inputContainer, { marginBottom: responsiveStyles.inputMargin }]}>
      <Text style={[styles.label, { fontSize: responsiveStyles.labelSize }]}>{label}</Text>
      <View style={[styles.inputWrapper, error && styles.inputError, { 
        minHeight: multiline ? responsiveStyles.inputHeight * 2 : responsiveStyles.inputHeight,
        borderRadius: responsiveStyles.borderRadius 
      }]}>
        {iconName && (
          <Icon 
            name={iconName} 
            size={responsiveStyles.iconSize} 
            color="#888" 
            style={styles.inputIcon} 
          />
        )}
        <TextInput
          style={[
            styles.input,
            multiline && styles.textArea,
            iconName && styles.inputWithIcon,
            { 
              fontSize: responsiveStyles.inputSize,
              padding: responsiveStyles.inputPadding,
              minHeight: multiline ? responsiveStyles.inputHeight * 2 : responsiveStyles.inputHeight,
            }
          ]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#888"
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          maxLength={maxLength}
          multiline={multiline}
          numberOfLines={numberOfLines}
          editable={!loading}
        />
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );

  const renderPasswordField = ({
    label,
    value,
    onChangeText,
    placeholder,
    error,
    showPassword: showPwd,
    onTogglePassword,
  }) => (
    <View style={[styles.inputContainer, { marginBottom: responsiveStyles.inputMargin }]}>
      <Text style={[styles.label, { fontSize: responsiveStyles.labelSize }]}>{label}</Text>
      <View style={[styles.inputWrapper, error && styles.inputError, { 
        height: responsiveStyles.inputHeight,
        borderRadius: responsiveStyles.borderRadius 
      }]}>
        <TextInput
          style={[
            styles.input,
            { 
              fontSize: responsiveStyles.inputSize,
              padding: responsiveStyles.inputPadding,
            }
          ]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#888"
          secureTextEntry={!showPwd}
          editable={!loading}
        />
        <TouchableOpacity
          onPress={onTogglePassword}
          style={[styles.passwordToggle, { padding: responsiveStyles.inputPadding }]}
          disabled={loading}
        >
          <Icon 
            name={showPwd ? 'eye-slash' : 'eye'} 
            size={responsiveStyles.iconSize} 
            color="#666" 
          />
        </TouchableOpacity>
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingHorizontal: isSmallScreen ? 8 : 16 }
        ]}
        showsVerticalScrollIndicator={!isSmallScreen}
        keyboardShouldPersistTaps="handled"
      >
        <View style={[
          styles.centeredContent,
          { minHeight: height - 40 }
        ]}>
          <View style={[
            styles.card,
            { 
              padding: responsiveStyles.cardPadding,
              borderRadius: responsiveStyles.borderRadius + 8,
              maxWidth: isLargeScreen ? 700 : isMediumScreen ? 500 : '100%',
            }
          ]}>
            {/* Back Button */}
            <TouchableOpacity
              onPress={handleBackToLogin}
              style={styles.backButton}
              disabled={loading}
            >
              <Icon name="arrow-left" size={responsiveStyles.iconSize} color="#4A6572" />
              <Text style={[
                styles.backButtonText,
                { fontSize: responsiveStyles.labelSize, marginLeft: 8 }
              ]}>
                Back to Login
              </Text>
            </TouchableOpacity>

            {/* Logo */}
            <View style={styles.logoContainer}>
              <View style={[
                styles.logoBackground,
                { 
                  padding: responsiveStyles.cardPadding,
                  borderRadius: responsiveStyles.borderRadius
                }
              ]}>
                <Icon 
                  name="scissors" 
                  size={isLargeScreen ? 56 : isMediumScreen ? 48 : 40} 
                  color="#4A6572" 
                />
              </View>
            </View>

            {/* Header */}
            <View style={[styles.header, { marginBottom: responsiveStyles.sectionMargin }]}>
              <Text style={[
                styles.title,
                { fontSize: responsiveStyles.titleSize }
              ]}>
                Join iSalon
              </Text>
              <Text style={[
                styles.subtitle,
                { fontSize: responsiveStyles.subtitleSize }
              ]}>
                Create your professional account
              </Text>
            </View>

            {/* Role Selection */}
            <View style={[styles.section, { marginBottom: responsiveStyles.sectionMargin }]}>
              <Text style={[
                styles.sectionTitle,
                { fontSize: responsiveStyles.labelSize + 1 }
              ]}>
                I am a
              </Text>
              <View style={[
                styles.roleOptions,
                { gap: isSmallScreen ? 8 : 12 }
              ]}>
                {roleOptions.map((option) => (
                  <TouchableOpacity
                    key={option.value}
                    onPress={() => {
                      setRole(option.value);
                      setErrors({});
                    }}
                    style={[
                      styles.roleButton,
                      role === option.value && styles.roleButtonSelected,
                      { 
                        padding: responsiveStyles.inputPadding,
                        borderRadius: responsiveStyles.borderRadius
                      }
                    ]}
                    disabled={loading}
                  >
                    <View style={styles.roleButtonContent}>
                      <View style={[
                        styles.roleIcon,
                        role === option.value && styles.roleIconSelected,
                        { 
                          padding: responsiveStyles.inputPadding / 1.5,
                          borderRadius: responsiveStyles.borderRadius / 2,
                          marginRight: isSmallScreen ? 8 : 12
                        }
                      ]}>
                        <Icon 
                          name={option.icon} 
                          size={responsiveStyles.roleIconSize} 
                          color={role === option.value ? '#FFF' : '#4A6572'} 
                        />
                      </View>
                      <View style={styles.roleTextContainer}>
                        <Text style={[
                          styles.roleLabel,
                          role === option.value && styles.roleLabelSelected,
                          { fontSize: responsiveStyles.labelSize }
                        ]}>
                          {option.label}
                        </Text>
                        <Text style={[
                          styles.roleDesc,
                          { fontSize: responsiveStyles.subtitleSize - 2 }
                        ]}>
                          {option.desc}
                        </Text>
                      </View>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Conditional Fields based on Role */}
            {role === 'shop_owner' && (
              <>
                {renderInputField({
                  label: "Shop Name *",
                  value: shopName,
                  onChangeText: setShopName,
                  placeholder: "Enter shop name",
                  error: errors.shopName,
                  iconName: 'building'
                })}

                {renderInputField({
                  label: "Owner Name *",
                  value: name,
                  onChangeText: setName,
                  placeholder: "Enter owner's full name",
                  error: errors.name
                })}

                {renderInputField({
                  label: "Phone Number (10 digits) *",
                  value: phone,
                  onChangeText: (text) => {
                    const value = text.replace(/\D/g, '');
                    if (value.length <= 10) {
                      setPhone(value);
                    }
                  },
                  placeholder: "Enter 10-digit mobile number",
                  error: errors.phone,
                  iconName: 'phone',
                  keyboardType: 'phone-pad',
                  maxLength: 10
                })}

                {renderInputField({
                  label: "Shop Address *",
                  value: shopAddress,
                  onChangeText: setShopAddress,
                  placeholder: "Enter complete shop address",
                  error: errors.shopAddress,
                  multiline: true,
                  numberOfLines: 3
                })}
              </>
            )}

            {role === 'hairstylist' && (
              <>
                {renderInputField({
                  label: "Full Name *",
                  value: name,
                  onChangeText: setName,
                  placeholder: "Enter your full name",
                  error: errors.name
                })}

                {renderInputField({
                  label: "Phone Number (10 digits) *",
                  value: phone,
                  onChangeText: (text) => {
                    const value = text.replace(/\D/g, '');
                    if (value.length <= 10) {
                      setPhone(value);
                    }
                  },
                  placeholder: "Enter 10-digit mobile number",
                  error: errors.phone,
                  iconName: 'phone',
                  keyboardType: 'phone-pad',
                  maxLength: 10
                })}

                <View style={[styles.inputContainer, { marginBottom: responsiveStyles.inputMargin }]}>
                  <Text style={[styles.label, { fontSize: responsiveStyles.labelSize }]}>
                    Gender *
                  </Text>
                  <View style={[
                    styles.genderOptions,
                    { gap: isSmallScreen ? 6 : 8 }
                  ]}>
                    {genderOptions.map((option) => (
                      <TouchableOpacity
                        key={option}
                        onPress={() => {
                          setGender(option);
                          setErrors({ ...errors, gender: '' });
                        }}
                        style={[
                          styles.genderButton,
                          gender === option && styles.genderButtonSelected,
                          { 
                            height: responsiveStyles.genderButtonHeight,
                            borderRadius: responsiveStyles.borderRadius,
                            paddingHorizontal: isSmallScreen ? 12 : 16
                          }
                        ]}
                        disabled={loading}
                      >
                        <Text style={[
                          styles.genderButtonText,
                          gender === option && styles.genderButtonTextSelected,
                          { fontSize: responsiveStyles.inputSize - 1 }
                        ]}>
                          {option}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                  {errors.gender && (
                    <Text style={styles.errorText}>{errors.gender}</Text>
                  )}
                </View>
              </>
            )}

            {/* Common Fields */}
            {renderInputField({
              label: "Email Address *",
              value: email,
              onChangeText: setEmail,
              placeholder: "your.email@example.com",
              error: errors.email,
              keyboardType: 'email-address'
            })}

            <View style={[
              styles.passwordRow,
              { 
                flexDirection: isSmallScreen ? 'column' : 'row',
                gap: isSmallScreen ? 12 : 16 
              }
            ]}>
              <View style={[
                styles.passwordColumn,
                { width: isSmallScreen ? '100%' : '48%' }
              ]}>
                {renderPasswordField({
                  label: "Password *",
                  value: password,
                  onChangeText: setPassword,
                  placeholder: "Min 8 chars, 1 capital, 1 number",
                  error: errors.password,
                  showPassword: showPassword,
                  onTogglePassword: () => setShowPassword(!showPassword)
                })}
              </View>
              <View style={[
                styles.passwordColumn,
                { width: isSmallScreen ? '100%' : '48%' }
              ]}>
                {renderPasswordField({
                  label: "Confirm Password *",
                  value: confirmPassword,
                  onChangeText: setConfirmPassword,
                  placeholder: "Re-enter your password",
                  error: errors.confirmPassword,
                  showPassword: showConfirmPassword,
                  onTogglePassword: () => setShowConfirmPassword(!showConfirmPassword)
                })}
              </View>
            </View>

            {/* Info Box */}
            <View style={[
              styles.infoBox,
              { 
                marginVertical: responsiveStyles.sectionMargin,
                padding: responsiveStyles.inputPadding,
                borderRadius: responsiveStyles.borderRadius
              }
            ]}>
              <Text style={[
                styles.infoText,
                { fontSize: responsiveStyles.subtitleSize - 2 }
              ]}>
                <Text style={styles.infoTextBold}>Important:</Text> Your account will be reviewed by our administrators. You will receive access only after approval.
              </Text>
            </View>

            {/* Submit Button */}
            <TouchableOpacity
              style={[
                styles.submitButton,
                loading && styles.submitButtonDisabled,
                { 
                  height: responsiveStyles.buttonHeight,
                  borderRadius: responsiveStyles.borderRadius,
                  paddingVertical: responsiveStyles.buttonPadding
                }
              ]}
              onPress={handleSubmit}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#FFF" size="small" />
              ) : (
                <>
                  <Icon 
                    name="user-plus" 
                    size={responsiveStyles.submitIconSize} 
                    color="rgba(53, 52, 52, 1)" 
                  />
                  <Text style={[
                    styles.submitButtonText,
                    { fontSize: responsiveStyles.buttonTextSize }
                  ]}>
                    Create Account
                  </Text>
                </>
              )}
            </TouchableOpacity>
          </View>

          {/* Footer */}
          <Text style={[
            styles.footer,
            { 
              fontSize: responsiveStyles.subtitleSize - 4,
              marginTop: responsiveStyles.sectionMargin
            }
          ]}>
            © 2024 iSalon. All rights reserved.
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  centeredContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  card: {
    backgroundColor: '#FFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1, 
    shadowRadius: 8,
    elevation: 5,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    width: '100%',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  backButtonText: {
    color: '#4A6572',
    fontWeight: '500',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logoBackground: {
    backgroundColor: '#E8F4FD',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  header: {
    alignItems: 'center',
  },
  title: {
    fontWeight: 'bold',
    color: '#4A6572',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    color: '#666',
    textAlign: 'center',
  },
  section: {
    width: '100%',
  },
  sectionTitle: {
    fontWeight: 'bold',
    color: '#4A6572',
    marginBottom: 12,
  },
  roleOptions: {
    width: '100%',
  },
  roleButton: {
    borderWidth: 2,
    borderColor: '#E0E0E0',
    backgroundColor: '#FFF',
  },
  roleButtonSelected: {
    borderColor: '#ebc349ff',
    backgroundColor: '#ffffffff',
  },
  roleButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  roleIcon: {
    backgroundColor: '#F0F0F0',
  },
  roleIconSelected: {
    backgroundColor: '#ebc349ff',
  },
  roleTextContainer: {
    flex: 1,
  },
  roleLabel: {
    fontWeight: '600',
    color: '#4A6572',
    marginBottom: 4,
  },
  roleLabelSelected: {
    color: '#4A6572',
  },
  roleDesc: {
    color: '#666',
  },
  inputContainer: {
    width: '100%',
  },
  label: {
    fontWeight: '500',
    color: '#4A6572',
    marginBottom: 6,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#656262ff',
    backgroundColor: '#FFF',
    width: '100%',
  },
  inputError: {
    borderColor: '#FF6B6B',
  },
  inputIcon: {
    marginLeft: 12,
  },
  input: {
    flex: 1,
    color: '#333',
  },
  inputWithIcon: {
    paddingLeft: 8,
  },
  textArea: {
    textAlignVertical: 'top',
  },
  errorText: {
    color: '#FF6B6B',
    fontSize: 14,
    marginTop: 4,
  },
  genderOptions: {
    flexDirection: 'row',
    width: '100%',
  },
  genderButton: {
    flex: 1,
    borderWidth: 2,
    borderColor: '#e0e0e0ff',
    backgroundColor: '#ffffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  genderButtonSelected: {
    borderColor: '#ebc349ff',
    backgroundColor: 'rgba(219, 224, 179, 0.1)',
  },
  genderButtonText: {
    color: '#666',
  },
  genderButtonTextSelected: {
    color: '#4A6572',
    fontWeight: '600',
  },
  passwordRow: {
    width: '100%',
    alignItems: 'flex-start',
  },
  passwordColumn: {
    alignItems: 'flex-start',
  },
  passwordToggle: {
    paddingRight: 12,
  },
  infoBox: {
    backgroundColor: 'rgba(74, 144, 226, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(74, 144, 226, 0.4)',
    width: '100%',
  },
  infoText: {
    color: 'rgba(102, 102, 102, 1)',
    lineHeight: 20,
  },
  infoTextBold: {
    fontWeight: 'bold',
    color: '#4A6572',
  },
  submitButton: {
    backgroundColor: '#f7f9fcff',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    width: '100%',
  },
  submitButtonDisabled: {
    opacity: 0.5,
  },
  submitButtonText: {
    color: 'rgba(53, 52, 52, 1)',
    fontWeight: 'bold',
  },
  footer: {
    textAlign: 'center',
    color: '#999',
    width: '100%',
  },
});

export default Register;