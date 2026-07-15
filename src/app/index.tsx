import { router } from "expo-router";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Index() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Kemba Keja</Text>
        <Text style={styles.subtitle}>
          Find rentals, manage properties and connect with tenants.
        </Text>

        <Text style={styles.choose}>Continue as</Text>
      </View>

      <View style={styles.cards}>
        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push("/(tenant)/home")}
        >
          <Text style={styles.icon}>🏠</Text>
          <Text style={styles.cardTitle}>Tenant</Text>
          <Text style={styles.cardDescription}>
            Browse houses, save favourites and chat with landlords.
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push("/(landlord)/home")}
        >
          <Text style={styles.icon}>🏢</Text>
          <Text style={styles.cardTitle}>Landlord</Text>
          <Text style={styles.cardDescription}>
            Manage properties, tenants and rental payments.
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push("/(agent)/home")}
        >
          <Text style={styles.icon}>🤝</Text>
          <Text style={styles.cardTitle}>Agent</Text>
          <Text style={styles.cardDescription}>
            List houses, connect clients and manage viewings.
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const PRIMARY = "#1E88E5";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    paddingHorizontal: 20,
  },

  header: {
    marginTop: 50,
    marginBottom: 30,
  },

  title: {
    fontSize: 34,
    fontWeight: "700",
    color: PRIMARY,
  },

  subtitle: {
    marginTop: 10,
    fontSize: 16,
    color: "#666",
    lineHeight: 24,
  },

  choose: {
    marginTop: 35,
    fontSize: 22,
    fontWeight: "600",
    color: "#222",
  },

  cards: {
    gap: 18,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 22,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 4,
    },
  },

  icon: {
    fontSize: 38,
    marginBottom: 12,
  },

  cardTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#222",
  },

  cardDescription: {
    marginTop: 8,
    fontSize: 15,
    color: "#666",
    lineHeight: 22,
  },
});