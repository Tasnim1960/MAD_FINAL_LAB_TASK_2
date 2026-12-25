import { CameraView, useCameraPermissions } from "expo-camera";
import { router } from "expo-router";
import { useRef } from "react";
import { Linking, Pressable, StyleSheet, Text, View } from "react-native";
import { setScannedId } from "../services/scanned-id";

export default function ScanIdScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const hasScanned = useRef(false);

  const handleScan = ({ data }: { data: string }) => {
    const id = data.trim();
    if (hasScanned.current || !/^\d{2}-\d{5}-\d$/.test(id)) return;

    hasScanned.current = true;
    setScannedId(id);
    router.back();
  };

  if (!permission) return null;

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text>Camera access is needed to scan your ID.</Text>
        <Pressable
          style={styles.button}
          onPress={() => (permission.canAskAgain ? requestPermission() : Linking.openSettings())}
        >
          <Text style={styles.buttonText}>{permission.canAskAgain ? "Allow Camera" : "Open Settings"}</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <CameraView
      style={styles.camera}
      barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
      onBarcodeScanned={handleScan}
    />
  );
}

const styles = StyleSheet.create({
  camera: { flex: 1 },
  center: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12, backgroundColor: "#FFFFFF" },
  button: { backgroundColor: "#0D9488", paddingHorizontal: 16, paddingVertical: 10, borderRadius: 10 },
  buttonText: { color: "#FFFFFF", fontWeight: "700" },
});