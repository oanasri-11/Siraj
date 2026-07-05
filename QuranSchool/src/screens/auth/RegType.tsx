import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { ArrowLeft, ChevronRight, BookOpen, GraduationCap } from "lucide-react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../../navigation/AppNavigator";
import { IslamicPattern, SirajLogo } from "../../components/Shared";
import { G, G_DARK, GOLD } from "../../theme/colors";

type Props = NativeStackScreenProps<RootStackParamList, "RegisterType">;

export default function RegTypeScreen({ navigation }: Props) {
  return (
    <LinearGradient colors={[G, G_DARK]} style={styles.container}>
      <IslamicPattern onDark />

      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <ArrowLeft size={18} color="white" />
      </TouchableOpacity>

      <View style={styles.content}>
        <SirajLogo size={68} />
        <Text style={styles.title}>انضم إلى سراج</Text>
        <Text style={styles.subtitle}>اختر دورك لإنشاء حسابك</Text>

        <View style={{ width: "100%", gap: 16 }}>
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate("RegisterTeacher")}
          >
            <View style={[styles.iconBox, { backgroundColor: GOLD }]}>
              <BookOpen size={24} color="#1C2B1C" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>أنا معلم</Text>
              <Text style={styles.cardSubtitle}>إدارة الطلاب وتتبُّع تقدُّمهم</Text>
            </View>
            <ChevronRight size={18} color="rgba(255,255,255,0.55)" style={{ transform: [{ rotate: "180deg" }] }} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate("RegisterStudent")}
          >
            <View style={[styles.iconBox, { backgroundColor: "rgba(255,255,255,0.9)" }]}>
              <GraduationCap size={24} color={G} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>أنا طالب</Text>
              <Text style={styles.cardSubtitle}>تعلَّم وتابع مستوى حفظك</Text>
            </View>
            <ChevronRight size={18} color="rgba(255,255,255,0.55)" style={{ transform: [{ rotate: "180deg" }] }} />
          </TouchableOpacity>
        </View>

        <View style={styles.footerRow}>
          <Text style={styles.footerText}>هل لديك حساب بالفعل؟ </Text>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.footerLink}>سجِّل الدخول</Text>
          </TouchableOpacity>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  backBtn: {
    marginTop: 56,
    marginLeft: 24,
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: "rgba(255,255,255,0.14)",
    alignItems: "center",
    justifyContent: "center",
  },
  content: { flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 32, paddingBottom: 64 },
  title: { color: "white", fontSize: 24, fontWeight: "bold", marginTop: 24, marginBottom: 6, textAlign: "center" },
  subtitle: { color: "white", opacity: 0.7, fontSize: 13, marginBottom: 36, textAlign: "center" },
  card: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 16,
    padding: 20,
    backgroundColor: "rgba(255,255,255,0.11)",
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },
  iconBox: { width: 54, height: 54, borderRadius: 17, alignItems: "center", justifyContent: "center" },
  cardTitle: { color: "white", fontWeight: "bold", fontSize: 16, textAlign: "right" },
  cardSubtitle: { color: "white", opacity: 0.65, fontSize: 12, marginTop: 2, textAlign: "right" },
  footerRow: { flexDirection: "row", marginTop: 36 },
  footerText: { color: "white", opacity: 0.6, fontSize: 13 },
  footerLink: { color: "white", fontWeight: "600", fontSize: 13, textDecorationLine: "underline" },
});