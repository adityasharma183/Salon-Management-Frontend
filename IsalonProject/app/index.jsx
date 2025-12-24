import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import LoginScreen from "./LoginScreen";

const Index = () => {
  
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor:"#DCDCDC"
      }}
    >
    
    <LoginScreen></LoginScreen>
    
    </View>
  );
};



export default Index;


