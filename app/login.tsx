import { ScrollView, StyleSheet, Text, View, Image, TextInput, TouchableOpacity } from 'react-native'
import React from 'react'
import { router } from 'expo-router'

export default function Login() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      
      <View style={{ alignItems: "center", marginVertical: 60 }}>
        <Image style={styles.imglogo} source={require('../assets/images/logo.png')} />
      </View>

      <View style={styles.subContainer}>
        <Text style={styles.txtHeader}>Login to your Account</Text>

        <TextInput style={styles.txtinput} placeholder="Email" />
        <TextInput style={styles.txtinput} placeholder="Password" secureTextEntry={true} />

        <TouchableOpacity>
          <Text style={styles.txtForget}>Forget Password?</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btnLogin}>
          <Text style={styles.txtLogin}>Sign In</Text>
        </TouchableOpacity>

        <View style={styles.line}></View>

        <Text style={styles.txtOtherLogin}>Or sign in with</Text>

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
            Don’t have an account?
          </Text>
          <TouchableOpacity onPress={() => router.push("/register")}>
            <Text style={styles.signupLink}> Sign Up</Text>
          </TouchableOpacity>
        </View>

      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },

  signupText: {
    fontSize: 14,
    color: '#333',
  },

  signupLink: {
    fontSize: 14,
    color: '#390050',
    fontWeight: '600',
  },

  txtOtherLogin: {
    textAlign: 'center',
    fontSize: 14,
    marginVertical: 15,
    color: '#333',
  },

  grpOhterLogin: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 20,
  },

  btnOhterLogin: {
    width: 55,
    height: 55,
    borderRadius: 100,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 10,

    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 6,
  },

  imglogin: {
    width: 30,
    height: 30,
    resizeMode: 'contain',
  },

  btnLogin: {
    width: "100%",
    height: 60,
    backgroundColor: "#390050",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 20,
  },

  txtLogin: {
    color: "#ffffff",
    fontSize: 18,
    fontFamily: "Kanit_400Regular",
  },

  txtForget: {
    color: "#390050",
    fontSize: 14,
    alignSelf: "flex-end",
    marginBottom: 10,
  },

  txtinput: {
    marginVertical: 10,
    width: "100%",
    height: 55,
    backgroundColor: "#f1f1f1",
    borderRadius: 12,
    paddingHorizontal: 20,
    fontSize: 16,
  },

  subContainer: {
    width: "90%",
  },

  container: {
    flexGrow: 1,
    alignItems: "center",
    backgroundColor: "#ffffff",
  },

  imglogo: {
    width: 120,
    height: 120,
  },

  txtHeader: {
    fontSize: 22,
    fontWeight: "600",
    color: "#000000",
    marginBottom: 20,
  },

  line: {
    height: 1,
    backgroundColor: '#cccccc',
    marginVertical: 15,
    width: '60%',
    alignSelf: "center",
  },
})