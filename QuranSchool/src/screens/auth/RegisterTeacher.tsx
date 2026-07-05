import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { ArrowLeft, BookOpen, User, Mail, Phone, Lock, Building2, Clock, Check } from "lucide-react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../../navigation/AppNavigator";
import { IslamicPattern, FieldInput, SelectField, Divider, PrimaryBtn } from "../../components/Shared";
import { G, GOLD, G_LIGHT } from "../../theme/colors";

type Props = NativeStackScreenProps<RootStackParamList, "RegisterTeacher">;

export default function RegisterTeacherScreen({ navigation }: Props) {
  const [experience, setExperience] = useState("");
  const [specialty, setSpecialty] = useState("");

  return (
    <ScrollView style={styles.container}>
      <LinearGradient colors={[G, "#1A9A4A"]} style={styles.header}>
        <IslamicPattern onDark />
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <ArrowLeft size={18} color="white" />
        </TouchableOpacity>
        <View style={styles.headerRow}>
          <View style={styles.headerIconBox}>
            <BookOpen size={18} color="#1C2B1C" />
          </View>
          <Text style={styles.headerKicker}>التسجيل كـ</Text>
        </View>
        <Text style={styles.headerTitle}>حساب معلم</Text>
        <Text style={styles.headerSubtitle}>انضم إلى مجتمع معلمي سراج</Text>
      </LinearGradient>

      <View style={styles.form}>
        <View style={{ gap: 12 }}>
          <FieldInput icon={<User size={18} color="#6B9E7B" />} placeholder="الاسم الكامل" />
          <FieldInput icon={<Mail size={18} color="#6B9E7B" />} placeholder="البريد الإلكتروني" keyboardType="email-address" />
          <FieldInput icon={<Phone size={18} color="#6B9E7B" />} placeholder="رقم الهاتف" keyboardType="phone-pad" />
          <FieldInput icon={<Lock size={18} color="#6B9E7B" />} placeholder="كلمة المرور" secure />
          <FieldInput icon={<Lock size={18} color="#6B9E7B" />} placeholder="تأكيد كلمة المرور" secure />

          <Divider label="التفاصيل المهنية" />

          <FieldInput icon={<Building2 size={18} color="#6B9E7B" />} placeholder="اسم المسجد / المدرسة القرآنية" />
          <SelectField
            icon={<Clock size={18} color="#6B9E7B" />}
            placeholder="خبرة التدريس"
            value={experience}
            onSelect={setExperience}
            options={["أقل من سنة", "١–٣ سنوات", "٣–٥ سنوات", "٥–١٠ سنوات", "أكثر من ١٠ سنوات"]}
          />
          <SelectField
            icon={<BookOpen size={18} color="#6B9E7B" />}
            placeholder="التخصص"
            value={specialty}
            onSelect={setSpecialty}
            options={["حفظ القرآن الكريم", "أحكام التجويد", "تلاوة القرآن", "الدراسات الإسلامية", "اللغة العربية"]}
          />
        </View>

        <View style={styles.noteBox}>
          <Check size={15} color={G} style={{ marginTop: 1 }} />
          <Text style={styles.noteText}>
            بإنشاء حساب، فإنك توافق على <Text style={{ color: G, fontWeight: "600" }}>شروط الخدمة</Text> و{" "}
            <Text style={{ color: G, fontWeight: "600" }}>سياسة الخصوصية</Text>.
          </Text>
        </View>

        <View style={{ marginTop: 20, gap: 12 }}>
          <PrimaryBtn onPress={() => navigation.replace("Login")}>إنشاء حساب معلم</PrimaryBtn>
          <View style={styles.footerRow}>
            <Text style={styles.footerText}>هل لديك حساب بالفعل؟ </Text>
            <TouchableOpacity onPress={() => navigation.replace("Login")}>
              <Text style={styles.footerLink}>تسجيل الدخول</Text>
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
  headerIconBox: { width: 36, height: 36, borderRadius: 11, backgroundColor: GOLD, alignItems: "center", justifyContent: "center" },
  headerKicker: { color: "white", fontSize: 11, opacity: 0.75, letterSpacing: 1, textTransform: "uppercase" },
  headerTitle: { color: "white", fontSize: 22, fontWeight: "bold" },
  headerSubtitle: { color: "white", fontSize: 13, opacity: 0.7, marginTop: 4 },
  form: { paddingHorizontal: 32, paddingTop: 28, paddingBottom: 40 },
  noteBox: { flexDirection: "row", gap: 10, marginTop: 20, padding: 12, borderRadius: 12, backgroundColor: G_LIGHT },
  noteText: { flex: 1, fontSize: 12, lineHeight: 18, color: "#4B7A5B", textAlign: "right" },
  footerRow: { flexDirection: "row", justifyContent: "center" },
  footerText: { fontSize: 13, color: "#6B7280" },
  footerLink: { fontSize: 13, fontWeight: "600", color: G },
});