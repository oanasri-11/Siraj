import React, { useState, type ReactNode } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  FlatList,
  StyleSheet,
} from "react-native";
import Svg, { Polygon, Circle, Path, Rect, Defs, Pattern } from "react-native-svg";
import { Eye, EyeOff, ChevronDown } from "lucide-react-native";
import { G, G_DARK, G_LIGHT, GOLD } from "../theme/colors";

// ─── Page dots ──────────────────────────────────────────────────────────
export function PageDots({ count, active }: { count: number; active: number }) {
  return (
    <View style={{ flexDirection: "row", gap: 6, alignItems: "center" }}>
      {Array.from({ length: count }, (_, i) => (
        <View
          key={i}
          style={{
            width: i === active ? 28 : 8,
            height: 8,
            borderRadius: 4,
            backgroundColor: i === active ? G : "#CBD5E1",
          }}
        />
      ))}
    </View>
  );
}

// ─── Buttons ────────────────────────────────────────────────────────────
export function PrimaryBtn({
  children,
  onPress,
  color = G,
}: {
  children: ReactNode;
  onPress?: () => void;
  color?: string;
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.9}
      style={[styles.primaryBtn, { backgroundColor: color }]}
    >
      <Text style={styles.primaryBtnText}>{children}</Text>
    </TouchableOpacity>
  );
}

export function OutlineBtn({
  children,
  onPress,
}: {
  children: ReactNode;
  onPress?: () => void;
}) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={styles.outlineBtn}>
      <Text style={styles.outlineBtnText}>{children}</Text>
    </TouchableOpacity>
  );
}

// ─── Text input ─────────────────────────────────────────────────────────
export function FieldInput({
  icon,
  placeholder,
  secure = false,
  keyboardType = "default",
  value,
  onChangeText,
}: {
  icon?: ReactNode;
  placeholder: string;
  secure?: boolean;
  keyboardType?: "default" | "email-address" | "phone-pad" | "numeric";
  value?: string;
  onChangeText?: (v: string) => void;
}) {
  const [show, setShow] = useState(false);
  return (
    <View style={styles.fieldWrap}>
      {icon && <View style={{ marginRight: 10 }}>{icon}</View>}
      <TextInput
        style={styles.fieldInput}
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
        secureTextEntry={secure && !show}
        keyboardType={keyboardType}
        value={value}
        onChangeText={onChangeText}
        textAlign="right"
      />
      {secure && (
        <TouchableOpacity onPress={() => setShow((s) => !s)}>
          {show ? <EyeOff size={18} color="#6B9E7B" /> : <Eye size={18} color="#6B9E7B" />}
        </TouchableOpacity>
      )}
    </View>
  );
}

// ─── Select field (custom picker modal, since RN has no <select>) ───────
export function SelectField({
  icon,
  placeholder,
  options,
  value,
  onSelect,
}: {
  icon?: ReactNode;
  placeholder: string;
  options: string[];
  value?: string;
  onSelect?: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <TouchableOpacity style={styles.fieldWrap} onPress={() => setOpen(true)}>
        {icon && <View style={{ marginRight: 10 }}>{icon}</View>}
        <Text style={[styles.fieldInput, { color: value ? "#374151" : "#9CA3AF" }]}>
          {value || placeholder}
        </Text>
        <ChevronDown size={16} color="#6B9E7B" />
      </TouchableOpacity>

      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <TouchableOpacity style={styles.modalBackdrop} activeOpacity={1} onPress={() => setOpen(false)}>
          <View style={styles.modalSheet}>
            <FlatList
              data={options}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.modalOption}
                  onPress={() => {
                    onSelect?.(item);
                    setOpen(false);
                  }}
                >
                  <Text style={styles.modalOptionText}>{item}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </>
  );
}

// ─── Divider ────────────────────────────────────────────────────────────
export function Divider({ label }: { label: string }) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 8, marginVertical: 4 }}>
      <View style={{ flex: 1, height: 1, backgroundColor: "#E2EDE5" }} />
      <Text style={{ fontSize: 11, color: "#9CA3AF", fontWeight: "500" }}>{label}</Text>
      <View style={{ flex: 1, height: 1, backgroundColor: "#E2EDE5" }} />
    </View>
  );
}

// ─── Islamic geometric background pattern (simplified, tiled) ───────────
export function IslamicPattern({ onDark = true }: { onDark?: boolean }) {
  const col = onDark ? "white" : G;
  return (
    <Svg
      style={StyleSheet.absoluteFill}
      pointerEvents="none"
      opacity={onDark ? 0.06 : 0.04}
    >
      <Defs>
        <Pattern id="ip" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
          <Polygon
            points="40,8 45,28 62.6,17.4 52,35 72,40 52,45 62.6,62.6 45,52 40,72 35,52 17.4,62.6 28,45 8,40 28,35 17.4,17.4 35,28"
            fill={col}
          />
          <Circle cx="0" cy="0" r="3" fill={col} />
          <Circle cx="80" cy="0" r="3" fill={col} />
          <Circle cx="0" cy="80" r="3" fill={col} />
          <Circle cx="80" cy="80" r="3" fill={col} />
          <Circle cx="40" cy="40" r="4" fill={col} />
        </Pattern>
      </Defs>
      <Rect width="100%" height="100%" fill="url(#ip)" />
    </Svg>
  );
}

// ─── Siraj logo ───────────────────────────────────────────────────────
export function SirajLogo({ size = 72 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 72 72">
      <Polygon
        points="36,3 54,10 65,28 65,50 54,68 36,72 18,68 7,50 7,28 18,10"
        fill="rgba(255,255,255,0.1)"
        stroke={GOLD}
        strokeWidth="1.5"
      />
      <Polygon
        points="36,14 39,25 50,21 43,30 54,36 43,42 50,51 39,47 36,58 33,47 22,51 29,42 18,36 29,30 22,21 33,25"
        fill={GOLD}
        opacity={0.88}
      />
      <Path
        d="M43,26 C39,24 34,26 32,32 C30,38 32,44 37,47 C32,44 28,38 30,32 C32,25 38,23 43,26 Z"
        fill="white"
        opacity={0.95}
      />
    </Svg>
  );
}

const styles = StyleSheet.create({
  primaryBtn: {
    width: "100%",
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  primaryBtnText: { color: "white", fontWeight: "600", fontSize: 16, letterSpacing: 0.3 },
  outlineBtn: {
    width: "100%",
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: "center",
    borderWidth: 2,
    borderColor: G,
    backgroundColor: "white",
  },
  outlineBtnText: { color: G, fontWeight: "600", fontSize: 16 },
  fieldWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: "#F8FAF8",
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: "#E2EDE5",
  },
  fieldInput: { flex: 1, fontSize: 14, color: "#374151" },
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },
  modalSheet: {
    backgroundColor: "white",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: "50%",
    paddingVertical: 8,
  },
  modalOption: { paddingVertical: 14, paddingHorizontal: 24 },
  modalOptionText: { fontSize: 15, color: "#374151", textAlign: "right" },
});