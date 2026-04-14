import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
  Alert,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useWindowDimensions,
  View
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { loginUserApi } from '../../API/authAPI';
import { useAuth } from '../../context/AuthContext'

const LoginScreen = () => {
  const router = useRouter();
  const { login } = useAuth();
  const OnContinue = () => {
    console.log('Navigating to Register page');
    router.navigate("/Login_Registration/Register");
  };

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
  const [isLoading, setIsLoading] = useState(false);

  // Get window dimensions for responsiveness
  const { width, height } = useWindowDimensions();
  const isSmallScreen = width < 375;
  const isMediumScreen = width >= 375 && width < 768;
  const isLargeScreen = width >= 768;
  const isLandscape = width > height;

  // Better responsive functions
  const scaleFactor = useMemo(() => {
    if (isSmallScreen) return 0.85;
    if (isMediumScreen) return 1;
    if (isLargeScreen) return 1.15;
    return 1;
  }, [width]);

  const responsiveFontSize = (baseSize) => {
    return baseSize * scaleFactor;
  };

  const responsiveSpacing = (baseSpacing) => {
    return baseSpacing * (isLandscape ? 0.7 : scaleFactor);
  };

  // Validation functions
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
    console.log(`Input changed - ${field}:`, value);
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
    console.log(`Input blurred - ${field}`);
    setTouched(prev => ({ ...prev, [field]: true }));
    if (field === 'email') {
      setErrors(prev => ({ ...prev, email: validateEmail(email) }));
    } else if (field === 'password') {
      setErrors(prev => ({ ...prev, password: validatePassword(password) }));
    }
  };

  const validateForm = () => {
    console.log('Validating form...');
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

    const isValid = !emailError && !passwordError;
    console.log('Form validation result:', isValid);
    return isValid;
  };

//   const handleLogin = async () => {
//   console.log('=== LOGIN STARTED ===');
//   console.log('Email entered:', email);
//   console.log('Password length:', password.length);
  
//   const trimmedEmail = email.trim();
//   const trimmedPassword = password.trim();

//   if (!trimmedEmail || !trimmedPassword) {
//     console.log('Validation failed: Empty fields');
//     Alert.alert('Error', 'Please enter both email and password.');
//     return;
//   }

//   if (!validateForm()) {
//     console.log('Form validation failed');
//     Alert.alert('Validation Error', 'Please fix the errors before submitting.');
//     return;
//   }

//   setIsLoading(true);
//   console.log('Calling login API...');
  
//   try {
//     const response = await loginUserApi(trimmedEmail, trimmedPassword);
//     console.log('Login API response:', response);
    
//     // For now, just navigate to hairstylist dashboard
//     console.log('Navigating to Hairstylist Dashboard...');
//     router.replace('/Hairstylist/HairstylistDashboard');
    
//     // Show success message
//     Alert.alert('Login Successful', 'Welcome back!');
    
//   } catch (error) {
//     console.error('Login API error:', error);
    
//     let errorMessage = 'An error occurred during login';
    
//     if (error.message) {
//       errorMessage = error.message;
//     } else if (error.response?.data?.message) {
//       errorMessage = error.response.data.message;
//     } else if (error.request) {
//       errorMessage = 'Cannot connect to server. Make sure your backend is running on http://localhost:8080';
//     }
    
//     Alert.alert('Login Failed', errorMessage);
//   } finally {
//     setIsLoading(false);
//     console.log('=== LOGIN PROCESS COMPLETED ===');
//   }
// };


