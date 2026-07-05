import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Check } from "lucide-react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../../navigation/AppNavigator";
import { IslamicPattern, PageDots, PrimaryBtn } from "../../components/Shared";
import { G, G_LIGHT, GOLD } from "../../theme/colors";
import { DashboardIllustration } from "../../components/Illustrations";

type Props = NativeStackScreenProps<RootStackParamList, "Onboarding3">;

const ITEMS = [
  "تتبُّع الحضور الذكي",
  "جدولة الفصول الدراسية",
  "تقارير التقدم التفصيلية",
  "التواصل بين المعلم والطالب",
];

export default function Onboarding3({ navigation }: Props) {
  const goLogin = () => navigation.replace("Login");

  return (
    <View style={styles.container}>
      <IslamicPattern onDark={false} />

      <View style={styles.illustrationZone}>
  <DashboardIllustration />
</View>

      <View style={styles.content}>
        <View style={styles.goldBar} />
        <Text style={styles.heading}>كلُّ شيء في مكان واحد</Text>
        <Text style={styles.body}>
          الحضور والفصول والتقارير والتواصل السلس بين المعلمين والطلاب — كلها في سراج.
        </Text>

        <View style={styles.list}>
          {ITEMS.map((item) => (
            <View key={item} style={styles.listRow}>
              <View style={styles.checkCircle}>
                <Check size={13} color={G} />
              </View>
              <Text style={styles.listText}>{item}</Text>
            </View>
          ))}
        </View>

        <View style={styles.spacer} />

        <View style={styles.topRow}>
          <PageDots count={3} active={2} />
          <TouchableOpacity onPress={goLogin}>
            <Text style={styles.skipText}>تخطّ</Text>
          </TouchableOpacity>
        </View>
        <PrimaryBtn onPress={goLogin}>ابدأ الآن</PrimaryBtn>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
  illustrationZone: { height: 255 },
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
  list: { gap: 10 },
  listRow: { flexDirection: "row-reverse", alignItems: "center", gap: 12 },
  checkCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: G_LIGHT,
    alignItems: "center",
    justifyContent: "center",
  },
  listText: { fontSize: 14, color: "#374151" },
  spacer: { flex: 1 },
  topRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 12 },
  skipText: { fontSize: 14, color: "#9CA3AF", fontWeight: "500" },
});