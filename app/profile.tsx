import React from 'react';
import { StyleSheet, View,Text } from 'react-native';

const Profile = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Товары</Text>
      <View style={styles.card}>
        <Text style={styles.text}>Яблоки</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.text}>Груши</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor: "#020617",
    padding: 16,

  },
  title:{
    color:"#22c55e",
    fontSize:20,
    fontWeight:"bold",
    marginBottom: 16,
  },
  card:{
    backgroundColor:"#0f172a",
    padding:16,
    borderRadius:12,
    marginBottom:10,
  },
  text:{
    color: "#fff"
  }


})

export default Profile;
