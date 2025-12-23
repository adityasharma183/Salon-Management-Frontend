import { View, Text } from 'react-native'
import React from 'react'
import { Stack } from 'expo-router';
import { HeaderShownContext } from '@react-navigation/elements';

const RootLayout = () => {
  return (
    <Stack screenOptions={{headerShown:false}}>
      <Stack.Screen 
        name="index" 
        options={{ 
          headerShown: false,
          title: 'Welcome'
        }} 
      />
      <Stack.Screen 
        name="login" 
        options={{ 
          headerShown: true,
          title: 'Login',
          headerBackTitle: 'Back'
        }} 
      />
      <Stack.Screen 
        name="register" 
        options={{ 
          headerShown: true,
          title: 'Register',
          headerBackTitle: 'Back'
        }} 
      />
    </Stack>
  )
}

export default RootLayout;

