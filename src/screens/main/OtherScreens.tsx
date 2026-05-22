import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet, FlatList, StatusBar,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RESTAURANTS } from '../../data/restaurants';
import { HomeStackParamList } from '../../types';

export function SearchScreen({ navigation }: { navigation: NativeStackNavigationProp<HomeStackParamList> }) {
  const [query, setQuery] = useState('');

  const results = query.trim()
    ? RESTAURANTS.filter(r =>
        r.id !== '123' &&
        (r.name.toLowerCase().includes(query.toLowerCase()) ||
         r.cuisine.toLowerCase().includes(query.toLowerCase()))
      )
    : [];

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.searchHeader}>
        <Text style={styles.pageTitle}>Search</Text>
        <View style={styles.searchBar}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search restaurants or cuisine..."
            placeholderTextColor="#bbb"
            value={query}
            onChangeText={setQuery}
            autoFocus
          />
          {query ? (
            <TouchableOpacity onPress={() => setQuery('')}>
              <Text style={styles.clearBtn}>✕</Text>
            </TouchableOpacity>
          ) : null}
        </View>
      </View>

      {query.trim() === '' ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyEmoji}>🍽</Text>
          <Text style={styles.emptyText}>Search for your favorite food or restaurant</Text>
        </View>
      ) : results.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyEmoji}>🤷</Text>
          <Text style={styles.emptyText}>No restaurants found for "{query}"</Text>
        </View>
      ) : (
        <FlatList
          data={results}
          keyExtractor={r => r.id}
          contentContainerStyle={styles.resultsList}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.resultCard}
              onPress={() =>
                (navigation as any).navigate('HomeStack', {
                  screen: 'RestaurantDetail',
                  params: { restaurantId: item.id, restaurantName: item.name, minOrder: item.minOrder },
                })
              }
            >
              <Text style={styles.resultEmoji}>{item.image}</Text>
              <View style={styles.resultInfo}>
                <Text style={styles.resultName}>{item.name}</Text>
                <Text style={styles.resultCuisine}>{item.cuisine}</Text>
                <Text style={styles.resultMeta}>⭐ {item.rating} · {item.deliveryTime}</Text>
              </View>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

export function OrdersScreen() {
  // Mock past orders
  const orders = [
    { id: 'o1', restaurant: 'Spice Garden', items: 'Chicken Biryani, Garlic Naan', total: 260, status: 'Delivered', date: '20 May' },
    { id: 'o2', restaurant: 'Burger Lab', items: 'Classic Smash Burger × 2', total: 398, status: 'Delivered', date: '18 May' },
  ];

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" />
      <Text style={styles.pageTitle2}>Your Orders</Text>
      {orders.map(o => (
        <View key={o.id} style={styles.orderCard}>
          <View style={styles.orderTop}>
            <Text style={styles.orderRestaurant}>{o.restaurant}</Text>
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>{o.status}</Text>
            </View>
          </View>
          <Text style={styles.orderItems}>{o.items}</Text>
          <View style={styles.orderBottom}>
            <Text style={styles.orderDate}>{o.date}</Text>
            <Text style={styles.orderTotal}>₹{o.total}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F7F7F7' },
  searchHeader: { backgroundColor: '#fff', padding: 20, paddingTop: 16, paddingBottom: 16 },
  pageTitle: { fontSize: 26, fontWeight: '800', color: '#1A1A1A', marginBottom: 14 },
  pageTitle2: { fontSize: 26, fontWeight: '800', color: '#1A1A1A', margin: 20, marginBottom: 12 },
  searchBar: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#F5F5F5', borderRadius: 14,
    paddingHorizontal: 14, paddingVertical: 12,
  },
  searchIcon: { fontSize: 16, marginRight: 10 },
  searchInput: { flex: 1, fontSize: 15, color: '#1A1A1A' },
  clearBtn: { fontSize: 14, color: '#aaa', paddingLeft: 8 },
  emptyState: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyEmoji: { fontSize: 48, marginBottom: 16 },
  emptyText: { fontSize: 15, color: '#aaa', textAlign: 'center', paddingHorizontal: 40 },
  resultsList: { padding: 16 },
  resultCard: {
    backgroundColor: '#fff', borderRadius: 14, padding: 14,
    flexDirection: 'row', alignItems: 'center', marginBottom: 12,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05, shadowRadius: 8, elevation: 2,
  },
  resultEmoji: { fontSize: 36, marginRight: 14 },
  resultInfo: { flex: 1 },
  resultName: { fontSize: 15, fontWeight: '700', color: '#1A1A1A' },
  resultCuisine: { fontSize: 12, color: '#888', marginTop: 2 },
  resultMeta: { fontSize: 12, color: '#FF6B35', marginTop: 4, fontWeight: '600' },
  orderCard: {
    backgroundColor: '#fff', borderRadius: 16, padding: 16,
    marginHorizontal: 16, marginBottom: 12,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05, shadowRadius: 8, elevation: 2,
  },
  orderTop: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  orderRestaurant: { fontSize: 16, fontWeight: '700', color: '#1A1A1A' },
  statusBadge: { backgroundColor: '#E8F5E9', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  statusText: { color: '#4CAF50', fontWeight: '700', fontSize: 12 },
  orderItems: { fontSize: 13, color: '#888', marginBottom: 12 },
  orderBottom: { flexDirection: 'row', justifyContent: 'space-between' },
  orderDate: { fontSize: 13, color: '#bbb' },
  orderTotal: { fontSize: 15, fontWeight: '700', color: '#FF6B35' },
});
