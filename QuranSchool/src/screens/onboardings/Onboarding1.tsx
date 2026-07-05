import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { ChevronRight } from "lucide-react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../../navigation/AppNavigator";

import { IslamicPattern, SirajLogo,PageDots } from "../../components/Shared";
import { G, G_DARK, GOLD ,G_LIGHT} from "../../theme/colors";
import { TeacherIllustration } from "../../components/Illustrations";



type Props = NativeStackScreenProps<RootStackParamList, "Onboarding1">;

export default function Onboarding1({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <IslamicPattern onDark={false} />

      {/* Illustration placeholder zone — drop your teacher illustration image/SVG here */}
      <View style={styles.illustrationZone}>
  <TeacherIllustration />
</View>

      <View style={styles.content}>
        <View style={styles.goldBar} />
        <Text style={styles.heading}>أدِر المدرسة القرآنية الخاصة بك بسهولة</Text>
        <Text style={styles.body}>
          تتبَّع الطلاب والمعلمين والحضور ومستوى الحفظ من مكان واحد.
        </Text>

        <View style={styles.navRow}>
          <PageDots count={3} active={0} />
          <TouchableOpacity
            style={styles.nextBtn}
            onPress={() => navigation.navigate("Onboarding2")}
          >
            <Text style={styles.nextText}>Next</Text>
            <ChevronRight size={15} color="white" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
  illustrationZone: { height: 260},
  content: { flex: 1, paddingHorizontal: 32, paddingTop: 32, paddingBottom: 40 },
  goldBar: { width: 36, height: 3, backgroundColor: GOLD, borderRadius: 2, marginBottom: 16 },
  heading: {
    fontWeight: "bold",
    textAlign: "right",
    color: "#1C2B1C",
    fontSize: 21,
    lineHeight: 32,
    marginBottom: 12,
  },
  body: { textAlign: "right", color: "#6B7280", fontSize: 14, lineHeight: 22, flex: 1 },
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