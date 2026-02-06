import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import {
  Text,
  Card,
  Button,
  Avatar,
  Chip,
  Divider,
  IconButton,
  ProgressBar,
  List,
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

interface BookDetailScreenProps {
  book: Book;
  onBack: () => void;
}

const BookDetailScreen: React.FC<BookDetailScreenProps> = ({ book, onBack }) => {
  const bookDetails = {
    isbn: '978-1234567890',
    publisher: 'Tech Publishing',
    language: 'Indonesia',
    description: 'Buku ini membahas tentang React Native dari dasar hingga advanced. Cocok untuk pemula yang ingin belajar mobile development. Materi disajikan dengan contoh kode yang praktis dan mudah dipahami.',
    rating: 4.8,
    totalReviews: 128,
    totalCopies: 10,
    availableCopies: 3,
    waitlist: 5,
  };

  const similarBooks = [
    { id: '1', title: 'Advanced React Patterns', author: 'Sarah Johnson' },
    { id: '2', title: 'Mobile UI/UX Design', author: 'Jane Smith' },
    { id: '3', title: 'JavaScript ES6+ Guide', author: 'Mike Brown' },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Book Cover Section */}
      <Card style={styles.coverCard}>
        <Card.Content style={styles.coverContent}>
          <Avatar.Icon 
            size={120} 
            icon="book-open-page-variant" 
            style={styles.bookCover}
            color="#3498db"
          />
          <View style={styles.coverInfo}>
            <Text style={styles.bookTitle} numberOfLines={3}>{book.title}</Text>
            <Text style={styles.bookAuthor}>oleh {book.author}</Text>
            
            <View style={styles.ratingContainer}>
              <View style={styles.ratingStars}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <IconButton
                    key={star}
                    icon="star"
                    size={16}
                    iconColor={star <= 4 ? '#FFD700' : '#ddd'}
                    style={styles.starIcon}
                  />
                ))}
              </View>
              <Text style={styles.ratingText}>
                {bookDetails.rating} ({bookDetails.totalReviews} ulasan)
              </Text>
            </View>

            <Chip 
              mode="flat"
              style={[
                styles.availabilityChip,
                { backgroundColor: book.available ? '#d4edda' : '#f8d7da' }
              ]}
              textStyle={{
                color: book.available ? '#155724' : '#721c24',
                fontWeight: 'bold',
              }}
            >
              {book.available ? 'TERSEDIA UNTUK DIPINJAM' : 'SEDANG DIPINJAM'}
            </Chip>
          </View>
        </Card.Content>
      </Card>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <Button
          mode="contained"
          icon={book.available ? "book-plus" : "clock-outline"}
          disabled={!book.available}
          style={[
            styles.borrowButton,
            !book.available && styles.disabledButton
          ]}
          contentStyle={styles.buttonContent}
        >
          {book.available ? 'Pinjam Buku' : 'Daftar Antri'}
        </Button>
        
        <Button
          mode="outlined"
          icon="heart-outline"
          style={styles.wishlistButton}
          contentStyle={styles.buttonContent}
        >
          Wishlist
        </Button>
      </View>

      {/* Book Details */}
      <Card style={styles.detailsCard}>
        <Card.Content>
          <Text style={styles.sectionTitle}>Deskripsi Buku</Text>
          <Text style={styles.descriptionText}>
            {bookDetails.description}
          </Text>
        </Card.Content>
      </Card>

      {/* Book Information */}
      <Card style={styles.detailsCard}>
        <Card.Content>
          <Text style={styles.sectionTitle}>Informasi Buku</Text>
          <List.Section>
            <List.Item
              title="Kategori"
              description={book.category}
              left={props => <List.Icon {...props} icon="folder" />}
            />
            <Divider />
            <List.Item
              title="Tahun Terbit"
              description={book.year}
              left={props => <List.Icon {...props} icon="calendar" />}
            />
            <Divider />
            <List.Item
              title="Jumlah Halaman"
              description={`${book.pages} halaman`}
              left={props => <List.Icon {...props} icon="file-document" />}
            />
            <Divider />
            <List.Item
              title="ISBN"
              description={bookDetails.isbn}
              left={props => <List.Icon {...props} icon="barcode" />}
            />
            <Divider />
            <List.Item
              title="Penerbit"
              description={bookDetails.publisher}
              left={props => <List.Icon {...props} icon="office-building" />}
            />
            <Divider />
            <List.Item
              title="Bahasa"
              description={bookDetails.language}
              left={props => <List.Icon {...props} icon="translate" />}
            />
          </List.Section>
        </Card.Content>
      </Card>

      {/* Availability Status */}
      <Card style={styles.detailsCard}>
        <Card.Content>
          <Text style={styles.sectionTitle}>Status Ketersediaan</Text>
          <View style={styles.availabilityContainer}>
            <View style={styles.availabilityInfo}>
              <Text style={styles.availabilityText}>Total Salinan</Text>
              <Text style={styles.availabilityNumber}>{bookDetails.totalCopies}</Text>
            </View>
            <View style={styles.availabilityInfo}>
              <Text style={styles.availabilityText}>Tersedia</Text>
              <Text style={[styles.availabilityNumber, { color: '#27ae60' }]}>
                {bookDetails.availableCopies}
              </Text>
            </View>
            <View style={styles.availabilityInfo}>
              <Text style={styles.availabilityText}>Dalam Antrian</Text>
              <Text style={[styles.availabilityNumber, { color: '#e74c3c' }]}>
                {bookDetails.waitlist}
              </Text>
            </View>
          </View>
          <ProgressBar 
            progress={bookDetails.availableCopies / bookDetails.totalCopies} 
            color="#3498db"
            style={styles.progressBar}
          />
        </Card.Content>
      </Card>

      {/* Similar Books */}
      <Card style={styles.detailsCard}>
        <Card.Content>
          <Text style={styles.sectionTitle}>Buku Serupa</Text>
          {similarBooks.map((similarBook) => (
            <List.Item
              key={similarBook.id}
              title={similarBook.title}
              description={similarBook.author}
              left={props => (
                <Avatar.Icon 
                  {...props} 
                  icon="book" 
                  size={40}
                  style={styles.similarBookIcon}
                />
              )}
              right={props => (
                <IconButton 
                  {...props}
                  icon="chevron-right"
                  onPress={() => {}}
                  style={styles.similarBookButton}
                />
              )}
              style={styles.similarBookItem}
            />
          ))}
        </Card.Content>
      </Card>
    </ScrollView>
  );
};

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  coverCard: {
    margin: 16,
    marginBottom: 12,
    elevation: 4,
  },
  coverContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  bookCover: {
    backgroundColor: '#e3f2fd',
    marginRight: 16,
  },
  coverInfo: {
    flex: 1,
  },
  bookTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 4,
    lineHeight: 24,
  },
  bookAuthor: {
    fontSize: 16,
    color: '#7f8c8d',
    marginBottom: 12,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  ratingStars: {
    flexDirection: 'row',
    marginRight: 8,
  },
  starIcon: {
    margin: 0,
    padding: 0,
  },
  ratingText: {
    fontSize: 14,
    color: '#7f8c8d',
  },
  availabilityChip: {
    alignSelf: 'flex-start',
    height: 32,
  },
  actionButtons: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  borrowButton: {
    flex: 2,
    marginRight: 8,
    backgroundColor: '#3498db',
  },
  wishlistButton: {
    flex: 1,
    borderColor: '#3498db',
  },
  disabledButton: {
    backgroundColor: '#bdc3c7',
  },
  buttonContent: {
    height: 48,
  },
  detailsCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 16,
  },
  descriptionText: {
    fontSize: 14,
    color: '#34495e',
    lineHeight: 22,
  },
  availabilityContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  availabilityInfo: {
    alignItems: 'center',
  },
  availabilityText: {
    fontSize: 12,
    color: '#7f8c8d',
    marginBottom: 4,
  },
  availabilityNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ecf0f1',
  },
  similarBookIcon: {
    backgroundColor: '#3498db',
  },
  similarBookItem: {
    paddingVertical: 8,
  },
  similarBookButton: {
    height: 40,
  },
});

export default BookDetailScreen;