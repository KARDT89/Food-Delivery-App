import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, StatusBar,
} from 'react-native';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { DrawerParamList } from '../../types';
import { useAuth } from '../../context/AuthContext';

type Props = { navigation: DrawerNavigationProp<DrawerParamList> };

export default function ProfileScreen({ navigation }: Props) {
  const { user } = useAuth();

  const menuItems = [
    { icon: '📦', label: 'My Orders', onPress: () => navigation.navigate('MyOrders') },
    { icon: '⚙️', label: 'Settings', onPress: () => navigation.navigate('Settings') },
    { icon: '❓', label: 'Help & Support', onPress: () => navigation.navigate('Help') },
    { icon: '☰', label: 'Open Drawer', onPress: () => navigation.openDrawer() },
  ];

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{user?.avatar ?? '?'}</Text>
        </View>
        <Text style={styles.name}>{user?.name ?? 'User'}</Text>
        <Text style={styles.email}>{user?.email ?? ''}</Text>
      </View>

      <View style={styles.menuSection}>
        {menuItems.map(item => (
          <TouchableOpacity key={item.label} style={styles.menuItem} onPress={item.onPress}>
            <Text style={styles.menuIcon}>{item.icon}</Text>
            <Text style={styles.menuLabel}>{item.label}</Text>
            <Text style={styles.menuArrow}>→</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F7F7F7' },
  profileCard: {
    backgroundColor: '#FF6B35',
    alignItems: 'center',
    paddingTop: 40,
    paddingBottom: 40,
  },
  avatar: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center', justifyContent: 'center', marginBottom: 12,
  },
  avatarText: { fontSize: 34, fontWeight: '800', color: '#fff' },
  name: { fontSize: 22, fontWeight: '800', color: '#fff' },
  email: { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginTop: 4 },
  menuSection: { padding: 16, marginTop: 8 },
  menuItem: {
    backgroundColor: '#fff', borderRadius: 14,
    padding: 18, flexDirection: 'row', alignItems: 'center', marginBottom: 10,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05, shadowRadius: 8, elevation: 2,
  },
  menuIcon: { fontSize: 22, marginRight: 14 },
  menuLabel: { flex: 1, fontSize: 15, fontWeight: '600', color: '#1A1A1A' },
  menuArrow: { fontSize: 16, color: '#ccc' },
});
