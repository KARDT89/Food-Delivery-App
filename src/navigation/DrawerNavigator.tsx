import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import TabNavigator from './TabNavigator';
import { DrawerMyOrdersScreen, SettingsScreen, HelpScreen } from '../screens/main/DrawerScreens';
import CustomDrawerContent from '../components/CustomDrawerContent';
import { DrawerParamList } from '../types';

const Drawer = createDrawerNavigator<DrawerParamList>();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator
      drawerContent={props => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerActiveTintColor: '#FF6B35',
        drawerInactiveTintColor: '#555',
        drawerActiveBackgroundColor: '#FFF3EE',
        drawerLabelStyle: { fontSize: 15, fontWeight: '600' },
        drawerStyle: { width: 300 },
      }}
    >
      <Drawer.Screen
        name="Tabs"
        component={TabNavigator}
        options={{
          drawerLabel: 'Home',
          drawerIcon: ({ color, size }) => <Ionicons name="home-outline" size={size} color={color} />,
        }}
      />
      <Drawer.Screen
        name="MyOrders"
        component={DrawerMyOrdersScreen}
        options={{
          drawerLabel: 'My Orders',
          headerShown: true,
          headerTitle: 'My Orders',
          headerStyle: { backgroundColor: '#fff' },
          headerTintColor: '#FF6B35',
          drawerIcon: ({ color, size }) => <Ionicons name="receipt-outline" size={size} color={color} />,
        }}
      />
      <Drawer.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          drawerLabel: 'Settings',
          headerShown: true,
          headerTitle: 'Settings',
          headerStyle: { backgroundColor: '#fff' },
          headerTintColor: '#FF6B35',
          drawerIcon: ({ color, size }) => <Ionicons name="settings-outline" size={size} color={color} />,
        }}
      />
      <Drawer.Screen
        name="Help"
        component={HelpScreen}
        options={{
          drawerLabel: 'Help',
          headerShown: true,
          headerTitle: 'Help & Support',
          headerStyle: { backgroundColor: '#fff' },
          headerTintColor: '#FF6B35',
          drawerIcon: ({ color, size }) => <Ionicons name="help-circle-outline" size={size} color={color} />,
        }}
      />
    </Drawer.Navigator>
  );
}
