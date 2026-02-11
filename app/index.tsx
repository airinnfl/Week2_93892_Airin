import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <ScrollView style={styles.container}>
      {/* Profile Airin */}
      <View style={styles.card}>
        <Image source={require("../assets/Airin.jpeg")} style={styles.image} />
        <Text style={styles.name}>Airin Frantrishia</Text>
        <Text style={styles.info}>00000093892</Text>
      </View>

      {/* Profile Fedora */}
      <View style={styles.card}>
        <Image source={require("../assets/Fedora.jpeg")} style={styles.image} />
        <Text style={styles.name}>Fedora Anestasia</Text>
        <Text style={styles.info}>00000091646</Text>
      </View>

      {/* Profile Davis */}
      <View style={styles.card}>
        <Image source={require("../assets/Davis.jpeg")} style={styles.image} />
        <Text style={styles.name}>Davis Ariel</Text>
        <Text style={styles.info}>00000094994</Text>
      </View>

      {/* Profile Bryan */}
      <View style={styles.card}>
        <Image source={require("../assets/Bryan.jpeg")} style={styles.image} />
        <Text style={styles.name}>Benedict Bryan</Text>
        <Text style={styles.info}>00000094709</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 50,
    padding: 20,
  },
  card: {
    alignItems: "center",
    marginBottom: 30,
    backgroundColor: "#f2f2f2",
    padding: 20,
    borderRadius: 15,
  },
  image: {
    width: 150,
    height: 150,
    borderRadius: 75,
    resizeMode: "cover",
    marginBottom: 10,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
  },
  info: {
    fontSize: 14,
    color: "gray",
  },
});
