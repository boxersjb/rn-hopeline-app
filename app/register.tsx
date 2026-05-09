import { ScrollView, StyleSheet, Text, View, Image, TextInput, TouchableOpacity } from 'react-native'
import React from 'react'
import { router } from 'expo-router';

export default function Register() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      
      <View style={{ alignItems: "center", marginVertical: 60 }}>
        <Image style={styles.imglogo} source={require('../assets/images/logo.png')} />
      </View>

      <View style={styles.subContainer}>
        <Text style={styles.txtHeader}>Create your Account</Text>

        <TextInput style={styles.txtinput} placeholder="Email" />
        <TextInput style={styles.txtinput} placeholder="Password" secureTextEntry={true} />
        <TextInput style={styles.txtinput} placeholder="Confirm Password" secureTextEntry={true} />

        <TouchableOpacity style={styles.btnLogin}>
          <Text style={styles.txtLogin}>Sign Up</Text>
        </TouchableOpacity>

        <View style={styles.line}></View>

        <Text style={styles.txtOtherLogin}>Or sign up with</Text>

        <View style={styles.grpOhterLogin}>
          <TouchableOpacity style={styles.btnOhterLogin}>
            <Image style={styles.imglogin} source={require('../assets/images/google.png')} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.btnOhterLogin}>
            <Image style={styles.imglogin} source={require('../assets/images/facebook.png')} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.btnOhterLogin}>
            <Image style={styles.imglogin} source={require('../assets/images/x.png')} />
          </TouchableOpacity>
        </View>

        <View style={styles.signupContainer}>
          <Text style={styles.signupText}>
            Already have an account?
          </Text>
          <TouchableOpacity onPress={() => router.push("/login")}>
            <Text style={styles.signupLink}> Sign In</Text>
          </TouchableOpacity>
        </View>

      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    backgroundColor: "#ffffff",
  },

  subContainer: {
    width: "90%",
  },

  imglogo: {
    width: 120,
    height: 120,
  },

  txtHeader: {
    fontSize: 22,
    fontWeight: "600",
    color: "#000",
    marginBottom: 20,
  },

  txtinput: {
    width: "100%",
    height: 55,
    backgroundColor: "#f1f1f1",
    borderRadius: 12,
    paddingHorizontal: 20,
    fontSize: 16,
    marginVertical: 10,
  },

  btnLogin: {
    width: "100%",
    height: 55,
    backgroundColor: "#390050",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 20,
  },

  txtLogin: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  txtForget: {
    color: "#390050",
    fontSize: 14,
    alignSelf: "flex-end",
    marginBottom: 10,
  },

  line: {
    height: 1,
    backgroundColor: "#ccc",
    width: "60%",
    alignSelf: "center",
    marginVertical: 15,
  },

  txtOtherLogin: {
    textAlign: "center",
    fontSize: 14,
    color: "#333",
    marginVertical: 10,
  },

  grpOhterLogin: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 20,
  },

  btnOhterLogin: {
    width: 55,
    height: 55,
    borderRadius: 100,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 10,

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 6,
  },

  imglogin: {
    width: 28,
    height: 28,
    resizeMode: "contain",
  },

  signupContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },

  signupText: {
    fontSize: 14,
    color: "#333",
  },

  signupLink: {
    fontSize: 14,
    color: "#390050",
    fontWeight: "600",
  },
});