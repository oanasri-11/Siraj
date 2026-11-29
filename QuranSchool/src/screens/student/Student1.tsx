import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function Student1() {
	return (
		<View style={styles.container}>
			<Text style={styles.title}>Quran Tracker</Text>
			<Text style={styles.subtitle}>Student dashboard is ready.</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		alignItems: "center",
		justifyContent: "center",
		backgroundColor: "#FFFFFF",
		padding: 24,
	},
	title: {
		fontSize: 24,
		fontWeight: "700",
		color: "#1C2B1C",
		marginBottom: 8,
	},
	subtitle: {
		fontSize: 14,
		color: "#6B7280",
	},
});
