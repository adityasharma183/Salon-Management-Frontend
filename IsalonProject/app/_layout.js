import { Stack } from 'expo-router';
import { StatusBar } from 'react-native';

export default function RootLayout() {
  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="Login_Registration/LoginScreen" />
        <Stack.Screen name="Login_Registration/Register" />
        <Stack.Screen name="Hairstylist/HairstylistDashboard" />
        {/* Add this if you have a shop owner dashboard */}
        {/* <Stack.Screen name="shop_Owner/Pending_Request" /> */}
      </Stack>
    </>
  );
}