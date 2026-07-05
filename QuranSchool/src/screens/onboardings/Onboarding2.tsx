import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { ChevronRight } from "lucide-react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../../navigation/AppNavigator";
import { IslamicPattern, PageDots } from "../../components/Shared";
import { G, G_LIGHT, GOLD } from "../../theme/colors";
import { QuranProgressIllustration } from "../../components/Illustrations";

type Props = NativeStackScreenProps<RootStackParamList, "Onboarding2">;

const FEATURES = ["تتبُّع السور", "المراجعة اليومية", "الإنجازات", "التقارير"];

export default function Onboarding2({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <IslamicPattern onDark={false} />

      <View style={styles.illustrationZone}>
  <QuranProgressIllustration />
</View>

      <View style={styles.content}>
        <View style={styles.goldBar} />
        <Text style={styles.heading}>راقِب تقدُّم الحفظ</Text>
        <Text style={styles.body}>
          سجِّل السور والآيات والمراجعات اليومية وإنجازات الطلاب بتتبُّع بصري رائع.
        </Text>

        <View style={styles.pillsRow}>
          {FEATURES.map((f) => (
            <View key={f} style={styles.pill}>
              <Text style={styles.pillText}>{f}</Text>
            </View>
          ))}
        </View>

        <View style={styles.spacer} />

        <View style={styles.navRow}>
          <PageDots count={3} active={1} />
          <TouchableOpacity
            style={styles.nextBtn}
            onPress={() => navigation.navigate("Onboarding3")}
          >
            <Text style={styles.nextText}>التالي</Text>
            <ChevronRight size={15} color="white" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
  illustrationZone: { height: 268,},
  content: { flex: 1, paddingHorizontal: 32, paddingTop: 32, paddingBottom: 40 },
  goldBar: { width: 36, height: 3, backgroundColor: GOLD, borderRadius: 2, marginBottom: 16 },
  heading: {
    fontWeight: "bold",
    textAlign: "right",
    color: "#1C2B1C",
    fontSize: 21,
    lineHeight: 32,
    marginBottom: 10,
  },
  body: { textAlign: "right", color: "#6B7280", fontSize: 14, lineHeight: 22, marginBottom: 16 },
  pillsRow: { flexDirection: "row", flexWrap: "wrap", gap: 8, justifyContent: "flex-end" },
  pill: { backgroundColor: G_LIGHT, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 6 },
  pillText: { fontSize: 12, fontWeight: "600", color: G },
  spacer: { flex: 1 },
  navRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingTop: 24 },
  nextBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingVertical: 12,
    paddingHorizontal: 28,
    backgroundColor: G,
    borderRadius: 16,
  },
  nextText: { color: "white", fontWeight: "600", fontSize: 14 },
});