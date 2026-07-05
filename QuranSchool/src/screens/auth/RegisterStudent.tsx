import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { ArrowLeft, GraduationCap, User, Calendar, Phone, Mail, Lock, Users, Check } from "lucide-react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../../navigation/AppNavigator";
import { IslamicPattern, FieldInput, SelectField, Divider, PrimaryBtn } from "../../components/Shared";
import { BLUE } from "../../theme/colors";

type Props = NativeStackScreenProps<RootStackParamList, "RegisterStudent">;

export default function RegisterStudentScreen({ navigation }: Props) {
  const [teacher, setTeacher] = useState("");

  return (
    <ScrollView style={styles.container}>
      <LinearGradient colors={["#1A5C9A", "#1e3a8a"]} style={styles.header}>
        <IslamicPattern onDark />
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <ArrowLeft size={18} color="white" />
        </TouchableOpacity>
        <View style={styles.headerRow}>
          <View style={styles.headerIconBox}>
            <GraduationCap size={18} color={BLUE} />
          </View>
          <Text style={styles.headerKicker}>التسجيل كـ</Text>
        </View>
        <Text style={styles.headerTitle}>حساب طالب</Text>
        <Text style={styles.headerSubtitle}>ابدأ رحلتك في تعلُّم القرآن</Text>
      </LinearGradient>

      <View style={styles.form}>
        <View style={{ gap: 12 }}>
          <FieldInput icon={<User size={18} color="#6B9E7B" />} placeholder="الاسم الكامل" />
          <FieldInput icon={<Calendar size={18} color="#6B9E7B" />} placeholder="العمر" keyboardType="numeric" />

          <Divider label="ولي الأمر" />

          <FieldInput icon={<User size={18} color="#6B9E7B" />} placeholder="اسم ولي الأمر" />
          <FieldInput icon={<Phone size={18} color="#6B9E7B" />} placeholder="رقم هاتف ولي الأمر" keyboardType="phone-pad" />

          <Divider label="تفاصيل الحساب" />

          <FieldInput icon={<Mail size={18} color="#6B9E7B" />} placeholder="البريد الإلكتروني" keyboardType="email-address" />
          <FieldInput icon={<Lock size={18} color="#6B9E7B" />} placeholder="كلمة المرور" secure />
          <FieldInput icon={<Lock size={18} color="#6B9E7B" />} placeholder="تأكيد كلمة المرور" secure />
          <SelectField
            icon={<Users size={18} color="#6B9E7B" />}
            placeholder="اختر المعلم"
            value={teacher}
            onSelect={setTeacher}
            options={["الشيخ أحمد القاسمي", "الأستاذ يوسف إبراهيم", "الأستاذة فاطمة حسن", "الشيخ عمر عبدالله", "الأستاذ خالد منصور"]}
          />
        </View>

        <View style={styles.noteBox}>
          <Check size={15} color={BLUE} style={{ marginTop: 1 }} />
          <Text style={styles.noteText}>سيتم إشعار معلمك وسيحتاج إلى الموافقة على تسجيلك في الفصل.</Text>
        </View>

        <View style={{ marginTop: 20, gap: 12 }}>
          <PrimaryBtn color={BLUE} onPress={() => navigation.replace("Login")}>
            إنشاء حساب طالب
          </PrimaryBtn>
          <View style={styles.footerRow}>
            <Text style={styles.footerText}>هل لديك حساب بالفعل؟ </Text>
            <TouchableOpacity onPress={() => navigation.replace("Login")}>
              <Text style={[styles.footerLink, { color: BLUE }]}>تسجيل الدخول</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
  header: { paddingHorizontal: 24, paddingTop: 56, paddingBottom: 32, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
  backBtn: { width: 42, height: 42, borderRadius: 13, backgroundColor: "rgba(255,255,255,0.14)", alignItems: "center", justifyContent: "center", marginBottom: 20 },
  headerRow: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 8 },
  headerIconBox: { width: 36, height: 36, borderRadius: 11, backgroundColor: "rgba(255,255,255,0.9)", alignItems: "center", justifyContent: "center" },
  headerKicker: { color: "white", fontSize: 11, opacity: 0.75, letterSpacing: 1, textTransform: "uppercase" },
  headerTitle: { color: "white", fontSize: 22, fontWeight: "bold" },
  headerSubtitle: { color: "white", fontSize: 13, opacity: 0.7, marginTop: 4 },
  form: { paddingHorizontal: 32, paddingTop: 28, paddingBottom: 40 },
  noteBox: { flexDirection: "row", gap: 10, marginTop: 20, padding: 12, borderRadius: 12, backgroundColor: "#EFF6FF" },
  noteText: { flex: 1, fontSize: 12, lineHeight: 18, color: "#3B6EA5", textAlign: "right" },
  footerRow: { flexDirection: "row", justifyContent: "center" },
  footerText: { fontSize: 13, color: "#6B7280" },
  footerLink: { fontSize: 13, fontWeight: "600" },
});