
import React from 'react';
import LoginScreen from "./LoginScreen";
import Register from './Register';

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
    
    <LoginScreen></LoginScreen>,
    
    <Register />
    </View>
  );
};



export default Index; 


