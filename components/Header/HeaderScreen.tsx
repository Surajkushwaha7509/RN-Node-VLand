import { Image } from "expo-image";
import React from "react";
import { Pressable, Text, View } from "react-native";
import { styles } from "./HeaderStyle";

type Props = {
  headerText?: string;
  image?: React.ReactNode;
  handleBtn?: () => void;
};

const HeaderScreen: React.FC<Props> = ({
  headerText = "",
  handleBtn,
  image,
}) => {
  return (
    <View style={styles.HomeView}>
      <View style={styles.BackTextView}>
        <Pressable style={styles.backView} onPress={handleBtn}>
          <Image
            source={require("../../assets/images/Header/backIcon.png")}
            style={styles.Icon1}
            contentFit="contain"
          />
        </Pressable>

        <Text style={styles.headerText} numberOfLines={1} ellipsizeMode="tail">
          {headerText}
        </Text>
      </View>

      <View>
        {image ? (
          image
        ) : (
          <View style={styles.backView}>
            <Image
              source={require("../../assets/images/splash.png")}
              style={styles.splash}
            />
          </View>
        )}
      </View>
    </View>
  );
};

export default HeaderScreen;
