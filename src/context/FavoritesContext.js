import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'myrecipebook:favorites';

const FavoritesContext = createContext({
	favoriteIds: [],
	isFavorite: (_id) => false,
	toggleFavorite: (_id) => {},
	addFavorite: (_id) => {},
	removeFavorite: (_id) => {}
});

export function FavoritesProvider({ children }) {
	const [favoriteIds, setFavoriteIds] = useState([]);
	const [rehydrated, setRehydrated] = useState(false);

	useEffect(() => {
		(async () => {
			try {
				const raw = await AsyncStorage.getItem(STORAGE_KEY);
				if (raw) {
					const parsed = JSON.parse(raw);
					if (Array.isArray(parsed)) setFavoriteIds(parsed);
				}
			} catch {}
			setRehydrated(true);
		})();
	}, []);

	useEffect(() => {
		if (!rehydrated) return;
		AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(favoriteIds)).catch(() => {});
	}, [favoriteIds, rehydrated]);

	const isFavorite = useCallback((id) => favoriteIds.includes(id), [favoriteIds]);
	const addFavorite = useCallback((id) => {
		setFavoriteIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
	}, []);
	const removeFavorite = useCallback((id) => {
		setFavoriteIds((prev) => prev.filter((x) => x !== id));
	}, []);
	const toggleFavorite = useCallback((id) => {
		setFavoriteIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
	}, []);

	const value = useMemo(
		() => ({ favoriteIds, isFavorite, addFavorite, removeFavorite, toggleFavorite }),
		[favoriteIds, isFavorite, addFavorite, removeFavorite, toggleFavorite]
	);

	return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
	return useContext(FavoritesContext);
}

