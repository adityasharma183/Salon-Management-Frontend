import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Dimensions,
  useWindowDimensions
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({
    email: '',
    password: ''
  });
  const [touched, setTouched] = useState({
    email: false,
    password: false
  });
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  
  // Get window dimensions for responsiveness
  const { width, height } = useWindowDimensions();
  const isSmallScreen = width < 375;
  const isLargeScreen = width > 768;
  const isLandscape = width > height;

  // Adjust font sizes based on screen size
  const responsiveFontSize = (baseSize) => {
    const scaleFactor = isSmallScreen ? 0.9 : isLargeScreen ? 1.2 : 1;
    return baseSize * scaleFactor;
  };

  // Adjust padding/margin based on screen size
  const responsiveSpacing = (baseSpacing) => {
    const scaleFactor = isSmallScreen ? 0.8 : isLandscape ? 0.7 : 1;
    return baseSpacing * scaleFactor;
  };

  // Validation functions (unchanged)
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) return 'Email is required';
    if (!emailRegex.test(email)) return 'Please enter a valid email address';
    return '';
  };

  const validatePassword = (password) => {
    if (!password) return 'Password is required';
    if (password.length < 6) return 'Password must be at least 6 characters';
    return '';
  };

  const handleInputChange = (field, value) => {
    if (field === 'email') {
      setEmail(value);
      if (touched.email) {
        setErrors(prev => ({ ...prev, email: validateEmail(value) }));
      }
    } else if (field === 'password') {
      setPassword(value);
      if (touched.password) {
        setErrors(prev => ({ ...prev, password: validatePassword(value) }));
      }
    }
  };

  const handleBlur = (field) => {
    setTouched(prev => ({ ...prev, [field]: true }));

    if (field === 'email') {
      setErrors(prev => ({ ...prev, email: validateEmail(email) }));
    } else if (field === 'password') {
      setErrors(prev => ({ ...prev, password: validatePassword(password) }));
    }
  };

  const validateForm = () => {
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);

    setErrors({
      email: emailError,
      password: passwordError
    });

    setTouched({
      email: true,
      password: true
    });

    return !emailError && !passwordError;
  };

  const handleLogin = () => {
    if (validateForm()) {
      console.log('Login with:', email, password);
      Alert.alert('Success', 'Login successful!');
    } else {
      Alert.alert('Validation Error', 'Please fix the errors in the form');
    }
  };

  const handleRegister = () => {
    console.log('Navigate to register');
  };

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  // Dynamic styles based on screen size
  const dynamicStyles = {
    container: {
      paddingHorizontal: responsiveSpacing(isLandscape ? 20 : 28),
      paddingVertical: responsiveSpacing(isLandscape ? 10 : 0),
    },
    safeArea: {
      marginTop: responsiveSpacing(isLandscape ? 50 : 150),
      marginBottom: responsiveSpacing(isLandscape ? 50 : 150),
      marginHorizontal: isLandscape ? responsiveSpacing(50) : 0,
      borderRadius: 15,
      backgroundColor: '#ffffff',
    },
    appIcon: {
      marginBottom: responsiveSpacing(15),
      fontSize: responsiveSpacing(isLandscape ? 50 : 60),
    },
    appTitle: {
      fontSize: responsiveFontSize(isLandscape ? 36 : 42),
      marginBottom: responsiveSpacing(8),
    },
    appSubtitle: {
      fontSize: responsiveFontSize(isLandscape ? 14 : 16),
    },
    sectionTitle: {
      fontSize: responsiveFontSize(isLandscape ? 12 : 14),
      marginBottom: responsiveSpacing(8),
    },
    textInput: {
      fontSize: responsiveFontSize(isLandscape ? 14 : 16),
      paddingVertical: responsiveSpacing(isLandscape ? 12 : 14),
    },
    errorText: {
      fontSize: responsiveFontSize(12),
      marginBottom: responsiveSpacing(20),
    },
    loginButton: {
      paddingVertical: responsiveSpacing(isLandscape ? 14 : 16),
      marginBottom: responsiveSpacing(24),
    },
    loginButtonText: {
      fontSize: responsiveFontSize(isLandscape ? 16 : 18),
    },
    registerText: {
      fontSize: responsiveFontSize(isLandscape ? 14 : 16),
    },
    registerLink: {
      fontSize: responsiveFontSize(isLandscape ? 14 : 16),
    },
    adminText: {
      fontSize: responsiveFontSize(isLandscape ? 12 : 14),
      lineHeight: responsiveFontSize(isLandscape ? 18 : 20),
    },
    footerText: {
      fontSize: responsiveFontSize(12),
    },
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'android' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={[styles.scrollContainer, dynamicStyles.container]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={[styles.safeArea, dynamicStyles.safeArea]}>
          <StatusBar barStyle="dark-content" backgroundColor="#fff" />
          
          {/* Header Section */}
          <View style={styles.header}>
            <Icon 
              name="scissors" 
              size={dynamicStyles.appIcon.fontSize} 
              color="#000" 
              style={styles.appIcon} 
            />
            <Text style={[styles.appTitle, dynamicStyles.appTitle]}>iSalon</Text>
            <Text style={[styles.appSubtitle, dynamicStyles.appSubtitle]}>
              Job Platform for Hairstylists
            </Text>
          </View>

          {/* Login Form */}
          <View style={styles.formContainer}>
            {/* Email Section */}
            <Text style={[styles.sectionTitle, dynamicStyles.sectionTitle]}>
              Email Address
            </Text>
            <View style={[
              styles.inputWrapper,
              touched.email && errors.email ? styles.inputError : null
            ]}>
              <View style={styles.inputRow}>
                <Icon 
                  name="envelope" 
                  size={responsiveFontSize(18)} 
                  color="#888" 
                  style={styles.inputIcon} 
                />
                <TextInput
                  style={[styles.textInput, dynamicStyles.textInput]}
                  placeholder="Enter your email"
                  placeholderTextColor="#888"
                  value={email}
                  onChangeText={(value) => handleInputChange('email', value)}
                  onBlur={() => handleBlur('email')}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>
            </View>
            {touched.email && errors.email ? (
              <Text style={[styles.errorText, dynamicStyles.errorText]}>
                {errors.email}
              </Text>
            ) : null}

            {/* Password Section */}
            <Text style={[styles.sectionTitle, dynamicStyles.sectionTitle]}>
              Password
            </Text>
            <View style={[
              styles.inputWrapper,
              touched.password && errors.password ? styles.inputError : null
            ]}>
              <View style={styles.inputRow}>
                <Icon 
                  name="lock" 
                  size={responsiveFontSize(20)} 
                  color="#888" 
                  style={styles.inputIcon} 
                />
                <TextInput
                  style={[styles.textInput, dynamicStyles.textInput]}
                  placeholder="Enter your password"
                  placeholderTextColor="#888"
                  value={password}
                  onChangeText={(value) => handleInputChange('password', value)}
                  onBlur={() => handleBlur('password')}
                  secureTextEntry={!isPasswordVisible}
                  autoCapitalize="none"
                  autoCorrect={false}
                />
                <TouchableOpacity 
                  onPress={togglePasswordVisibility} 
                  style={styles.eyeIcon}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                  <Icon
                    name={isPasswordVisible ? "eye-slash" : "eye"}
                    size={responsiveFontSize(18)}
                    color="#888"
                  />
                </TouchableOpacity>
              </View>
            </View>
            {touched.password && errors.password ? (
              <Text style={[styles.errorText, dynamicStyles.errorText]}>
                {errors.password}
              </Text>
            ) : null}

            {/* Divider */}
            <View style={styles.divider} />

            {/* Login Button with Icon */}
            <TouchableOpacity
              style={[
                styles.loginButton,
                dynamicStyles.loginButton,
                (!email || !password || errors.email || errors.password) && styles.loginButtonDisabled
              ]}
              onPress={handleLogin}
              activeOpacity={0.8}
              disabled={!email || !password || errors.email || errors.password}
            >
              <View style={styles.buttonContent}>
                <Text style={[styles.loginButtonText, dynamicStyles.loginButtonText]}>
                  Login
                </Text>
                <Icon 
                  name="arrow-right" 
                  size={responsiveFontSize(18)} 
                  color="#fff" 
                  style={styles.buttonIcon} 
                />
              </View>
            </TouchableOpacity>

            {/* Register Link with Icon */}
            <View style={styles.registerContainer}>
              <Text style={[styles.registerText, dynamicStyles.registerText]}>
                Don't have an account?
              </Text>
              <TouchableOpacity onPress={handleRegister} style={styles.registerLinkContainer}>
                <Text style={[styles.registerLink, dynamicStyles.registerLink]}>
                  Register Now
                </Text>
                <Icon 
                  name="arrow-right" 
                  size={responsiveFontSize(14)} 
                  color="#000" 
                  style={styles.registerIcon} 
                />
              </TouchableOpacity>
            </View>

            {/* Superadmin Info with Icon */}
            <View style={styles.adminContainer}>
              <Icon 
                name="info-circle" 
                size={responsiveFontSize(16)} 
                color="#555" 
                style={styles.adminIcon} 
              />
              <Text style={[styles.adminText]}>
                <Text style={styles.boldText}>Superadmin:</Text> demo@gmail.com / demo@123
              </Text>
            </View>
          </View>
        </View>

        {/* Footer with Icon */}
        <View style={styles.footer}>
          <Icon name="copyright" size={responsiveFontSize(12)} color="#888" />
          <Text style={[styles.footerText, dynamicStyles.footerText]}>
            2024 iSalon. All rights reserved.
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    minHeight: Dimensions.get('window').height,
  },
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  header: {
    alignItems: 'center',
    marginTop: Platform.OS === 'android' ? 15 : 15,
    marginBottom: 40,
    paddingHorizontal: 20,
  },
  appIcon: {
    marginBottom: 15,
  },
  appTitle: {
    fontWeight: 'bold',
    color: '#000000',
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  appSubtitle: {
    color: '#666666',
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  formContainer: {
    width: '100%',
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontWeight: '600',
    color: '#333333',
    letterSpacing: 0.2,
  },
  inputWrapper: {
    marginBottom: 8,
    backgroundColor: '#f8f8f8',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  inputError: {
    borderColor: '#ff3b30',
    backgroundColor: '#fff8f8',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputIcon: {
    marginLeft: 16,
    marginRight: 12,
  },
  textInput: {
    flex: 1,
    color: '#000000',
    paddingRight: 10,
  },
  eyeIcon: {
    paddingHorizontal: 16,
  },
  errorText: {
    color: '#ff3b30',
    marginLeft: 4,
  },
  
  loginButton: {
    backgroundColor: '#000000',
    borderRadius: 8,
    marginTop:10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  loginButtonDisabled: {
    backgroundColor: '#666666',
    opacity: 0.7,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginButtonText: {
    color: '#ffffff',
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  buttonIcon: {
    marginLeft: 10,
  },
  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
    flexWrap: 'wrap',
  },
  registerText: {
    color: '#666666',
    marginRight: 8,
  },
  registerLinkContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  registerLink: {
    color: '#000000',
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  registerIcon: {
    marginLeft: 4,
  },
  adminContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 15,
    marginBottom:15,
    borderWidth: 1,
    borderColor: '#eeeeee',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  adminIcon: {
    marginRight: 8,
  },
  adminText: {
    color: '#555555',
    textAlign: 'center',
    

  },
  boldText: {
    fontWeight: 'bold',
    color: '#333333',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
    marginTop: 'auto',
  },
  footerText: {
    color: '#888888',
    letterSpacing: 0.3,
  },
});

export default LoginScreen;