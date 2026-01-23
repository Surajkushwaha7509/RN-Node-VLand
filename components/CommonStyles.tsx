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
  rowContainer:{
    flexDirection:"row",
    justifyContent:"space-between",
    alignItems:"center"
  }
});
