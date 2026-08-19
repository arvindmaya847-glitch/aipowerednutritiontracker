import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  ScrollView,
  Alert
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { scanMobileLabel, saveMobileFoodLog } from '../services/api';

export default function ScannerScreen({ onSaved }) {
  const [imageUri, setImageUri] = useState(null);
  const [base64Data, setBase64Data] = useState(null);
  const [loading, setLoading] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  const [isSaved, setIsSaved] = useState(false);

  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      Alert.alert('Permission required', 'Photo library permission is needed to select food package labels.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.8,
      base64: true
    });

    if (!result.canceled && result.assets[0]) {
      setImageUri(result.assets[0].uri);
      setBase64Data(result.assets[0].base64);
      setScanResult(null);
      setIsSaved(false);
    }
  };

  const takePhoto = async () => {
    const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
    if (!permissionResult.granted) {
      Alert.alert('Permission required', 'Camera permission is needed to scan food package labels.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 0.8,
      base64: true
    });

    if (!result.canceled && result.assets[0]) {
      setImageUri(result.assets[0].uri);
      setBase64Data(result.assets[0].base64);
      setScanResult(null);
      setIsSaved(false);
    }
  };

  const processScan = async () => {
    setLoading(true);
    setIsSaved(false);
    try {
      const res = await scanMobileLabel(base64Data || 'dummy');
      if (res.success && res.data) {
        setScanResult(res.data);
      }
    } catch (err) {
      Alert.alert('Scan Failed', err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!scanResult) return;
    try {
      await saveMobileFoodLog(scanResult);
      setIsSaved(true);
      if (onSaved) onSaved(scanResult);
      Alert.alert('Success 🎉', `${scanResult.foodName} has been saved to your daily log!`);
    } catch (err) {
      Alert.alert('Error', 'Failed to save food log');
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      
      <View style={styles.header}>
        <Text style={styles.badge}>📸 AI VISION PARSER</Text>
        <Text style={styles.title}>Scan Food Package Label</Text>
        <Text style={styles.subtitle}>
          Take a photo of any nutrition facts label to extract calories, protein, carbs & fats automatically.
        </Text>
      </View>

      {/* Camera / Picker Action Buttons */}
      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.primaryButton} onPress={takePhoto}>
          <Text style={styles.primaryButtonText}>📷 Open Camera</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryButton} onPress={pickImage}>
          <Text style={styles.secondaryButtonText}>🖼️ Choose Photo</Text>
        </TouchableOpacity>
      </View>

      {/* Selected Image Preview */}
      {imageUri ? (
        <View style={styles.imageCard}>
          <Image source={{ uri: imageUri }} style={styles.previewImage} />
          <TouchableOpacity
            style={[styles.scanActionBtn, loading && styles.disabledBtn]}
            onPress={processScan}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#0b0f19" />
            ) : (
              <Text style={styles.scanActionBtnText}>✨ Extract Nutrition with Gemini AI</Text>
            )}
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity style={styles.placeholderCard} onPress={takePhoto}>
          <Text style={styles.placeholderIcon}>🔍</Text>
          <Text style={styles.placeholderTitle}>No photo captured yet</Text>
          <Text style={styles.placeholderSubtitle}>Tap here or use the buttons above to scan a label</Text>
        </TouchableOpacity>
      )}

      {/* Scan Results View */}
      {scanResult && (
        <View style={styles.resultCard}>
          <View style={styles.resultHeader}>
            <View>
              <Text style={styles.foodName}>{scanResult.foodName}</Text>
              <Text style={styles.servingText}>Serving: {scanResult.servingSize}</Text>
            </View>
            <View style={styles.calorieBadge}>
              <Text style={styles.calorieVal}>{scanResult.calories}</Text>
              <Text style={styles.calorieUnit}>kcal</Text>
            </View>
          </View>

          {/* Macro Grid */}
          <View style={styles.macroGrid}>
            <View style={styles.macroBox}>
              <Text style={styles.macroLabel}>Protein</Text>
              <Text style={[styles.macroVal, { color: '#818cf8' }]}>{scanResult.protein}g</Text>
            </View>
            <View style={styles.macroBox}>
              <Text style={styles.macroLabel}>Carbs</Text>
              <Text style={[styles.macroVal, { color: '#22d3ee' }]}>{scanResult.carbs}g</Text>
            </View>
            <View style={styles.macroBox}>
              <Text style={styles.macroLabel}>Fat</Text>
              <Text style={[styles.macroVal, { color: '#fbbf24' }]}>{scanResult.fat}g</Text>
            </View>
            <View style={styles.macroBox}>
              <Text style={styles.macroLabel}>Fiber</Text>
              <Text style={[styles.macroVal, { color: '#34d399' }]}>{scanResult.fiber}g</Text>
            </View>
          </View>

          {/* AI Analysis Note */}
          {scanResult.aiAnalysis && (
            <View style={styles.aiNoteBox}>
              <Text style={styles.aiNoteTitle}>💡 AI Health Assessment</Text>
              <Text style={styles.aiNoteText}>{scanResult.aiAnalysis}</Text>
            </View>
          )}

          {/* Save Button */}
          <TouchableOpacity
            style={[styles.saveButton, isSaved && styles.savedBtn]}
            onPress={handleSave}
            disabled={isSaved}
          >
            <Text style={styles.saveButtonText}>
              {isSaved ? '✓ Saved to Journal' : 'Save to Daily Food Log'}
            </Text>
          </TouchableOpacity>
        </View>
      )}

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0b0f19'
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 40
  },
  header: {
    marginBottom: 20
  },
  badge: {
    color: '#10b981',
    fontWeight: '800',
    fontSize: 12,
    letterSpacing: 1,
    marginBottom: 4
  },
  title: {
    color: '#ffffff',
    fontSize: 26,
    fontWeight: '900',
    marginBottom: 6
  },
  subtitle: {
    color: '#94a3b8',
    fontSize: 13,
    lineHeight: 18
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20
  },
  primaryButton: {
    flex: 1,
    backgroundColor: '#10b981',
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center'
  },
  primaryButtonText: {
    color: '#0b0f19',
    fontWeight: '800',
    fontSize: 14
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: '#1e293b',
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#334155'
  },
  secondaryButtonText: {
    color: '#f8fafc',
    fontWeight: '700',
    fontSize: 14
  },
  placeholderCard: {
    backgroundColor: '#111827',
    borderWidth: 2,
    borderColor: '#1f2937',
    borderStyle: 'dashed',
    borderRadius: 24,
    padding: 30,
    alignItems: 'center',
    marginBottom: 20
  },
  placeholderIcon: {
    fontSize: 36,
    marginBottom: 10
  },
  placeholderTitle: {
    color: '#e2e8f0',
    fontWeight: '700',
    fontSize: 16
  },
  placeholderSubtitle: {
    color: '#64748b',
    fontSize: 12,
    marginTop: 4,
    textAlign: 'center'
  },
  imageCard: {
    backgroundColor: '#111827',
    borderRadius: 24,
    padding: 12,
    borderWidth: 1,
    borderColor: '#1f2937',
    marginBottom: 20
  },
  previewImage: {
    width: '100%',
    height: 200,
    borderRadius: 16,
    marginBottom: 12
  },
  scanActionBtn: {
    backgroundColor: '#10b981',
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center'
  },
  scanActionBtnText: {
    color: '#0b0f19',
    fontWeight: '900',
    fontSize: 15
  },
  disabledBtn: {
    opacity: 0.6
  },
  resultCard: {
    backgroundColor: '#111827',
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: '#10b98140'
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#1f2937',
    paddingBottom: 14,
    marginBottom: 14
  },
  foodName: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '800'
  },
  servingText: {
    color: '#94a3b8',
    fontSize: 12,
    marginTop: 2
  },
  calorieBadge: {
    alignItems: 'flex-end'
  },
  calorieVal: {
    color: '#10b981',
    fontSize: 26,
    fontWeight: '900'
  },
  calorieUnit: {
    color: '#94a3b8',
    fontSize: 11
  },
  macroGrid: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14
  },
  macroBox: {
    flex: 1,
    backgroundColor: '#0b0f19',
    borderRadius: 14,
    padding: 10,
    alignItems: 'center'
  },
  macroLabel: {
    color: '#64748b',
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase'
  },
  macroVal: {
    fontSize: 16,
    fontWeight: '900',
    marginTop: 4
  },
  aiNoteBox: {
    backgroundColor: '#064e3b30',
    borderWidth: 1,
    borderColor: '#10b98130',
    borderRadius: 14,
    padding: 12,
    marginBottom: 14
  },
  aiNoteTitle: {
    color: '#34d399',
    fontWeight: '800',
    fontSize: 12,
    marginBottom: 4
  },
  aiNoteText: {
    color: '#cbd5e1',
    fontSize: 12,
    lineHeight: 16
  },
  saveButton: {
    backgroundColor: '#10b981',
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center'
  },
  savedBtn: {
    backgroundColor: '#064e3b'
  },
  saveButtonText: {
    color: '#ffffff',
    fontWeight: '900',
    fontSize: 14
  }
});
