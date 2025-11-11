import React, { useMemo } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from 'react-native';
import { useFavorites } from '../context/FavoritesContext';

export default function RecipeDetailsScreen({ route }) {
	const { recipe: passedRecipe } = route.params || {};
	const recipe = useMemo(() => passedRecipe, [passedRecipe]);
	const { isFavorite, toggleFavorite } = useFavorites();

	if (!recipe) {
		return (
			<View style={[styles.container, { alignItems: 'center', justifyContent: 'center' }]}>
				<Text>Recipe not found.</Text>
			</View>
		);
	}

	const fav = isFavorite(recipe.id);

	return (
		<ScrollView style={styles.screen} contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
			<View style={[styles.heroWrap, styles.shadow]}>
				<Image source={{ uri: recipe.image }} style={styles.image} />
				<View style={styles.heroOverlay} />
				<View style={styles.heroContent}>
					<Text numberOfLines={2} style={styles.title}>{recipe.title}</Text>
					<View style={styles.metaRow}>
						<View style={styles.chip}>
							<Text style={styles.chipText}>{recipe.category}</Text>
						</View>
						<TouchableOpacity onPress={() => toggleFavorite(recipe.id)} style={[styles.favBtn, fav && styles.favBtnActive]}>
							<Text style={[styles.favText, fav && styles.favTextActive]}>{fav ? '★ Favorited' : '☆ Favorite'}</Text>
						</TouchableOpacity>
					</View>
				</View>
			</View>

			<View style={[styles.card, styles.shadow]}>
				<Text style={styles.sectionTitle}>Ingredients</Text>
				<View style={styles.list}>
					{recipe.ingredients.map((ing, idx) => (
						<View key={idx} style={styles.bulletRow}>
							<Text style={styles.bullet}>{'\u2022'}</Text>
							<Text style={styles.itemText}>{ing}</Text>
						</View>
					))}
				</View>
			</View>

			<View style={[styles.card, styles.shadow]}>
				<Text style={styles.sectionTitle}>Steps</Text>
				<View style={styles.list}>
					{recipe.steps.map((step, idx) => (
						<View key={idx} style={styles.stepRow}>
							<Text style={styles.stepIndex}>{idx + 1}.</Text>
							<Text style={styles.itemText}>{step}</Text>
						</View>
					))}
				</View>
			</View>
		</ScrollView>
	);
}

const styles = StyleSheet.create({
	screen: {
		backgroundColor: '#fafafa'
	},
	container: {
		padding: 16
	},
	heroWrap: {
		position: 'relative',
		borderRadius: 16,
		overflow: 'hidden',
		marginBottom: 16
	},
	image: {
		width: '100%',
		height: 260
	},
	heroOverlay: {
		position: 'absolute',
		left: 0,
		right: 0,
		bottom: 0,
		height: '50%',
		backgroundColor: 'rgba(0,0,0,0.35)'
	},
	heroContent: {
		position: 'absolute',
		left: 16,
		right: 16,
		bottom: 16
	},
	title: {
		fontSize: 26,
		fontWeight: '800',
		color: '#fff',
		marginBottom: 10
	},
	metaRow: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between'
	},
	chip: {
		backgroundColor: 'rgba(255,255,255,0.9)',
		paddingHorizontal: 12,
		paddingVertical: 6,
		borderRadius: 999
	},
	chipText: {
		color: '#333',
		fontWeight: '700'
	},
	favBtn: {
		paddingHorizontal: 12,
		paddingVertical: 8,
		borderRadius: 10,
		backgroundColor: 'rgba(255,255,255,0.9)'
	},
	favBtnActive: {
		backgroundColor: '#ff6b6b'
	},
	favText: { color: '#333', fontWeight: '800' },
	favTextActive: { color: '#fff', fontWeight: '800' },
	card: {
		backgroundColor: '#fff',
		borderRadius: 16,
		padding: 14,
		marginBottom: 14,
		borderWidth: StyleSheet.hairlineWidth,
		borderColor: '#eaeaea'
	},
	sectionTitle: {
		fontSize: 18,
		fontWeight: '900',
		marginBottom: 8
	},
	list: {
		gap: 10
	},
	bulletRow: {
		flexDirection: 'row',
		alignItems: 'flex-start',
		gap: 8
	},
	stepRow: {
		flexDirection: 'row',
		alignItems: 'flex-start',
		gap: 8
	},
	bullet: {
		fontSize: 16,
		lineHeight: 22
	},
	stepIndex: {
		fontWeight: '800',
		width: 22,
		color: '#ff6b6b'
	},
	itemText: {
		flex: 1,
		color: '#333',
		lineHeight: 22
	},
	shadow: {
		shadowColor: '#000',
		shadowOpacity: 0.1,
		shadowRadius: 8,
		shadowOffset: { width: 0, height: 4 },
		elevation: 3
	}
});

