import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';
import HomeScreen from './src/screens/HomeScreen';
import ScannerScreen from './src/screens/ScannerScreen';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [mobileLogs, setMobileLogs] = useState([
    {
      foodName: 'Greek Yogurt & Berries',
      calories: 170,
      protein: 18,
      carbs: 12,
      fat: 4,
      servingSize: '1 bowl',
      mealType: 'Breakfast'
    },
    {
      foodName: 'Chicken & Quinoa Bowl',
      calories: 480,
      protein: 42,
      carbs: 45,
      fat: 10,
      servingSize: '1 plate',
      mealType: 'Lunch'
    }
  ]);

  const handleSavedNewLog = (newLog) => {
    setMobileLogs([newLog, ...mobileLogs]);
    setActiveTab('home');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0b0f19" />

      {/* Main Screen Body */}
      <View style={styles.container}>
        {activeTab === 'home' ? (
          <HomeScreen
            logs={mobileLogs}
            onScanPress={() => setActiveTab('scanner')}
          />
        ) : (
          <ScannerScreen onSaved={handleSavedNewLog} />
        )}
      </View>

      {/* Bottom Mobile Tab Bar */}
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={[styles.tabItem, activeTab === 'home' && styles.activeTabItem]}
          onPress={() => setActiveTab('home')}
        >
          <Text style={[styles.tabIcon, activeTab === 'home' && styles.activeTabText]}>📊</Text>
          <Text style={[styles.tabLabel, activeTab === 'home' && styles.activeTabText]}>Dashboard</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabItem, activeTab === 'scanner' && styles.activeTabItem]}
          onPress={() => setActiveTab('scanner')}
        >
          <Text style={[styles.tabIcon, activeTab === 'scanner' && styles.activeTabText]}>📷</Text>
          <Text style={[styles.tabLabel, activeTab === 'scanner' && styles.activeTabText]}>AI Scanner</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0b0f19'
  },
  container: {
    flex: 1,
    backgroundColor: '#0b0f19'
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#0f172a',
    borderTopWidth: 1,
    borderTopColor: '#1e293b',
    paddingVertical: 8,
    paddingHorizontal: 16
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 6,
    borderRadius: 14
  },
  activeTabItem: {
    backgroundColor: '#10b98115'
  },
  tabIcon: {
    fontSize: 18,
    marginBottom: 2
  },
  tabLabel: {
    color: '#64748b',
    fontSize: 11,
    fontWeight: '700'
  },
  activeTabText: {
    color: '#10b981'
  }
});
