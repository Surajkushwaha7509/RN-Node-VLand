import { InputField } from "@/components/CommonComponent";
import { CommonStyles } from "@/components/CommonStyles";
import HeaderScreen from "@/components/Header/HeaderScreen";
import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Props = {};

const CreateAccount = (props: Props) => {
  const [fullName, setFullName] = useState("");
  return (
    <SafeAreaView style={CommonStyles.mainContainer}>
      <View style={[CommonStyles.container]}>
        <HeaderScreen />
        <View style={CommonStyles.pageStyle}>
          <Text style={styles.PersonalDetails}>Personal Details</Text>
          <InputField
            TextFieldHeader="Full Name"
            keyboardType="default"
            placeholder="Ex.Kanha Meena"
            image={require("../assets/images/userIcon.png")}
            onChangeText={setFullName}
            value={fullName}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default CreateAccount;

const styles = StyleSheet.create({
  PersonalDetails: {
    fontSize: 30,
    color: "#000",
    fontWeight: "500",
  },
});
