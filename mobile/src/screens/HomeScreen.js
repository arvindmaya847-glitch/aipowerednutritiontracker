import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';

export default function HomeScreen({ logs, onScanPress }) {
  const totalCalories = logs.reduce((sum, item) => sum + Number(item.calories || 0), 0);
  const totalProtein = logs.reduce((sum, item) => sum + Number(item.protein || 0), 0);
  const totalCarbs = logs.reduce((sum, item) => sum + Number(item.carbs || 0), 0);
  const totalFat = logs.reduce((sum, item) => sum + Number(item.fat || 0), 0);

  const calTarget = 2200;
  const progressPercent = Math.min(100, Math.round((totalCalories / calTarget) * 100));

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      
      {/* User Greeting */}
      <View style={styles.header}>
        <Text style={styles.greeting}>Daily Dashboard 👋</Text>
        <Text style={styles.subtext}>Mobile AI Nutrition & Label Log</Text>
      </View>

      {/* Main Calorie Ring Card */}
      <View style={styles.calorieCard}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Calories Consumed</Text>
          <Text style={styles.targetText}>Target: {calTarget} kcal</Text>
        </View>

        <View style={styles.calorieCenter}>
          <Text style={styles.calorieNumber}>{totalCalories}</Text>
          <Text style={styles.calorieSub}>/ {calTarget} kcal ({progressPercent}%)</Text>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressBarBg}>
          <View style={[styles.progressBarFill, { width: `${progressPercent}%` }]} />
        </View>

        <TouchableOpacity style={styles.scanNowBtn} onPress={onScanPress}>
          <Text style={styles.scanNowBtnText}>📷 Scan Food Label with AI</Text>
        </TouchableOpacity>
      </View>

      {/* Macros Row */}
      <View style={styles.macroRow}>
        <View style={[styles.macroCard, { borderColor: '#818cf840' }]}>
          <Text style={styles.macroTitle}>PROTEIN</Text>
          <Text style={[styles.macroValue, { color: '#818cf8' }]}>{totalProtein}g</Text>
          <Text style={styles.macroGoal}>Goal: 140g</Text>
        </View>

        <View style={[styles.macroCard, { borderColor: '#22d3ee40' }]}>
          <Text style={styles.macroTitle}>CARBS</Text>
          <Text style={[styles.macroValue, { color: '#22d3ee' }]}>{totalCarbs}g</Text>
          <Text style={styles.macroGoal}>Goal: 250g</Text>
        </View>

        <View style={[styles.macroCard, { borderColor: '#fbbf2440' }]}>
          <Text style={styles.macroTitle}>FAT</Text>
          <Text style={[styles.macroValue, { color: '#fbbf24' }]}>{totalFat}g</Text>
          <Text style={styles.macroGoal}>Goal: 70g</Text>
        </View>
      </View>

      {/* Logged Items Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Today's Logged Meals ({logs.length})</Text>

        {logs.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No meals logged yet today.</Text>
            <TouchableOpacity style={styles.emptyBtn} onPress={onScanPress}>
              <Text style={styles.emptyBtnText}>Scan a Food Label</Text>
            </TouchableOpacity>
          </View>
        ) : (
          logs.map((item, index) => (
            <View key={index} style={styles.logItem}>
              <View style={styles.logLeft}>
                <Text style={styles.logName}>{item.foodName}</Text>
                <Text style={styles.logMeta}>{item.mealType} • {item.servingSize}</Text>
              </View>
              <View style={styles.logRight}>
                <Text style={styles.logCalories}>{item.calories} kcal</Text>
                <Text style={styles.logMacros}>{item.protein}g P • {item.carbs}g C • {item.fat}g F</Text>
              </View>
            </View>
          ))
        )}
      </View>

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
  greeting: {
    color: '#ffffff',
    fontSize: 26,
    fontWeight: '900'
  },
  subtext: {
    color: '#94a3b8',
    fontSize: 13,
    marginTop: 2
  },
  calorieCard: {
    backgroundColor: '#111827',
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: '#1e293b',
    marginBottom: 16
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14
  },
  cardTitle: {
    color: '#f8fafc',
    fontSize: 15,
    fontWeight: '800'
  },
  targetText: {
    color: '#94a3b8',
    fontSize: 12
  },
  calorieCenter: {
    alignItems: 'center',
    marginVertical: 10
  },
  calorieNumber: {
    color: '#ffffff',
    fontSize: 42,
    fontWeight: '900'
  },
  calorieSub: {
    color: '#10b981',
    fontSize: 13,
    fontWeight: '700',
    marginTop: 2
  },
  progressBarBg: {
    backgroundColor: '#1e293b',
    height: 10,
    borderRadius: 5,
    overflow: 'hidden',
    marginBottom: 16
  },
  progressBarFill: {
    backgroundColor: '#10b981',
    height: '100%',
    borderRadius: 5
  },
  scanNowBtn: {
    backgroundColor: '#10b981',
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center'
  },
  scanNowBtnText: {
    color: '#0b0f19',
    fontWeight: '900',
    fontSize: 14
  },
  macroRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 24
  },
  macroCard: {
    flex: 1,
    backgroundColor: '#111827',
    borderWidth: 1,
    borderRadius: 18,
    padding: 12,
    alignItems: 'center'
  },
  macroTitle: {
    color: '#64748b',
    fontSize: 10,
    fontWeight: '800'
  },
  macroValue: {
    fontSize: 20,
    fontWeight: '900',
    marginVertical: 4
  },
  macroGoal: {
    color: '#94a3b8',
    fontSize: 10
  },
  section: {
    marginTop: 10
  },
  sectionTitle: {
    color: '#f8fafc',
    fontSize: 17,
    fontWeight: '800',
    marginBottom: 12
  },
  logItem: {
    backgroundColor: '#111827',
    borderRadius: 16,
    padding: 14,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#1e293b'
  },
  logLeft: {
    flex: 1
  },
  logName: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700'
  },
  logMeta: {
    color: '#64748b',
    fontSize: 11,
    marginTop: 2
  },
  logRight: {
    alignItems: 'flex-end'
  },
  logCalories: {
    color: '#10b981',
    fontSize: 14,
    fontWeight: '800'
  },
  logMacros: {
    color: '#94a3b8',
    fontSize: 10,
    marginTop: 2
  },
  emptyState: {
    backgroundColor: '#111827',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#1e293b'
  },
  emptyText: {
    color: '#64748b',
    fontSize: 13,
    marginBottom: 12
  },
  emptyBtn: {
    backgroundColor: '#10b98120',
    borderWidth: 1,
    borderColor: '#10b98140',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12
  },
  emptyBtnText: {
    color: '#10b981',
    fontWeight: '800',
    fontSize: 12
  }
});
