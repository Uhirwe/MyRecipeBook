import React, { useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';
import { useFavorites } from '../context/FavoritesContext';
import RECIPES from '../data/recipes';

export default function FavoritesScreen({ navigation }) {
	const { favoriteIds, toggleFavorite } = useFavorites();
	const favoriteRecipes = useMemo(() => RECIPES.filter(r => favoriteIds.includes(r.id)), [favoriteIds]);

	return (
		<View style={styles.container}>
			<Text style={styles.screenTitle}>Favorites</Text>
			<FlatList
				data={favoriteRecipes}
				keyExtractor={(item) => item.id}
				contentContainerStyle={{ paddingBottom: 24 }}
				renderItem={({ item }) => (
					<TouchableOpacity style={styles.card} onPress={() => navigation.navigate('HomeTab', { screen: 'RecipeDetails', params: { recipe: item } })}>
						<Image source={{ uri: item.image }} style={styles.cardImage} />
						<View style={styles.cardBody}>
							<Text numberOfLines={1} style={styles.cardTitle}>{item.title}</Text>
							<View style={styles.row}>
								<Text style={styles.cardSubtitle}>{item.category}</Text>
								<TouchableOpacity onPress={() => toggleFavorite(item.id)} style={styles.removeBtn}>
									<Text style={styles.removeText}>Remove</Text>
								</TouchableOpacity>
							</View>
						</View>
					</TouchableOpacity>
				)}
				ListEmptyComponent={<Text style={styles.empty}>No favorites yet.</Text>}
				showsVerticalScrollIndicator={false}
			/>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		paddingHorizontal: 16,
		paddingTop: 12
	},
	screenTitle: {
		fontSize: 28,
		fontWeight: '800',
		marginBottom: 8
	},
	card: {
		backgroundColor: '#fff',
		borderRadius: 12,
		overflow: 'hidden',
		marginBottom: 12,
		borderWidth: StyleSheet.hairlineWidth,
		borderColor: '#e5e5e5'
	},
	cardImage: {
		width: '100%',
		height: 150
	},
	cardBody: {
		padding: 12
	},
	cardTitle: {
		fontSize: 18,
		fontWeight: '700',
		marginBottom: 2
	},
	row: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between'
	},
	cardSubtitle: {
		color: '#777'
	},
	removeBtn: {
		paddingHorizontal: 10,
		paddingVertical: 6,
		backgroundColor: '#ffe3e3',
		borderRadius: 8
	},
	removeText: {
		color: '#d33',
		fontWeight: '700'
	},
	empty: {
		textAlign: 'center',
		marginTop: 24,
		color: '#777'
	}
});

