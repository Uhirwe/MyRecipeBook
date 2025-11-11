import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function SplashScreen({ navigation }) {
	useEffect(() => {
		const timer = setTimeout(() => {
			navigation.replace('Main');
		}, 2200);
		return () => clearTimeout(timer);
	}, [navigation]);

	return (
		<View style={styles.container}>
			<StatusBar style="light" />
			<View style={styles.logoWrap}>
				<Image
					source={{ uri: 'https://img.icons8.com/ios-filled/250/FEE440/cooking-book.png' }}
					style={styles.icon}
				/>
				<Text style={styles.title}>MyRecipeBook</Text>
			</View>
			<Text style={styles.subtitle}>Tasty recipes at your fingertips</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: '#ff6b6b',
		alignItems: 'center',
		justifyContent: 'center',
		padding: 24
	},
	logoWrap: {
		alignItems: 'center',
		gap: 12
	},
	icon: {
		width: 96,
		height: 96,
		tintColor: '#fff'
	},
	title: {
		fontSize: 32,
		fontWeight: '800',
		color: '#ffffff',
		letterSpacing: 0.5
	},
	subtitle: {
		marginTop: 8,
		color: '#ffff',
		opacity: 0.85
	}
});