const handleLogin = async () => {
  console.log('=== LOGIN STARTED ===');
  
  // 1. Ensure 'login' is pulled from useAuth() at the top of your LoginScreen component
  // const { login } = useAuth(); 

  const trimmedEmail = email.trim().toLowerCase();
  const trimmedPassword = password.trim();

  // --- CONFIG: Hardcoded Credentials for Frontend Testing ---
  const ADMIN_EMAIL = 'admin@isalon.com';
  const OWNER_EMAIL = 'owner@isalon.com';
  const STYLIST_EMAIL = 'stylist@isalon.com';
  // ---------------------------------------------------------

  if (!trimmedEmail || !trimmedPassword) {
    console.log('Validation failed: Empty fields');
    Alert.alert('Error', 'Please enter both email and password.');
    return;
  }

  if (!validateForm()) {
    console.log('Form validation failed');
    Alert.alert('Validation Error', 'Please fix the errors before submitting.');
    return;
  }

  setIsLoading(true);
  console.log('Calling login process...');
  
  try {
    let userData = null;

    // 2. Role Determination Logic (The "Handshake" for the Bouncer)
    if (trimmedEmail === ADMIN_EMAIL) {
      console.log('Super Admin detected.');
      userData = {
        email: trimmedEmail,
        role: 'SUPER_ADMIN',
        name: 'Aditya Admin'
      };
    } 
    else if (trimmedEmail === STYLIST_EMAIL) {
      console.log('Hairstylist detected.');
      userData = {
        email: trimmedEmail,
        role: 'HAIRSTYLIST',
        name: 'Pro Stylist'
      };
    } 
    else if (trimmedEmail === OWNER_EMAIL || trimmedEmail.includes('owner')) {
      console.log('Shop Owner detected.');
      userData = {
        email: trimmedEmail,
        role: 'SHOP_OWNER',
        name: 'Shop Boss'
      };
    } 
    else {
      // SCENARIO: Normal API Flow
      try {
        console.log('Calling login API for standard user...');
        const response = await loginUserApi(trimmedEmail, trimmedPassword);
        
        userData = {
          email: trimmedEmail,
          role: response.role || 'SHOP_OWNER', 
          name: response.name || 'User'
        };
      } catch (apiError) {
        console.log('Backend connection failed. Mocking Shop Owner for testing...');
        userData = {
          email: trimmedEmail,
          role: 'SHOP_OWNER',
          name: 'Mock Shop Owner'
        };
      }
    }

    // 3. Global State Update
    // This triggers the _layout.jsx Bouncer to redirect to the correct folder
    if (userData) {
      await login(userData);
      console.log('Global auth state updated for:', userData.role);
      
      // Success feedback
      Alert.alert('Login Successful', `Welcome back, ${userData.name}!`);
    }
    
  } catch (error) {
    console.error('Login Process error:', error);
    Alert.alert('Login Failed', 'An unexpected error occurred. Please try again.');
  } finally {
    setIsLoading(false);
    console.log('=== LOGIN PROCESS COMPLETED ===');
  }
};

  
  
  const togglePasswordVisibility = () => {
    console.log('Toggling password visibility');
    setIsPasswordVisible(!isPasswordVisible);
  };

  // Dynamic styles based on screen size
  const dynamicStyles = {
    container: {
      paddingHorizontal: responsiveSpacing(isLandscape ? 40 : 20),
    },
    safeArea: {
      marginTop: responsiveSpacing(isLandscape ? 30 : 20),
      marginBottom: responsiveSpacing(isLandscape ? 30 : 20),
      flex: 1,
    },
    appIcon: {
      marginBottom: responsiveSpacing(20),
      fontSize: responsiveSpacing(60),
    },
    appTitle: {
      fontSize: responsiveFontSize(isLandscape ? 36 : 32),
      marginBottom: responsiveSpacing(8),
    },
    appSubtitle: {
      fontSize: responsiveFontSize(isLandscape ? 16 : 14),
    },
    sectionTitle: {
      fontSize: responsiveFontSize(isLandscape ? 14 : 12),
      marginBottom: responsiveSpacing(8),
    },
    textInput: {
      fontSize: responsiveFontSize(isLandscape ? 16 : 14),
      paddingVertical: responsiveSpacing(12),
    },
    errorText: {
      fontSize: responsiveFontSize(11),
      marginBottom: responsiveSpacing(16),
    },
    loginButton: {
      paddingVertical: responsiveSpacing(16),
      marginBottom: responsiveSpacing(20),
    },
    loginButtonText: {
      fontSize: responsiveFontSize(isLandscape ? 18 : 16),
    },
    registerText: {
      fontSize: responsiveFontSize(isLandscape ? 16 : 14),
    },
    registerLink: {
      fontSize: responsiveFontSize(isLandscape ? 16 : 14),
    },
    adminText: {
      fontSize: responsiveFontSize(isLandscape ? 14 : 12),
    },
    footerText: {
      fontSize: responsiveFontSize(12),
    },
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.scrollContent}>
        <View style={styles.contentWrapper}>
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
                    size={responsiveFontSize(16)}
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
                    editable={!isLoading}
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
                    size={responsiveFontSize(18)}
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
                    editable={!isLoading}
                  />
                  <TouchableOpacity
                    onPress={togglePasswordVisibility}
                    style={styles.eyeIcon}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                    disabled={isLoading}
                  >
                    <Icon
                      name={isPasswordVisible ? "eye-slash" : "eye"}
                      size={responsiveFontSize(16)}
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

              {/* Login Button */}
              <TouchableOpacity
                style={[
                  styles.loginButton,
                  dynamicStyles.loginButton,
                  (!email || !password || errors.email || errors.password || isLoading) && styles.loginButtonDisabled
                ]}
                onPress={handleLogin}
                activeOpacity={0.8}
                disabled={!email || !password || errors.email || errors.password || isLoading}
              >
                <View style={styles.buttonContent}>
                  {isLoading ? (
                    <>
                      <Text style={[styles.loginButtonText, dynamicStyles.loginButtonText]}>
                        Logging in...
                      </Text>
                      <Icon
                        name="spinner"
                        size={responsiveFontSize(12)}
                        color="#000"
                        style={[styles.buttonIcon, styles.spinningIcon]}
                      />
                    </>
                  ) : (
                    <>
                      <Text style={[styles.loginButtonText, dynamicStyles.loginButtonText]}>
                        Login
                      </Text>
                      <Icon
                        name="arrow-right"
                        size={responsiveFontSize(12)}
                        color="#000"
                        style={styles.buttonIcon}
                      />
                    </>
                  )}
                </View>
              </TouchableOpacity>

              {/* Debug Info (only visible in development) */}
              {__DEV__ && (
                <View style={styles.debugContainer}>
                  <Text style={styles.debugText}>
                    Debug: Email: "{email}", Valid: {validateEmail(email) ? 'No' : 'Yes'}
                  </Text>
                  <Text style={styles.debugText}>
                    Debug: Router available: {router ? 'Yes' : 'No'}
                  </Text>
                </View>
              )}

              {/* Test Navigation Buttons (temporary) */}
              <View style={styles.testButtonsContainer}>
                <TouchableOpacity
                  onPress={() => {
                    console.log('Test Hairstylist navigation');
                    router.replace('/Hairstylist/HairstylistDashboard');
                  }}
                  style={[styles.testButton, { backgroundColor: 'blue' }]}
                >
                  <Text style={styles.testButtonText}>Test Hairstylist Nav</Text>
                </TouchableOpacity>
                
                <TouchableOpacity
                  onPress={() => {
                    console.log('Test Shop Owner navigation');
                    router.replace('/Shop_Owner/ShopOwnerDashboard');
                  }}
                  style={[styles.testButton, { backgroundColor: 'green', marginTop: 10 }]}
                >
                  <Text style={styles.testButtonText}>Test Shop Owner Nav</Text>
                </TouchableOpacity>
              </View>

              {/* Register Link */}
              <View style={styles.registerContainer}>
                <Text style={[styles.registerText, dynamicStyles.registerText]}>
                  Don't have an account?
                </Text>
                <TouchableOpacity 
                  onPress={OnContinue} 
                  style={styles.registerLinkContainer}
                  disabled={isLoading}
                >
                  <Text style={[styles.registerLink, dynamicStyles.registerLink]}>
                    Register Now
                  </Text>
                  <Icon
                    name="arrow-right"
                    size={responsiveFontSize(12)}
                    color="#000"
                    style={styles.registerIcon}
                  />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Icon name="copyright" size={responsiveFontSize(10)} color="#888" />
            <Text style={[styles.footerText, dynamicStyles.footerText]}>
              2024 iSalon. All rights reserved.
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    minHeight: Dimensions.get('window').height,
  },
  contentWrapper: {
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
    marginHorizontal: 'auto',
  },
  safeArea: {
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
    paddingTop: 20,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  appIcon: {
    marginBottom: 15,
  },
  appTitle: {
    fontWeight: 'bold',
    color: '#000000',
    textAlign: 'center',
  },
  appSubtitle: {
    color: '#666666',
    textAlign: 'center',
  },
  formContainer: {
    width: '100%',
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  sectionTitle: {
    fontWeight: '600',
    color: '#333333',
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
    backgroundColor: '#ffffff',
    borderRadius: 8,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  loginButtonDisabled: {
    backgroundColor: '#f0f0f0',
    opacity: 0.7,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginButtonText: {
    color: '#000000',
    fontWeight: '600',
  },
  buttonIcon: {
    marginLeft: 8,
  },
  spinningIcon: {
    animationDuration: '1s',
    animationIterationCount: 'infinite',
    animationTimingFunction: 'linear',
    animationKeyframes: {
      '0%': { transform: [{ rotate: '0deg' }] },
      '100%': { transform: [{ rotate: '360deg' }] },
    },
  },
  testButtonsContainer: {
    marginTop: 20,
  },
  testButton: {
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  testButtonText: {
    color: 'white',
    fontWeight: '600',
  },
  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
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
  },
  registerIcon: {
    marginLeft: 4,
  },
  debugContainer: {
    marginTop: 10,
    padding: 10,
    backgroundColor: '#f0f0f0',
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  debugText: {
    fontSize: 10,
    color: '#666',
    fontFamily: 'monospace',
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
    marginLeft: 4,
  },
});