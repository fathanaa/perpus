import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  FlatList,
} from 'react-native';
import {
  Text,
  Card,
  TextInput,
  Button,
  Chip,
  List,
  Searchbar,
  SegmentedButtons,
  Divider,
  IconButton,
} from 'react-native-paper';

interface Book {
  id: string;
  title: string;
  author: string;
  category: string;
  year: string;
  pages: string;
  available: boolean;
}

interface CatalogScreenProps {
  onBookPress: (book: Book) => void;
}

const CatalogScreen: React.FC<CatalogScreenProps> = ({ onBookPress }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('recent');

  const categories = [
    { label: 'Semua', value: 'all' },
    { label: 'Teknologi', value: 'technology' },
    { label: 'Fiksi', value: 'fiction' },
    { label: 'Sains', value: 'science' },
    { label: 'Sejarah', value: 'history' },
  ];

  const books: Book[] = [
    { 
      id: '1', 
      title: 'React Native Mastery', 
      author: 'John Doe', 
      category: 'technology',
      year: '2023',
      pages: '320',
      available: true 
    },
    { 
      id: '2', 
      title: 'Clean Code', 
      author: 'Robert Martin', 
      category: 'technology',
      year: '2008',
      pages: '464',
      available: false 
    },
    { 
      id: '3', 
      title: 'The Great Gatsby', 
      author: 'F. Scott Fitzgerald', 
      category: 'fiction',
      year: '1925',
      pages: '180',
      available: true 
    },
    { 
      id: '4', 
      title: 'Sapiens: A Brief History', 
      author: 'Yuval Noah Harari', 
      category: 'history',
      year: '2011',
      pages: '512',
      available: true 
    },
    { 
      id: '5', 
      title: 'Atomic Habits', 
      author: 'James Clear', 
      category: 'science',
      year: '2018',
      pages: '320',
      available: true 
    },
    { 
      id: '6', 
      title: 'Design Patterns', 
      author: 'Gang of Four', 
      category: 'technology',
      year: '1994',
      pages: '395',
      available: false 
    },
  ];

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || book.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const renderBookItem = ({ item }: { item: Book }) => (
    <Card 
      style={styles.bookCard} 
      mode="outlined"
      onPress={() => onBookPress(item)}
    >
      <Card.Content>
        <View style={styles.bookHeader}>
          <View style={styles.bookInfo}>
            <Text style={styles.bookTitle} numberOfLines={2}>{item.title}</Text>
            <Text style={styles.bookAuthor}>{item.author}</Text>
            <View style={styles.bookMeta}>
              <Chip 
                mode="outlined" 
                compact 
                style={styles.categoryChip}
                textStyle={styles.categoryText}
              >
                {item.category}
              </Chip>
              <Text style={styles.bookMetaText}>{item.year} • {item.pages} hlm</Text>
            </View>
          </View>
          <View style={styles.bookStatus}>
            <Chip 
              mode="flat"
              style={[
                styles.availabilityChip,
                { backgroundColor: item.available ? '#d4edda' : '#f8d7da' }
              ]}
              textStyle={{
                color: item.available ? '#155724' : '#721c24'
              }}
            >
              {item.available ? 'Tersedia' : 'Dipinjam'}
            </Chip>
            <IconButton 
              icon="chevron-right" 
              size={20} 
              style={styles.arrowIcon}
            />
          </View>
        </View>
      </Card.Content>
    </Card>
  );

  return (
    <View style={styles.container}>
      {/* Search Bar */}
      <Card style={styles.searchCard}>
        <Card.Content>
          <Searchbar
            placeholder="Cari buku, penulis, atau kategori..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            style={styles.searchBar}
            iconColor="#3498db"
          />
        </Card.Content>
      </Card>

      {/* Filter Section */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.filterScroll}
        contentContainerStyle={styles.filterContainer}
      >
        {categories.map((category) => (
          <Chip
            key={category.value}
            selected={selectedCategory === category.value}
            onPress={() => setSelectedCategory(category.value)}
            style={[
              styles.filterChip,
              selectedCategory === category.value && styles.filterChipSelected
            ]}
            textStyle={[
              styles.filterChipText,
              selectedCategory === category.value && styles.filterChipTextSelected
            ]}
          >
            {category.label}
          </Chip>
        ))}
      </ScrollView>

      {/* Sort Options */}
      <Card style={styles.sortCard}>
        <Card.Content>
          <View style={styles.sortContainer}>
            <Text style={styles.sortLabel}>Urutkan:</Text>
            <SegmentedButtons
              value={sortBy}
              onValueChange={setSortBy}
              buttons={[
                { value: 'recent', label: 'Terbaru' },
                { value: 'title', label: 'Judul' },
                { value: 'popular', label: 'Populer' },
              ]}
              style={styles.segmentedButtons}
            />
          </View>
        </Card.Content>
      </Card>

      {/* Results Info */}
      <View style={styles.resultsInfo}>
        <Text style={styles.resultsText}>
          {filteredBooks.length} buku ditemukan
        </Text>
        <Button 
          mode="text" 
          icon="filter-variant"
          style={styles.filterButton}
        >
          Filter Lanjutan
        </Button>
      </View>

      {/* Books List */}
      <FlatList
        data={filteredBooks}
        renderItem={renderBookItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.booksList}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <Divider style={styles.divider} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  searchCard: {
    margin: 16,
    marginBottom: 8,
    elevation: 2,
  },
  searchBar: {
    backgroundColor: 'white',
    elevation: 0,
  },
  filterScroll: {
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  filterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  filterChip: {
    marginRight: 8,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#dfe6e9',
  },
  filterChipSelected: {
    backgroundColor: '#3498db',
    borderColor: '#3498db',
  },
  filterChipText: {
    color: '#2c3e50',
  },
  filterChipTextSelected: {
    color: 'white',
  },
  sortCard: {
    marginHorizontal: 16,
    marginBottom: 12,
    elevation: 1,
  },
  sortContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sortLabel: {
    fontSize: 14,
    color: '#2c3e50',
    fontWeight: '600',
  },
  segmentedButtons: {
    flex: 1,
    marginLeft: 12,
  },
  resultsInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  resultsText: {
    fontSize: 14,
    color: '#7f8c8d',
  },
  filterButton: {
    height: 36,
  },
  booksList: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  bookCard: {
    marginVertical: 4,
    backgroundColor: 'white',
  },
  bookHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  bookInfo: {
    flex: 1,
    marginRight: 12,
  },
  bookTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 4,
  },
  bookAuthor: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 8,
  },
  bookMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryChip: {
    height: 24,
    marginRight: 8,
    borderColor: '#3498db',
  },
  categoryText: {
    fontSize: 11,
    color: '#3498db',
  },
  bookMetaText: {
    fontSize: 12,
    color: '#95a5a6',
  },
  bookStatus: {
    alignItems: 'center',
  },
  availabilityChip: {
    height: 28,
    marginBottom: 4,
  },
  arrowIcon: {
    margin: 0,
    marginTop: 4,
  },
  divider: {
    marginVertical: 4,
  },
});

export default CatalogScreen;