import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { IslamicPattern, SirajLogo } from "../../components/Shared";
import type { RootStackParamList } from "../../navigation/AppNavigator";
import { G, G_DARK, GOLD } from "../../theme/colors";

type Props = NativeStackScreenProps<RootStackParamList, "Splash">;

export default function SplashScreen({ navigation }: Props) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setProgress((p) => Math.min(p + 1, 3)), 700);
    const timer = setTimeout(() => navigation.replace("Onboarding1"), 3200);
    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [navigation]);

  return (
    <LinearGradient colors={[G, G_DARK]} style={styles.container}>
      <IslamicPattern onDark />

      <View style={styles.center}>
        <SirajLogo size={84} />
        <Text style={styles.arabicTitle}>سراج</Text>
        <Text style={styles.title}>SIRAJ</Text>
        <View style={styles.divider} />
        <Text style={styles.subtitle}>QURAN SCHOOL MANAGEMENT</Text>
      </View>

      <View style={styles.dotsRow}>
        {[0, 1, 2, 3].map((i) => (
          <View
            key={i}
            style={[
              styles.dot,
              { backgroundColor: i <= progress ? GOLD : "rgba(255,255,255,0.25)" },
            ]}
          />
        ))}
      </View>
      <Text style={styles.version}>VERSION 1.0.0</Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  center: { alignItems: "center", gap: 16 },
  arabicTitle: { color: "white", fontWeight: "bold", fontSize: 40, letterSpacing: 8, marginTop: 8 },
  title: { color: "white", fontWeight: "bold", letterSpacing: 6, fontSize: 17, marginTop: 4 },
  divider: { width: 52, height: 2, backgroundColor: GOLD, opacity: 0.6, marginVertical: 12 },
  subtitle: { color: "white", opacity: 0.7, fontSize: 12, letterSpacing: 2 },
  dotsRow: { position: "absolute", bottom: 80, flexDirection: "row", gap: 10 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  version: { position: "absolute", bottom: 40, color: "white", opacity: 0.3, fontSize: 11, letterSpacing: 1 },
});