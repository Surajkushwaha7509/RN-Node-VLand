import { height, width } from "@/components/configFile";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const events = [
  {
    id: "1",
    title: "ADICTO: Berlin Festival",
    date: "24.02.2022 – 26.02.2022",
    price: "€30 – €100",
    location: "Berlin, Germany",
    tags: ["Workshop", "Bachata"],
    image: "https://via.placeholder.com/80",
  },
  {
    id: "2",
    title: "Bachata: Open level",
    date: "27.02.2022 @8pm",
    price: "€12",
    location: "Berlin, Germany",
    tags: ["Course", "Bachata"],
    image: "https://via.placeholder.com/80",
  },
  {
    id: "3",
    title: "ADICTO: Berlin Festival",
    date: "24.02.2022 – 26.02.2022",
    price: "€30 – €100",
    location: "Berlin, Germany",
    tags: ["Workshop", "Bachata"],
    image: "https://via.placeholder.com/80",
  },
  {
    id: "4",
    title: "Bachata: Open level",
    date: "27.02.2022 @8pm",
    price: "€12",
    location: "Berlin, Germany",
    tags: ["Course", "Bachata"],
    image: "https://via.placeholder.com/80",
  },
  {
    id: "5",
    title: "ADICTO: Berlin Festival",
    date: "24.02.2022 – 26.02.2022",
    price: "€30 – €100",
    location: "Berlin, Germany",
    tags: ["Workshop", "Bachata"],
    image: "https://via.placeholder.com/80",
  },
  {
    id: "6",
    title: "Bachata: Open level",
    date: "27.02.2022 @8pm",
    price: "€12",
    location: "Berlin, Germany",
    tags: ["Course", "Bachata"],
    image: "https://via.placeholder.com/80",
  },
  {
    id: "7",
    title: "ADICTO: Berlin Festival",
    date: "24.02.2022 – 26.02.2022",
    price: "€30 – €100",
    location: "Berlin, Germany",
    tags: ["Workshop", "Bachata"],
    image: "https://via.placeholder.com/80",
  },
  {
    id: "8",
    title: "Bachata: Open level",
    date: "27.02.2022 @8pm",
    price: "€12",
    location: "Berlin, Germany",
    tags: ["Course", "Bachata"],
    image: "https://via.placeholder.com/80",
  },
  {
    id: "9",
    title: "ADICTO: Berlin Festival",
    date: "24.02.2022 – 26.02.2022",
    price: "€30 – €100",
    location: "Berlin, Germany",
    tags: ["Workshop", "Bachata"],
    image: "https://via.placeholder.com/80",
  },
  {
    id: "10",
    title: "Bachata: Open level",
    date: "27.02.2022 @8pm",
    price: "€12",
    location: "Berlin, Germany",
    tags: ["Course", "Bachata"],
    image: "https://via.placeholder.com/80",
  },
];

const WelcomScreen = () => {
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    const saved = await AsyncStorage.getItem("favorites");
    if (saved) setFavorites(JSON.parse(saved));
  };

  const toggleFavorite = async (id: string) => {
    let updated = [...favorites];

    if (favorites.includes(id)) {
      updated = updated.filter((item) => item !== id);
    } else {
      updated.push(id);
    }

    setFavorites(updated);
    await AsyncStorage.setItem("favorites", JSON.stringify(updated));
  };

  const renderItem = ({ item }: any) => {
    const isFav = favorites.includes(item.id);
    return (
      <View style={styles.card}>
        <Image source={{ uri: item.image }} style={styles.image} />

        <View style={{ flex: 1 }}>
          <Text style={styles.title}>{item.title}</Text>

          <Text style={styles.date}>{item.date}</Text>

          <Text style={styles.price}>{item.price}</Text>

          <View style={styles.tagRow}>
            {item.tags.map((tag: string) => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.right}>
          <Text style={styles.location}>{item.location}</Text>

          <View style={styles.iconRow}>
            <Ionicons name="share-outline" size={20} />
            <Pressable onPress={() => toggleFavorite(item.id)}>
              <Ionicons
                name={isFav ? "heart" : "heart-outline"}
                size={22}
                color={isFav ? "red" : "black"}
                style={{ marginLeft: 10 }}
              />
            </Pressable>
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.hello}>Hello Renzo!</Text>
      <Text style={styles.sub}>Are you ready to dance?</Text>
      <View
        style={{
          flex: 1,
          backgroundColor: "#F2F2F2",
          paddingHorizontal: width * 0.04,
          paddingVertical: height * 0.01,
        }}
      >
        <FlatList
          data={events}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
};

export default WelcomScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // padding: 20,
    backgroundColor: "#fff",
  },

  hello: {
    fontSize: 28,
    fontWeight: "700",
    paddingHorizontal: width * 0.04,
  },

  sub: {
    color: "gray",
    marginBottom: 20,
    paddingHorizontal: width * 0.04,
  },

  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 15,
    marginBottom: 15,
  },

  image: {
    height: 70,
    width: 70,
    borderRadius: 10,
    marginRight: 10,
    borderWidth: 1,
    borderColor: "red",
  },

  title: {
    fontWeight: "600",
  },

  date: {
    color: "#2ED47A",
    fontSize: 12,
  },

  price: {
    fontSize: 12,
    color: "gray",
  },

  tagRow: {
    flexDirection: "row",
    marginTop: 5,
  },

  tag: {
    backgroundColor: "#eee",
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
    marginRight: 5,
  },

  tagText: {
    fontSize: 10,
  },

  right: {
    alignItems: "flex-end",
    justifyContent: "flex-end",
  },

  location: {
    fontSize: 11,
    color: "gray",
  },

  iconRow: {
    flexDirection: "row",
    marginTop: height * 0.01,
  },
});
