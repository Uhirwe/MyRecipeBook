import 'react-native-gesture-handler';
import React from 'react';
import { useColorScheme } from 'react-native';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { FavoritesProvider } from './src/context/FavoritesContext';
import SplashScreen from './src/screens/SplashScreen';
import HomeScreen from './src/screens/HomeScreen';
import RecipeDetailsScreen from './src/screens/RecipeDetailsScreen';
import FavoritesScreen from './src/screens/FavoritesScreen';

const RootStack = createNativeStackNavigator();
const HomeStack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function HomeStackNavigator() {
	return (
		<HomeStack.Navigator>
			<HomeStack.Screen name="HomeMain" component={HomeScreen} options={{ title: 'Home' }} />
			<HomeStack.Screen name="RecipeDetails" component={RecipeDetailsScreen} options={{ title: 'Recipe' }} />
		</HomeStack.Navigator>
	);
}

function TabsNavigator() {
	return (
		<Tab.Navigator
			screenOptions={({ route }) => ({
				headerShown: false,
				tabBarActiveTintColor: '#ff6b6b',
				tabBarInactiveTintColor: '#777',
				tabBarStyle: { paddingVertical: 6, height: 60 },
				tabBarIcon: ({ color, focused }) => {
					let iconName = 'home';
					if (route.name === 'HomeTab') iconName = focused ? 'home' : 'home-outline';
					if (route.name === 'Favorites') iconName = focused ? 'heart' : 'heart-outline';
					return <Ionicons name={iconName} size={22} color={color} />;
				}
			})}
		>
			<Tab.Screen name="HomeTab" component={HomeStackNavigator} options={{ title: 'Home' }} />
			<Tab.Screen name="Favorites" component={FavoritesScreen} />
		</Tab.Navigator>
	);
}

export default function App() {
	const colorScheme = useColorScheme();
	return (
		<FavoritesProvider>
			<NavigationContainer theme={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
				<RootStack.Navigator screenOptions={{ headerShown: false }}>
					<RootStack.Screen name="Splash" component={SplashScreen} />
					<RootStack.Screen name="Main" component={TabsNavigator} />
				</RootStack.Navigator>
			</NavigationContainer>
		</FavoritesProvider>
	);
}
