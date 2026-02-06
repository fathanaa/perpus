import React, { useState } from 'react';
import { SafeAreaView, StatusBar, StyleSheet, View } from 'react-native';
import {
  Provider as PaperProvider,
  DefaultTheme,
  Appbar,
  BottomNavigation,
  Text,
} from 'react-native-paper';

// Import screens
import LoginScreen from './LoginScreen';
import HomeScreen from './HomeScreen';
import CatalogScreen from './CatalogScreen';
import BookDetailScreen from './BookDetailScreen';
import HistoryScreen from './HistoryScreen';

// Theme configuration
const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#3498db',
    accent: '#2ecc71',
    background: '#f8f9fa',
    surface: '#ffffff',
    text: '#2c3e50',
  },
};

// Define routes
type RouteState = Array<{
  key: string;
  title: string;
  icon: string;
}>;

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeScreen, setActiveScreen] = useState('home');
  const [selectedBook, setSelectedBook] = useState<any>(null);

  // Bottom Navigation routes
  const [routes] = useState<RouteState>([
    { key: 'home', title: 'Beranda', icon: 'home' },
    { key: 'catalog', title: 'Katalog', icon: 'book' },
    { key: 'history', title: 'Riwayat', icon: 'history' },
  ]);

  const renderScene = () => {
    if (!isLoggedIn) {
      return <LoginScreen onLogin={() => setIsLoggedIn(true)} />;
    }

    if (selectedBook) {
      return (
        <BookDetailScreen 
          book={selectedBook} 
          onBack={() => setSelectedBook(null)} 
        />
      );
    }

    switch (activeScreen) {
      case 'home':
        return (
          <HomeScreen 
            onBookPress={(book: any) => setSelectedBook(book)}
            onNavigateToCatalog={() => setActiveScreen('catalog')}
          />
        );
      case 'catalog':
        return (
          <CatalogScreen 
            onBookPress={(book: any) => setSelectedBook(book)}
          />
        );
      case 'history':
        return <HistoryScreen />;
      default:
        return (
          <HomeScreen 
            onBookPress={(book: any) => setSelectedBook(book)}
            onNavigateToCatalog={() => setActiveScreen('catalog')}
          />
        );
    }
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  return (
    <PaperProvider theme={theme}>
      <SafeAreaView style={styles.container}>
        <StatusBar backgroundColor="#3498db" barStyle="light-content" />
        
        {/* App Header */}
        {isLoggedIn && !selectedBook && (
          <Appbar.Header>
            <Appbar.Content title="Perpustakaan Digital" />
            <Appbar.Action icon="bell" onPress={() => {}} />
            <Appbar.Action icon="logout" onPress={() => setIsLoggedIn(false)} />
          </Appbar.Header>
        )}

        {/* Book Detail Header */}
        {isLoggedIn && selectedBook && (
          <Appbar.Header>
            <Appbar.BackAction onPress={() => setSelectedBook(null)} />
            <Appbar.Content title="Detail Buku" />
          </Appbar.Header>
        )}

        {/* Main Content */}
        <View style={styles.content}>
          {renderScene()}
        </View>

        {/* Bottom Navigation */}
        {isLoggedIn && !selectedBook && (
          <BottomNavigation
            navigationState={{ index: routes.findIndex(r => r.key === activeScreen), routes }}
            onIndexChange={(index) => setActiveScreen(routes[index].key)}
            renderScene={() => <></>}
            shifting={false}
            barStyle={{ backgroundColor: '#ffffff' }}
          />
        )}
      </SafeAreaView>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  content: {
    flex: 1,
  },
});