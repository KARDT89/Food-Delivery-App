import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './src/context/AuthContext';
import { CartProvider } from './src/context/CartContext';
import RootNavigator from './src/navigation/RootNavigator';

// Deep linking config
const linking: any = {
  prefixes: ['foodapp://'],
  config: {
    screens: {
      App: {
        screens: {
          Tabs: {
            screens: {
              HomeStack: {
                screens: {
                  RestaurantDetail: {
                    path: 'restaurant/:restaurantId',
                    parse: { restaurantId: String },
                  },
                },
              },
            },
          },
        },
      },
      Onboarding: 'onboarding',
    },
  },
};

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <CartProvider>
          <NavigationContainer linking={linking}>
            <RootNavigator />
          </NavigationContainer>
        </CartProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
