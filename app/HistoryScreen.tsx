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
  Chip,
  SegmentedButtons,
  Divider,
  IconButton,
  List,
  Button,
  Avatar,
  ProgressBar,
} from 'react-native-paper';

interface HistoryItem {
  id: string;
  title: string;
  author: string;
  borrowDate: string;
  returnDate: string;
  dueDate: string;
  status: 'active' | 'returned' | 'overdue';
  statusText: string;
  statusColor: string;
}

const HistoryScreen: React.FC = () => {
  const [filter, setFilter] = useState('all');

  const historyItems: HistoryItem[] = [
    {
      id: '1',
      title: 'React Native Mastery',
      author: 'John Doe',
      borrowDate: '2024-03-01',
      returnDate: '2024-03-15',
      dueDate: '2024-03-15',
      status: 'returned',
      statusText: 'Dikembalikan',
      statusColor: '#27ae60',
    },
    {
      id: '2',
      title: 'Clean Code',
      author: 'Robert Martin',
      borrowDate: '2024-03-10',
      returnDate: '',
      dueDate: '2024-03-24',
      status: 'active',
      statusText: 'Dipinjam',
      statusColor: '#3498db',
    },
    {
      id: '3',
      title: 'The Great Gatsby',
      author: 'F. Scott Fitzgerald',
      borrowDate: '2024-02-20',
      returnDate: '2024-03-05',
      dueDate: '2024-02-27',
      status: 'overdue',
      statusText: 'Terlambat',
      statusColor: '#e74c3c',
    },
    {
      id: '4',
      title: 'Sapiens: A Brief History',
      author: 'Yuval Noah Harari',
      borrowDate: '2024-02-15',
      returnDate: '2024-03-01',
      dueDate: '2024-03-01',
      status: 'returned',
      statusText: 'Dikembalikan',
      statusColor: '#27ae60',
    },
    {
      id: '5',
      title: 'Atomic Habits',
      author: 'James Clear',
      borrowDate: '2024-03-05',
      returnDate: '',
      dueDate: '2024-03-19',
      status: 'active',
      statusText: 'Dipinjam',
      statusColor: '#3498db',
    },
  ];

  const stats = {
    totalBorrowed: 24,
    currentlyBorrowed: 2,
    returnedOnTime: 20,
    overdue: 2,
  };

  const filteredHistory = filter === 'all' 
    ? historyItems 
    : historyItems.filter(item => item.status === filter);

  const renderHistoryItem = ({ item }: { item: HistoryItem }) => (
    <Card style={styles.historyCard} mode="outlined">
      <Card.Content>
        <View style={styles.historyHeader}>
          <View style={styles.bookInfo}>
            <Avatar.Icon 
              size={40} 
              icon="book" 
              style={styles.bookIcon}
            />
            <View style={styles.bookDetails}>
              <Text style={styles.historyTitle} numberOfLines={2}>{item.title}</Text>
              <Text style={styles.historyAuthor}>{item.author}</Text>
            </View>
          </View>
          <Chip 
            mode="flat"
            style={[styles.statusChip, { backgroundColor: `${item.statusColor}20` }]}
            textStyle={{ color: item.statusColor, fontWeight: '600' }}
          >
            {item.statusText}
          </Chip>
        </View>

        <Divider style={styles.divider} />

        <View style={styles.dateInfo}>
          <View style={styles.dateItem}>
            <Text style={styles.dateLabel}>Tanggal Pinjam</Text>
            <Text style={styles.dateValue}>{item.borrowDate}</Text>
          </View>
          <View style={styles.dateItem}>
            <Text style={styles.dateLabel}>Jatuh Tempo</Text>
            <Text style={styles.dateValue}>{item.dueDate}</Text>
          </View>
          <View style={styles.dateItem}>
            <Text style={styles.dateLabel}>Tanggal Kembali</Text>
            <Text style={styles.dateValue}>
              {item.returnDate || 'Masih dipinjam'}
            </Text>
          </View>
        </View>

        {item.status === 'active' && (
          <Button
            mode="contained"
            icon="refresh"
            style={styles.extendButton}
            contentStyle={styles.extendButtonContent}
          >
            Perpanjang Pinjaman
          </Button>
        )}
      </Card.Content>
    </Card>
  );

  return (
    <View style={styles.container}>
      {/* Stats Overview */}
      <Card style={styles.statsCard}>
        <Card.Content>
          <Text style={styles.statsTitle}>Statistik Peminjaman</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{stats.totalBorrowed}</Text>
              <Text style={styles.statLabel}>Total Dipinjam</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: '#3498db' }]}>
                {stats.currentlyBorrowed}
              </Text>
              <Text style={styles.statLabel}>Sedang Dipinjam</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: '#27ae60' }]}>
                {stats.returnedOnTime}
              </Text>
              <Text style={styles.statLabel}>Tepat Waktu</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: '#e74c3c' }]}>
                {stats.overdue}
              </Text>
              <Text style={styles.statLabel}>Terlambat</Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      {/* Filter Section */}
      <Card style={styles.filterCard}>
        <Card.Content>
          <SegmentedButtons
            value={filter}
            onValueChange={setFilter}
            buttons={[
              { value: 'all', label: 'Semua' },
              { value: 'active', label: 'Aktif' },
              { value: 'returned', label: 'Selesai' },
              { value: 'overdue', label: 'Terlambat' },
            ]}
            style={styles.filterButtons}
          />
        </Card.Content>
      </Card>

      {/* Active Loans Progress */}
      {stats.currentlyBorrowed > 0 && (
        <Card style={styles.progressCard}>
          <Card.Content>
            <View style={styles.progressHeader}>
              <Text style={styles.progressTitle}>Pinjaman Aktif</Text>
              <Text style={styles.progressSubtitle}>
                {stats.currentlyBorrowed} buku sedang dipinjam
              </Text>
            </View>
            <ProgressBar 
              progress={0.7} 
              color="#3498db"
              style={styles.progressBar}
            />
            <Text style={styles.progressText}>
              14 hari tersisa dari 20 hari maksimal
            </Text>
          </Card.Content>
        </Card>
      )}

      {/* History List Header */}
      <View style={styles.listHeader}>
        <Text style={styles.listTitle}>Riwayat Peminjaman</Text>
        <Text style={styles.listCount}>
          {filteredHistory.length} transaksi
        </Text>
      </View>

      {/* History List */}
      <FlatList
        data={filteredHistory}
        renderItem={renderHistoryItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.historyList}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.listSpacer} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  statsCard: {
    margin: 16,
    marginBottom: 12,
    elevation: 3,
  },
  statsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statItem: {
    width: '48%',
    alignItems: 'center',
    marginBottom: 16,
    padding: 12,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#7f8c8d',
    textAlign: 'center',
  },
  filterCard: {
    marginHorizontal: 16,
    marginBottom: 12,
    elevation: 2,
  },
  filterButtons: {
    marginHorizontal: -8,
  },
  progressCard: {
    marginHorizontal: 16,
    marginBottom: 12,
    elevation: 2,
  },
  progressHeader: {
    marginBottom: 12,
  },
  progressTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
  },
  progressSubtitle: {
    fontSize: 14,
    color: '#7f8c8d',
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    marginBottom: 8,
  },
  progressText: {
    fontSize: 12,
    color: '#95a5a6',
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  listTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  listCount: {
    fontSize: 14,
    color: '#7f8c8d',
  },
  historyList: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  listSpacer: {
    height: 8,
  },
  historyCard: {
    backgroundColor: 'white',
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  bookInfo: {
    flexDirection: 'row',
    flex: 1,
    marginRight: 12,
  },
  bookIcon: {
    backgroundColor: '#3498db',
    marginRight: 12,
  },
  bookDetails: {
    flex: 1,
  },
  historyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 2,
  },
  historyAuthor: {
    fontSize: 14,
    color: '#7f8c8d',
  },
  statusChip: {
    height: 32,
  },
  divider: {
    marginVertical: 12,
  },
  dateInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  dateItem: {
    flex: 1,
  },
  dateLabel: {
    fontSize: 12,
    color: '#95a5a6',
    marginBottom: 4,
  },
  dateValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
  },
  extendButton: {
    backgroundColor: '#3498db',
  },
  extendButtonContent: {
    height: 36,
  },
});

export default HistoryScreen;