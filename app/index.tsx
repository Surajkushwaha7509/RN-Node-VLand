import { CommonStyles } from "@/components/CommonStyles";
import { height, width } from "@/components/configFile";
import { router } from "expo-router";
import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const index = () => {
  return (
    <SafeAreaView style={CommonStyles.mainContainer}>
      <View style={[CommonStyles.container, styles.container]}>
        <Image
          source={require("../assets/images/splash.png")}
          style={styles.splash}
          resizeMode="contain"
        />
        <Pressable
          onPress={() => router.replace("/WelcomScreen")}
          style={{
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "#4CAF50",
            width: width * 0.9,
            height: height * 0.06,
            borderRadius: 12,
            top: height * 0.25,
          }}
        >
          <Text style={{ fontSize: 16, color: "#fff", fontWeight: "800" }}>
            Get Started
          </Text>
          <Image
            source={require("../assets/images/nextBtn.png")}
            style={styles.nextBtn}
            resizeMode="contain"
          />
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default index;

const styles = StyleSheet.create({
  nextBtn: {
    height: height * 0.03,
    width: width * 0.07,
    marginLeft: width * 0.02,
  },
  splash: {
    height: height * 0.4,
    width: width * 0.9,
  },
  container: {
    justifyContent: "center",
    alignItems: "center",
  },
});
