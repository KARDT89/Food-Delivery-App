import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, StatusBar, Alert,
} from 'react-native';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { DrawerParamList } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { CommonActions } from '@react-navigation/native';

type DrawerProps = { navigation: DrawerNavigationProp<DrawerParamList> };

export function DrawerMyOrdersScreen() {
  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" />
      <Text style={styles.title}>My Orders</Text>
      <View style={styles.emptyCard}>
        <Text style={styles.emptyEmoji}>📦</Text>
        <Text style={styles.emptyText}>All your past orders will appear here.</Text>
      </View>
    </View>
  );
}

export function SettingsScreen() {
  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" />
      <Text style={styles.title}>Settings</Text>
      {['Notifications', 'Payment Methods', 'Delivery Addresses', 'Privacy & Security'].map(s => (
        <View key={s} style={styles.settingItem}>
          <Text style={styles.settingLabel}>{s}</Text>
          <Text style={styles.settingArrow}>→</Text>
        </View>
      ))}
    </View>
  );
}

export function HelpScreen() {
  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" />
      <Text style={styles.title}>Help & Support</Text>
      {['Track my order', 'Cancel an order', 'Payment issues', 'Contact us'].map(h => (
        <View key={h} style={styles.settingItem}>
          <Text style={styles.settingLabel}>{h}</Text>
          <Text style={styles.settingArrow}>→</Text>
        </View>
      ))}
    </View>
  );
}

export function LogoutButton({ navigation }: DrawerProps) {
  const { logout } = useAuth();

  const handleLogout = () => {
    Alert.alert('Log Out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log Out', style: 'destructive', onPress: () => logout() },
    ]);
  };

  return (
    <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
      <Text style={styles.logoutText}>🚪 Log Out</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F7F7F7', padding: 20 },
  title: { fontSize: 26, fontWeight: '800', color: '#1A1A1A', marginBottom: 20, marginTop: 4 },
  emptyCard: {
    backgroundColor: '#fff', borderRadius: 16, padding: 32,
    alignItems: 'center',
  },
  emptyEmoji: { fontSize: 48, marginBottom: 12 },
  emptyText: { fontSize: 14, color: '#888', textAlign: 'center' },
  settingItem: {
    backgroundColor: '#fff', borderRadius: 14, padding: 18,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    marginBottom: 10,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04, shadowRadius: 8, elevation: 1,
  },
  settingLabel: { fontSize: 15, fontWeight: '600', color: '#1A1A1A' },
  settingArrow: { fontSize: 16, color: '#ccc' },
  logoutBtn: {
    backgroundColor: '#FFF0EE',
    marginHorizontal: 16, marginBottom: 8,
    borderRadius: 14, padding: 18,
    alignItems: 'center',
  },
  logoutText: { fontSize: 15, fontWeight: '700', color: '#FF4444' },
});
