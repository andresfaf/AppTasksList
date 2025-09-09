import React from 'react';
import { View, Button, StyleSheet, TouchableOpacity, Text } from 'react-native';

export default function HomeScreen({ navigation }: any) {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Tasks")}>
        <Text style={styles.buttonText}>Tasks</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("List")}>
        <Text style={styles.buttonText}>List</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#c2c2c2",   
    paddingVertical: 12,          
    paddingHorizontal: 24,        
    borderRadius: 8,              
    marginVertical: 10, 
    marginHorizontal: 10,          
    width: '90%',  
                  
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  }
});
