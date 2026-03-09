import React from 'react';
import { View } from 'react-native';
import LoginScreen from "./Login_Registration/LoginScreen";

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

