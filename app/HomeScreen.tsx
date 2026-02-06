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
  Avatar,
  Button,
  IconButton,
  Chip,
  List,
} from 'react-native-paper';

interface Book {
  id: string;
  title: string;
  author: string;
  category: string;
  available: boolean;
}

interface HomeScreenProps {
  onBookPress: (book: Book) => void;
  onNavigateToCatalog: () => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onBookPress, onNavigateToCatalog }) => {
  const stats = [
    { id: '1', title: 'Dipinjam', value: '3', icon: 'book', color: '#3498db' },
    { id: '2', title: 'Tenggat', value: '2', icon: 'clock-alert', color: '#e74c3c' },
    { id: '3', title: 'Favorit', value: '5', icon: 'heart', color: '#9b59b6' },
  ];

  const books: Book[] = [
    { id: '1', title: 'React Native Mastery', author: 'John Doe', category: 'Teknologi', available: true },
    { id: '2', title: 'Clean Code', author: 'Robert Martin', category: 'Teknologi', available: false },
    { id: '3', title: 'The Great Gatsby', author: 'F. Scott', category: 'Fiksi', available: true },
  ];

  const announcements = [
    { id: '1', title: 'Perpanjangan Masa Pinjam', description: 'Masa pinjam kini bisa diperpanjang online' },
    { id: '2', title: 'Buku Baru', description: '500 buku baru telah tersedia' },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Welcome Section */}
      <Card style={styles.welcomeCard}>
        <Card.Content>
          <View style={styles.welcomeHeader}>
            <View>
              <Text style={styles.greeting}>Selamat Pagi,</Text>
              <Text style={styles.userName}>Ahmad Fauzi</Text>
              <Text style={styles.memberId}>Member ID: LIB2024001</Text>
            </View>
            <Avatar.Text size={50} label="AF" style={styles.avatar} />
          </View>
        </Card.Content>
      </Card>

      {/* Stats Section */}
      <View style={styles.statsContainer}>
        {stats.map((stat) => (
          <Card key={stat.id} style={styles.statCard}>
            <Card.Content style={styles.statContent}>
              <Avatar.Icon 
                size={40} 
                icon={stat.icon} 
                style={[styles.statIcon, { backgroundColor: `${stat.color}20` }]}
                color={stat.color}
              />
              <View style={styles.statText}>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statTitle}>{stat.title}</Text>
              </View>
            </Card.Content>
          </Card>
        ))}
      </View>

      {/* Quick Actions */}
      <Card style={styles.sectionCard}>
        <Card.Content>
          <Text style={styles.sectionTitle}>Aksi Cepat</Text>
          <View style={styles.actionsContainer}>
            <Button
              mode="contained"
              icon="book-search"
              onPress={onNavigateToCatalog}
              style={styles.actionButton}
              contentStyle={styles.actionButtonContent}
            >
              Cari Buku
            </Button>
            <Button
              mode="outlined"
              icon="book-plus"
              style={styles.actionButton}
              contentStyle={styles.actionButtonContent}
            >
              Pinjam
            </Button>
            <Button
              mode="outlined"
              icon="history"
              style={styles.actionButton}
              contentStyle={styles.actionButtonContent}
            >
              Riwayat
            </Button>
          </View>
        </Card.Content>
      </Card>

      {/* Recent Books */}
      <Card style={styles.sectionCard}>
        <Card.Content>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Buku Terbaru</Text>
            <Button mode="text" onPress={onNavigateToCatalog}>
              Lihat Semua
            </Button>
          </View>
          
          {books.map((book) => (
            <List.Item
              key={book.id}
              title={book.title}
              description={book.author}
              left={props => (
                <Avatar.Icon 
                  {...props} 
                  icon="book" 
                  style={{ backgroundColor: '#3498db' }}
                />
              )}
              right={props => (
                <Chip 
                  mode="outlined"
                  style={[
                    styles.statusChip,
                    { borderColor: book.available ? '#2ecc71' : '#e74c3c' }
                  ]}
                  textStyle={{ 
                    color: book.available ? '#2ecc71' : '#e74c3c' 
                  }}
                >
                  {book.available ? 'Tersedia' : 'Dipinjam'}
                </Chip>
              )}
              onPress={() => onBookPress(book)}
              style={styles.bookItem}
            />
          ))}
        </Card.Content>
      </Card>

      {/* Announcements */}
      <Card style={styles.sectionCard}>
        <Card.Content>
          <Text style={styles.sectionTitle}>Pengumuman</Text>
          {announcements.map((announcement) => (
            <Card key={announcement.id} mode="outlined" style={styles.announcementCard}>
              <Card.Content>
                <View style={styles.announcementHeader}>
                  <Avatar.Icon size={30} icon="bullhorn" style={styles.announcementIcon} />
                  <Text style={styles.announcementTitle}>{announcement.title}</Text>
                </View>
                <Text style={styles.announcementDescription}>
                  {announcement.description}
                </Text>
              </Card.Content>
            </Card>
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
  welcomeCard: {
    margin: 16,
    elevation: 4,
  },
  welcomeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: {
    fontSize: 14,
    color: '#7f8c8d',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  memberId: {
    fontSize: 12,
    color: '#95a5a6',
    marginTop: 2,
  },
  avatar: {
    backgroundColor: '#3498db',
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    marginHorizontal: 4,
    elevation: 2,
  },
  statContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statIcon: {
    marginRight: 12,
  },
  statText: {
    flex: 1,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  statTitle: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  sectionCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 12,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 1,
    marginHorizontal: 4,
  },
  actionButtonContent: {
    height: 40,
  },
  bookItem: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#ecf0f1',
  },
  statusChip: {
    height: 32,
    alignSelf: 'center',
  },
  announcementCard: {
    marginBottom: 12,
    backgroundColor: '#e3f2fd',
  },
  announcementHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  announcementIcon: {
    backgroundColor: '#3498db',
    marginRight: 12,
  },
  announcementTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
  },
  announcementDescription: {
    fontSize: 14,
    color: '#34495e',
    lineHeight: 20,
  },
});

export default HomeScreen;