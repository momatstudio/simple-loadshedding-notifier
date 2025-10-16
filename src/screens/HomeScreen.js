import { View, Text, StyleSheet } from "react-native";
import React from "react";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.subHeader1}>
          <Text style={styles.title}>Loadshedding Notifier</Text>
          <Text style={styles.optionIcon}>icon</Text>
        </View>

        <View style={styles.nav}>
          <View
            style={{
              backgroundColor: "white",
              height: 50,
              width: "50%",
              justifyContent: "center",
            }}
          >
            <Text style={{ fontWeight: "bold" }}>Schedule</Text>
          </View>
          <View
            style={{
              height: 50,
              width: "50%",
              justifyContent: "center",
            }}
          >
            <Text style={{ fontWeight: "bold" }}>Tweets</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // width: "90%",
  },
  header: {
    height: 100,
    width: "100%",
    backgroundColor: "#00D5FF",
    paddingLeft: 10,
    paddingRight: 10,
  },
  subHeader1: {
    height: 50,
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingLeft: 10,
    paddingRight: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
  },
  optionIcon: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
  },
  nav: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    height: 50,
  },
});
