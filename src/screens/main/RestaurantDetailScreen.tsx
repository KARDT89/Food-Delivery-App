import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, FlatList, StatusBar,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { HomeStackParamList } from '../../types';
import { RESTAURANTS } from '../../data/restaurants';
import { useCart } from '../../context/CartContext';

type Props = {
  navigation: NativeStackNavigationProp<HomeStackParamList, 'RestaurantDetail'>;
  route: RouteProp<HomeStackParamList, 'RestaurantDetail'>;
};

export default function RestaurantDetailScreen({ navigation, route }: Props) {
  const { restaurantId, restaurantName: paramName, minOrder: paramMinOrder } = route.params;
  const { addItem, items, totalItems } = useCart();

  const restaurant = RESTAURANTS.find(r => r.id === restaurantId);
  const restaurantName = paramName ?? restaurant?.name ?? 'Restaurant';
  const minOrder = paramMinOrder ?? restaurant?.minOrder ?? 0;

  const getItemQtyInCart = (itemId: string) => {
    const found = items.find(i => i.id === itemId);
    return found?.quantity ?? 0;
  };

  if (!restaurant) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundText}>Restaurant not found.</Text>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backBtnText}>← Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" />

      <FlatList
        data={restaurant.items}
        keyExtractor={item => item.id}
        ListHeaderComponent={() => (
          <View>
            <View style={styles.hero}>
              <Text style={styles.heroEmoji}>{restaurant.image}</Text>
            </View>
            <View style={styles.infoBlock}>
              <Text style={styles.name}>{restaurant.name}</Text>
              <Text style={styles.cuisine}>{restaurant.cuisine}</Text>
              <View style={styles.metaRow}>
                <View style={styles.badge}><Text style={styles.badgeText}>⭐ {restaurant.rating}</Text></View>
                <Text style={styles.metaDot}>·</Text>
                <Text style={styles.metaText}>{restaurant.deliveryTime}</Text>
                <Text style={styles.metaDot}>·</Text>
                <Text style={styles.metaText}>Min ₹{minOrder}</Text>
              </View>
            </View>
            <View style={styles.divider} />
            <Text style={styles.menuTitle}>Menu</Text>
          </View>
        )}
        renderItem={({ item }) => {
          const qty = getItemQtyInCart(item.id);
          return (
            <View style={styles.menuCard}>
              <View style={styles.menuInfo}>
                <Text style={styles.menuName}>{item.name}</Text>
                <Text style={styles.menuDesc}>{item.description}</Text>
                <Text style={styles.menuPrice}>₹{item.price}</Text>
              </View>
              <TouchableOpacity
                style={[styles.addBtn, qty > 0 && styles.addBtnActive]}
                onPress={() => addItem(item, restaurantName)}
              >
                <Text style={[styles.addBtnText, qty > 0 && styles.addBtnTextActive]}>
                  {qty > 0 ? `+${qty}` : '+ Add'}
                </Text>
              </TouchableOpacity>
            </View>
          );
        }}
        contentContainerStyle={styles.listContent}
      />

      {totalItems > 0 && (
        <View style={styles.cartBar}>
          <Text style={styles.cartBarText}>{totalItems} item{totalItems > 1 ? 's' : ''} added</Text>
          <TouchableOpacity
            style={styles.cartBarBtn}
            onPress={() => navigation.navigate('Cart')}
          >
            <Text style={styles.cartBarBtnText}>View Cart →</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F7F7F7' },
  notFound: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  notFoundText: { fontSize: 18, color: '#888', marginBottom: 16 },
  backBtn: { backgroundColor: '#FF6B35', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 10 },
  backBtnText: { color: '#fff', fontWeight: '700' },
  listContent: { paddingBottom: 100 },
  hero: {
    height: 220,
    backgroundColor: '#FFF3EE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroEmoji: { fontSize: 90 },
  infoBlock: { backgroundColor: '#fff', padding: 20, paddingBottom: 16 },
  name: { fontSize: 24, fontWeight: '800', color: '#1A1A1A' },
  cuisine: { fontSize: 14, color: '#888', marginTop: 4, marginBottom: 12 },
  metaRow: { flexDirection: 'row', alignItems: 'center' },
  badge: { backgroundColor: '#FFF3E8', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  badgeText: { fontSize: 13, fontWeight: '700', color: '#FF6B35' },
  metaDot: { color: '#ccc', marginHorizontal: 8 },
  metaText: { fontSize: 13, color: '#777' },
  divider: { height: 8, backgroundColor: '#F0F0F0' },
  menuTitle: { fontSize: 18, fontWeight: '700', color: '#1A1A1A', padding: 20, paddingBottom: 12 },
  menuCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  menuInfo: { flex: 1, marginRight: 12 },
  menuName: { fontSize: 15, fontWeight: '700', color: '#1A1A1A', marginBottom: 4 },
  menuDesc: { fontSize: 13, color: '#888', marginBottom: 8, lineHeight: 18 },
  menuPrice: { fontSize: 15, fontWeight: '700', color: '#FF6B35' },
  addBtn: {
    borderWidth: 1.5,
    borderColor: '#FF6B35',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    minWidth: 64,
    alignItems: 'center',
  },
  addBtnActive: { backgroundColor: '#FF6B35' },
  addBtnText: { fontSize: 14, fontWeight: '700', color: '#FF6B35' },
  addBtnTextActive: { color: '#fff' },
  cartBar: {
    position: 'absolute',
    bottom: 24,
    left: 20,
    right: 20,
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 10,
  },
  cartBarText: { color: '#fff', fontSize: 14, fontWeight: '600' },
  cartBarBtn: { backgroundColor: '#FF6B35', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 10 },
  cartBarBtnText: { color: '#fff', fontWeight: '700', fontSize: 14 },
});
