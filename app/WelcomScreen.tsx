import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";
import { CommonStyles } from "@/components/CommonStyles";
import { SafeAreaView } from "react-native-safe-area-context";
import { height, width } from "@/components/configFile";
import { router } from "expo-router";

type Props = {};

const WelcomScreen = (props: Props) => {
  return (
    <SafeAreaView style={CommonStyles.mainContainer}>
      <View style={[CommonStyles.container, styles.container]}>
        <Image
          source={require("../assets/images/splash.png")}
          style={styles.splash}
          resizeMode="contain"
        />
        <Text
          style={{  
            fontSize: 35,
            color: "#000",
            fontWeight: "bold",
            marginBottom: height * 0.02,
          }}
        >
          Welcome to VLand
        </Text>
        <Pressable style={styles.viewMain} onPress={()=>router.replace("/CreateAccount")}>
          <Text style={styles.text}>Create a New Account</Text>
          <Image
            source={require("../assets/images/userIcon.png")}
            style={styles.nextBtn}
            resizeMode="contain"
            tintColor={"#00000075"}
          />
        </Pressable>
        <Pressable style={styles.viewMain}>
          <Text style={styles.text}>Login to VLand</Text>
          <Image
            source={require("../assets/images/nextBtn.png")}
            style={styles.nextBtn}
            resizeMode="contain"
            tintColor={"#00000075"}
          />
        </Pressable>
        <View
          style={[
            CommonStyles.rowContainer,
            { width: width * 0.85, marginVertical: height * 0.1 },
          ]}
        >
          <View style={styles.line} />
          <Text style={styles.text}>OR USING</Text>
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

export default WelcomScreen;

const styles = StyleSheet.create({
  googleIcon: {
    height: height * 0.05,
    width: width * 0.11,
    marginHorizontal: width * 0.05,
  },
  line: {
    width: width * 0.3,
    height: 2,
    backgroundColor: "#E5E5E5",
  },
  text: { fontSize: 14, color: "#00000075", fontWeight: "800" },
  viewMain: {
    flexDirection: "row",
    alignItems: "center",
    width: width * 0.9,
    height: height * 0.06,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#00000075",
    paddingHorizontal: width * 0.04,
    marginTop: height * 0.03,
  },
  nextBtn: {
    height: height * 0.02,
    width: width * 0.05,
    marginLeft: width * 0.02,
  },
  splash: {
    height: height * 0.25,
    width: width * 0.52,
  },
  container: {
    justifyContent: "center",
    alignItems: "center",
  },
});
