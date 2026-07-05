import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Mail, Lock, Check } from "lucide-react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../../navigation/AppNavigator";
import { IslamicPattern, SirajLogo, FieldInput, PrimaryBtn, OutlineBtn } from "../../components/Shared";
import { G, G_DARK } from "../../theme/colors";

type Props = NativeStackScreenProps<RootStackParamList, "Login">;

export default function LoginScreen({ navigation }: Props) {
  const [remember, setRemember] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ flexGrow: 1 }}>
      <LinearGradient colors={[G, G_DARK]} style={styles.header}>
        <IslamicPattern onDark />
        <View style={styles.headerContent}>
          <SirajLogo size={60} />
          <Text style={styles.headerTitle}>مرحباً بعودتك</Text>
          <Text style={styles.headerSubtitle}>سجِّل الدخول إلى حساب سراج</Text>
        </View>
      </LinearGradient>

      <View style={styles.form}>
        <Text style={styles.formTitle}>تسجيل الدخول</Text>

        <View style={{ gap: 12, marginBottom: 16 }}>
          <FieldInput
            icon={<Mail size={18} color="#6B9E7B" />}
            placeholder="البريد الإلكتروني"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />
          <FieldInput
            icon={<Lock size={18} color="#6B9E7B" />}
            placeholder="كلمة المرور"
            secure
            value={password}
            onChangeText={setPassword}
          />
        </View>

        <View style={styles.rememberRow}>
          <TouchableOpacity
            style={[styles.checkbox, remember && { backgroundColor: G, borderColor: G }]}
            onPress={() => setRemember((r) => !r)}
          >
            {remember && <Check size={13} color="white" />}
          </TouchableOpacity>
          <Text style={styles.rememberText}>تذكَّرني</Text>
          <View style={{ flex: 1 }} />
          <TouchableOpacity>
            <Text style={styles.forgotText}>نسيت كلمة المرور؟</Text>
          </TouchableOpacity>
        </View>

        <View style={{ gap: 12 }}>
          <PrimaryBtn onPress={() => navigation.replace("Splash")}>دخول</PrimaryBtn>
          <OutlineBtn onPress={() => navigation.replace("Splash")}>متابعة كضيف</OutlineBtn>
        </View>

        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>أو</Text>
          <View style={styles.dividerLine} />
        </View>

        <View style={styles.footerRow}>
          <Text style={styles.footerText}>ليس لديك حساب؟ </Text>
          <TouchableOpacity onPress={() => navigation.navigate("RegisterType")}>
  <Text style={styles.footerLink}>إنشاء حساب</Text>
</TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
  header: { borderBottomLeftRadius: 36, borderBottomRightRadius: 36, paddingTop: 60, paddingBottom: 40 },
  headerContent: { alignItems: "center", paddingTop: 16 },
  headerTitle: { color: "white", fontWeight: "bold", marginTop: 16, fontSize: 22 },
  headerSubtitle: { color: "white", fontSize: 13, marginTop: 4, opacity: 0.7 },
  form: { paddingHorizontal: 32, paddingTop: 32, paddingBottom: 40 },
  formTitle: { fontSize: 20, fontWeight: "bold", color: "#1C2B1C", textAlign: "right", marginBottom: 24 },
  rememberRow: { flexDirection: "row-reverse", alignItems: "center", marginBottom: 28, gap: 10 },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#CBD5E1",
    alignItems: "center",
    justifyContent: "center",
  },
  rememberText: { fontSize: 13, color: "#4B5563" },
  forgotText: { fontSize: 13, fontWeight: "600", color: G },
  dividerRow: { flexDirection: "row", alignItems: "center", gap: 10, marginVertical: 24 },
  dividerLine: { flex: 1, height: 1, backgroundColor: "#F3F4F6" },
  dividerText: { fontSize: 11, color: "#9CA3AF" },
  footerRow: { flexDirection: "row", justifyContent: "center" },
  footerText: { fontSize: 13, color: "#6B7280" },
  footerLink: { fontSize: 13, fontWeight: "600", color: G },
});