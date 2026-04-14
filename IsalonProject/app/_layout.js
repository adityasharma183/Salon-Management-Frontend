import { Stack, useRouter, useSegments } from 'expo-router';
import { useEffect, useState } from 'react';
import { StatusBar } from 'react-native';
import { AuthProvider, useAuth } from '../context/AuthContext';

function RootLayoutNav() {
  const { user, loading } = useAuth();
  const segments = useSegments();
  const router = useRouter();
  const [isNavigationReady, setIsNavigationReady] = useState(false);

  // Check if navigation state is ready
  useEffect(() => {
    if (segments !== undefined && segments.length >= 0) {
      setIsNavigationReady(true);
    }
  }, [segments]);

  useEffect(() => {
    // 1. Wait for Auth loading AND for the router segments to be ready
    if (loading || !isNavigationReady) return;

    const currentSegment = segments[0];
    const userRole = user?.role;

    console.log("--- Bouncer Check ---");
    console.log("User Role:", userRole);
    console.log("Current Segment:", currentSegment);

    const inAuthGroup = currentSegment === 'Login_Registration';
    const inAdminGroup = currentSegment === 'Admin';
    const inShopOwnerGroup = currentSegment === 'Shop_Owner';
    const inHairstylistGroup = currentSegment === 'Hairstylist';

    // 2. LOGIC: If Not Logged In
    if (!userRole) {
      // If not in Login/Register or Index, kick to Login
      if (!inAuthGroup && currentSegment !== 'index' && currentSegment !== undefined) {
        console.log("Unauthorized access: Redirecting to Login");
        router.replace('/Login_Registration/LoginScreen');
      }
    } 
    // 3. LOGIC: If Logged In (Redirect away from Login screens)
    else {
      if (inAuthGroup || currentSegment === 'index' || currentSegment === undefined) {
        if (userRole === 'SUPER_ADMIN') {
          router.replace('/Admin/SuperAdminDashboard');
        } else if (userRole === 'SHOP_OWNER') {
          router.replace('/Shop_Owner/ShopOwnerDashboard');
        } else if (userRole === 'HAIRSTYLIST') {
          router.replace('/Hairstylist/HairstylistDashboard');
        }
      }
      
      // 4. LOGIC: Role Protection (Bouncing from wrong folders)
      if (userRole === 'SUPER_ADMIN' && (inShopOwnerGroup || inHairstylistGroup)) {
        router.replace('/Admin/SuperAdminDashboard');
      } else if (userRole === 'SHOP_OWNER' && (inAdminGroup || inHairstylistGroup)) {
        router.replace('/Shop_Owner/ShopOwnerDashboard');
      }
    }

  }, [user, segments, loading, isNavigationReady]);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="Login_Registration/LoginScreen" />
      <Stack.Screen name="Login_Registration/Register" />
      <Stack.Screen name="Hairstylist/HairstylistDashboard" />
      <Stack.Screen name="Shop_Owner/ShopOwnerDashboard" /> 
      <Stack.Screen name="Admin/SuperAdminDashboard" />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <RootLayoutNav />
    </AuthProvider>
  );
}