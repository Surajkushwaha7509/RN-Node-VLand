import { Tabs } from "expo-router";
import React from "react";
import { Image, Pressable, View } from "react-native";

export default function TabLayout() {
  const TabIcon = ({ source, focused }: any) => (
    <View
      style={{
        paddingTop: 6,
        borderTopWidth: focused ? 3 : 0,
        borderTopColor: focused ? "#00BCE6" : "transparent",
      }}
    >
      <Image
        source={source}
        resizeMode="contain"
        style={{ height: 25, width: 25 }}
        tintColor={focused ? "#00BCE6" : "#000"}
      />
    </View>
  );
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#00BCE6",
        tabBarInactiveTintColor: "#000",
        tabBarStyle: {
          backgroundColor: "#fff",
          height: 80,
          justifyContent: "center",
          alignItems: "center",
          alignSelf: "center",
          borderTopColor: "#A6A6A6",
          borderTopWidth: 0.5,
        },
        tabBarItemStyle: {},
        tabBarLabelStyle: {
          fontSize: 12,
          marginTop: 5,
        },
      }}
      initialRouteName="Home/index"
    >
      <Tabs.Screen
        name="Event"
        options={{
          title: "Event"
        }}
      />

      <Tabs.Screen
        name="Search"
        options={{
          title: "Search",
        }}
      />


      <Tabs.Screen
        name="Favourites"
        options={{
          title: "Favourites"
        }}
      />

      <Tabs.Screen
        name="Profile"
        options={{
          title: "Profile"
        }}
      />
    </Tabs>
  );
}
