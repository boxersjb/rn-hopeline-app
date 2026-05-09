import { router } from "expo-router";
import { useEffect } from "react";
import { View, StyleSheet, ActivityIndicator, Image } from "react-native";



export default function Index() {
  //delay 3 seconds before navigating to the register screen
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/register");
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Image style={styles.imglogo} source={require('../assets/images/splash.png')} />
      <ActivityIndicator size="large" color="#ffffff" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#390050",
  },
  imglogo: {
    width: 500,
    height: 500,
  },
})
