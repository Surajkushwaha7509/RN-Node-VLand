import { CommonStyles } from "@/components/CommonStyles";
import { height, width } from "@/components/configFile";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Alert,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const index = () => {
  const [email, setEmail] = useState("testpracticaluser001@mailinator.com");
  const [password, setPassword] = useState("Test@123");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please enter email and password");
      return;
    }
    console.log(email, password);
    setLoading(true);
    router.replace("/WelcomScreen");

    // try {
    //   const response = await fetch(
    //     "http://3.7.81.243/projects/plie-api/public/api/login",
    //     {
    //       method: "POST",
    //       headers: {
    //         "Content-Type": "application/json",
    //       },
    //       body: JSON.stringify({ email, password }),
    //     },
    //   );

    //   const data = await response.json();

    //   if (response.ok && data?.data?.token) {
    //     Alert.alert("Login Successful");

    //     // getEvents(data.data.token);

    //     router.replace("/WelcomScreen");
    //   } else {
    //     Alert.alert(data?.message || "Invalid credentials");
    //   }
    // } catch (error) {
    //   Alert.alert("Network Error");
    //   console.log(error);
    // } finally {
    //   setLoading(false);
    // }
  };

  return (
    <SafeAreaView style={styles.mainContainer}>
      <View style={[styles.container]}>
        <Text
          style={{
            fontSize: 35,
            color: "#000",
            fontWeight: "800",
          }}
        >
          Plie
        </Text>
        <Image
          source={require("../assets/images/splash.png")}
          style={{ height: 50, width: 50 }}
          resizeMode="contain"
        />
      </View>
      <View style={styles.container1}>
        <View>
          <Text style={styles.text1}>Email</Text>
          <TextInput
            placeholder="email@email.com"
            style={styles.viewMain}
            placeholderTextColor={"#828282"}
            value={email}
            onChangeText={setEmail}
          />
        </View>
        <View style={{ marginTop: height * 0.01 }}>
          <Text style={styles.text1}>Password</Text>

          <TextInput
            placeholder="Password"
            style={styles.viewMain}
            placeholderTextColor={"#828282"}
            value={password}
            onChangeText={setPassword}
          />
        </View>
        <Text style={styles.forgot}>Forgot Password?</Text>

        {/* Sign In */}
        <Pressable style={styles.signBtn} onPress={handleLogin}>
          <Text style={styles.signText}>Sign In</Text>
        </Pressable>

        <Text style={styles.signup}>
          Not a member?{" "}
          <Text style={{ textDecorationLine: "underline" }}>Sign Up Here</Text>
        </Text>
        <View
          style={[
            CommonStyles.rowContainer,
            { width: width * 0.85, marginVertical: height * 0.06 },
          ]}
        >
          <View style={styles.line} />
          <Text style={styles.text}>or Sign In with:</Text>
          <View style={styles.line} />
        </View>
        <View
          style={[
            CommonStyles.rowContainer,
            { width: width * 0.85, justifyContent: "center" },
          ]}
        >
          <Image
            source={require("../assets/images/googleIcon.png")}
            style={styles.googleIcon}
            resizeMode="contain"
            tintColor={"#00000075"}
          />
          <Image
            source={require("../assets/images/appleIcon.png")}
            style={styles.googleIcon}
            resizeMode="contain"
            tintColor={"#00000075"}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default index;

const styles = StyleSheet.create({
  signBtn: {
    backgroundColor: "#2ED47A",
    width: width * 0.3,
    height: height * 0.055,
    borderRadius: 10,
    marginRight: width * 0.04,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "flex-end",
    marginTop: height * 0.01,
  },

  signText: {
    fontSize: 16,
    color: "#fff",
    fontWeight: "700",
  },

  signup: {
    marginTop: height * 0.01,
    alignSelf: "flex-end",
    marginRight: width * 0.04,
    color: "#000",
  },

  forgot: {
    alignSelf: "flex-end",
    marginRight: 20,
    marginTop: 5,
    color: "#828282",
  },
  mainContainer: {
    height: height * 0.35,
    backgroundColor: "#00000030",
  },
  container: {
    height: height * 0.25,
    justifyContent: "center",
    alignItems: "center",
  },
  container1: {
    height: height * 0.75,
    justifyContent: "center",
    alignItems: "center",
  },
  googleIcon: {
    height: height * 0.05,
    width: width * 0.11,
    marginHorizontal: width * 0.05,
  },
  line: {
    width: width * 0.25,
    height: 2,
    backgroundColor: "#E5E5E5",
  },
  text: { fontSize: 14, color: "#00000075", fontWeight: "800" },
  text1: {
    fontSize: 20,
    color: "#333333",
    fontWeight: "500",
  },

  viewMain: {
    flexDirection: "row",
    alignItems: "center",
    width: width * 0.9,
    height: height * 0.06,
    borderRadius: 12,
    paddingHorizontal: width * 0.04,
    marginTop: height * 0.01,
    elevation: 0.1,
    backgroundColor: "#fff",
  },
  nextBtn: {
    height: height * 0.02,
    width: width * 0.05,
    marginLeft: width * 0.02,
  },
});
