import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, FlatList, StatusBar,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomeStackParamList } from '../../types';
import { RESTAURANTS } from '../../data/restaurants';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

type Props = { navigation: NativeStackNavigationProp<HomeStackParamList, 'Home'> };

const CATEGORIES = ['All', '🍛 Indian', '🍔 Burgers', '🍣 Japanese', '🍕 Italian'];

export default function HomeScreen({ navigation }: Props) {
  const { user } = useAuth();
  const { totalItems } = useCart();
  const [activeCategory, setActiveCategory] = React.useState('All');

  const filtered = activeCategory === 'All'
    ? RESTAURANTS.filter(r => r.id !== '123') // hide deep-link demo from main list
    : RESTAURANTS.filter(r => r.id !== '123' && r.cuisine.toLowerCase().includes(activeCategory.replace(/[^\w ]/g, '').trim().toLowerCase()));

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" />

      <FlatList
        data={filtered}
        keyExtractor={r => r.id}
        ListHeaderComponent={() => (
          <View>
            <View style={styles.header}>
              <View>
                <Text style={styles.greeting}>Hello, {user?.name?.split(' ')[0] ?? 'there'} 👋</Text>
                <Text style={styles.subGreeting}>What are you craving today?</Text>
              </View>
              {totalItems > 0 && (
                <TouchableOpacity
                  style={styles.cartBubble}
                  onPress={() => navigation.navigate('Cart')}
                >
                  <Text style={styles.cartBubbleText}>{totalItems} in cart</Text>
                </TouchableOpacity>
              )}
            </View>

            <View style={styles.searchBar}>
              <Text style={styles.searchIcon}>🔍</Text>
              <Text style={styles.searchPlaceholder}>Search restaurants...</Text>
            </View>

            <Text style={styles.sectionTitle}>Categories</Text>
            <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              data={CATEGORIES}
              keyExtractor={c => c}
              contentContainerStyle={styles.categoryList}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[styles.categoryChip, activeCategory === item && styles.categoryChipActive]}
                  onPress={() => setActiveCategory(item)}
                >
                  <Text style={[styles.categoryText, activeCategory === item && styles.categoryTextActive]}>
                    {item}
                  </Text>
                </TouchableOpacity>
              )}
            />

            <Text style={styles.sectionTitle}>
              {activeCategory === 'All' ? 'All Restaurants' : activeCategory.replace(/[^\w ]/g, '').trim()}
            </Text>
          </View>
        )}
        renderItem={({ item: restaurant }) => (
          <TouchableOpacity
            style={styles.card}
            activeOpacity={0.88}
            onPress={() =>
              navigation.navigate('RestaurantDetail', {
                restaurantId: restaurant.id,
                restaurantName: restaurant.name,
                minOrder: restaurant.minOrder,
              })
            }
          >
            <View style={styles.cardImage}>
              <Text style={styles.cardEmoji}>{restaurant.image}</Text>
            </View>
            <View style={styles.cardInfo}>
              <Text style={styles.cardName}>{restaurant.name}</Text>
              <Text style={styles.cardCuisine}>{restaurant.cuisine}</Text>
              <View style={styles.cardMeta}>
                <View style={styles.ratingBadge}>
                  <Text style={styles.ratingText}>⭐ {restaurant.rating}</Text>
                </View>
                <Text style={styles.metaDot}>·</Text>
                <Text style={styles.metaText}>{restaurant.deliveryTime}</Text>
                <Text style={styles.metaDot}>·</Text>
                <Text style={styles.metaText}>Min ₹{restaurant.minOrder}</Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F7F7F7' },
  listContent: { paddingBottom: 24 },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    backgroundColor: '#fff',
  },
  greeting: { fontSize: 22, fontWeight: '800', color: '#1A1A1A' },
  subGreeting: { fontSize: 14, color: '#888', marginTop: 2 },
  cartBubble: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  cartBubbleText: { color: '#fff', fontWeight: '700', fontSize: 13 },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginVertical: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  searchIcon: { fontSize: 16, marginRight: 10 },
  searchPlaceholder: { color: '#bbb', fontSize: 14 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
    paddingHorizontal: 20,
    marginBottom: 12,
    marginTop: 4,
  },
  categoryList: { paddingHorizontal: 16, paddingBottom: 16 },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#fff',
    marginRight: 10,
    borderWidth: 1.5,
    borderColor: '#E8E8E8',
  },
  categoryChipActive: { backgroundColor: '#FF6B35', borderColor: '#FF6B35' },
  categoryText: { fontSize: 14, color: '#666', fontWeight: '600' },
  categoryTextActive: { color: '#fff' },
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 14,
    borderRadius: 18,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.07,
    shadowRadius: 12,
    elevation: 4,
  },
  cardImage: {
    height: 160,
    backgroundColor: '#FFF3EE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardEmoji: { fontSize: 72 },
  cardInfo: { padding: 16 },
  cardName: { fontSize: 18, fontWeight: '700', color: '#1A1A1A', marginBottom: 4 },
  cardCuisine: { fontSize: 13, color: '#888', marginBottom: 10 },
  cardMeta: { flexDirection: 'row', alignItems: 'center' },
  ratingBadge: {
    backgroundColor: '#FFF3E8',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  ratingText: { fontSize: 12, fontWeight: '700', color: '#FF6B35' },
  metaDot: { color: '#ccc', marginHorizontal: 6, fontSize: 14 },
  metaText: { fontSize: 13, color: '#777' },
});
