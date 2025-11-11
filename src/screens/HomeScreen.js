import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, TextInput, FlatList, Image, TouchableOpacity } from 'react-native';
import RECIPES from '../data/recipes';

export default function HomeScreen({ navigation }) {
	const [query, setQuery] = useState('');
	const [category, setCategory] = useState('All');

	const categories = useMemo(() => ['All', ...Array.from(new Set(RECIPES.map(r => r.category)))], []);
	const filtered = useMemo(() => {
		const byName = RECIPES.filter(r => r.title.toLowerCase().includes(query.toLowerCase()));
		if (category === 'All') return byName;
		return byName.filter(r => r.category === category);
	}, [query, category]);

	return (
		<View style={styles.container}>
			<Text style={styles.screenTitle}>Discover</Text>
			<View style={styles.searchRow}>
				<TextInput
					placeholder="Search recipes..."
					placeholderTextColor="#999"
					value={query}
					onChangeText={setQuery}
					style={styles.searchInput}
				/>
			</View>

			<View style={styles.categoryRow}>
				{categories.map((c) => (
					<TouchableOpacity key={c} onPress={() => setCategory(c)} style={[styles.chip, category === c && styles.chipActive]}>
						<Text style={[styles.chipText, category === c && styles.chipTextActive]}>{c}</Text>
					</TouchableOpacity>
				))}
			</View>

			<FlatList
				data={filtered}
				keyExtractor={(item) => item.id}
				contentContainerStyle={{ paddingBottom: 24 }}
				renderItem={({ item }) => (
					<TouchableOpacity style={styles.card} onPress={() => navigation.navigate('RecipeDetails', { recipe: item })}>
						<Image source={{ uri: item.image }} style={styles.cardImage} />
						<View style={styles.cardBody}>
							<Text numberOfLines={1} style={styles.cardTitle}>{item.title}</Text>
							<Text style={styles.cardSubtitle}>{item.category}</Text>
						</View>
					</TouchableOpacity>
				)}
				ListEmptyComponent={<Text style={styles.empty}>No recipes found.</Text>}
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
	searchRow: {
		marginBottom: 8
	},
	searchInput: {
		backgroundColor: '#f2f2f2',
		borderRadius: 12,
		paddingHorizontal: 14,
		paddingVertical: 10,
		fontSize: 16
	},
	categoryRow: {
		flexDirection: 'row',
		flexWrap: 'wrap',
		gap: 8,
		marginBottom: 12
	},
	chip: {
		paddingHorizontal: 12,
		paddingVertical: 8,
		borderRadius: 999,
		backgroundColor: '#eee'
	},
	chipActive: {
		backgroundColor: '#ff6b6b'
	},
	chipText: {
		color: '#333'
	},
	chipTextActive: {
		color: '#fff',
		fontWeight: '700'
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
		height: 170
	},
	cardBody: {
		padding: 12
	},
	cardTitle: {
		fontSize: 18,
		fontWeight: '700',
		marginBottom: 2
	},
	cardSubtitle: {
		color: '#777'
	},
	empty: {
		textAlign: 'center',
		marginTop: 24,
		color: '#777'
	}
});

