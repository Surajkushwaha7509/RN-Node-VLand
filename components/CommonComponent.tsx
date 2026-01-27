import { Image } from "expo-image";
import { Keyboard, Text, TextInput, View } from "react-native";
import { CommonStyles } from "./CommonStyles";

interface props {
  TextFieldHeader: string;
  image: any;
  placeholder: string;
  keyboardType: any;
  onChangeText?: (text: string) => void;
  value?: string;
}

export const InputField = ({
  TextFieldHeader,
  image,
  placeholder,
  keyboardType,
  onChangeText,
  value,
}: props) => {
  return (
    <View style={CommonStyles.TextInputContainer}>
      <Text style={CommonStyles.TextFieldHeader}>{TextFieldHeader}</Text>
      <View style={[[CommonStyles.rowContainer, CommonStyles.TextInput]]}>
        <TextInput
          placeholder={placeholder}
          keyboardType={keyboardType}
          placeholderTextColor={"#00000099"}
          style={CommonStyles.TextInputField}
          onSubmitEditing={Keyboard.dismiss}
          onChangeText={onChangeText}
          value={value}
        />
        <Image
          source={image}
          contentFit="contain"
          style={CommonStyles.inputfieldImage}
          tintColor={"#00000060"}
        />
      </View>
    </View>
  );
};
