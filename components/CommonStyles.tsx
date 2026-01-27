import { StyleSheet } from "react-native";
import { height, width } from "./configFile";

export const CommonStyles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: "#EAF4EF",
  },
  container: {
    height: height * 0.99,
    backgroundColor: "#EAF4EF",
  },
  pageStyle: {
    paddingHorizontal: width * 0.05,
  },
  rowContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  inputfieldImage: {
    height: 15,
    width: 15,
  },
  TextFieldHeader: {
    fontSize: 18,
    color: "#000",
    fontWeight: "500",
  },
  TextInput: {
    borderColor: "#00000080",
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: width * 0.04,
    marginVertical: height * 0.01,
    height: height * 0.07,
  },
  TextInputField: {
    width: width * 0.7,
    fontSize: 14,
    color: "#000",
  },
  TextInputContainer:{
    marginVertical:height*0.01
  }
});
