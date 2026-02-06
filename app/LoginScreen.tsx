import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import {
  Text,
  TextInput,
  Button,
  Card,
  Avatar,
  IconButton,
} from 'react-native-paper';

interface LoginScreenProps {
  onLogin: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    if (username && password) {
      onLogin();
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          {/* Logo Section */}
          <View style={styles.logoContainer}>
            <Avatar.Icon 
              size={100} 
              icon="library" 
              style={styles.logo}
              color="#3498db"
            />
            <Text style={styles.title}>Perpustakaan</Text>
            <Text style={styles.subtitle}>Digital</Text>
          </View>

          {/* Login Form */}
          <Card style={styles.card}>
            <Card.Content>
              <Text style={styles.loginTitle}>Masuk ke Akun</Text>
              
              <TextInput
                label="Username"
                value={username}
                onChangeText={setUsername}
                mode="outlined"
                style={styles.input}
                left={<TextInput.Icon icon="account" />}
              />
              
              <TextInput
                label="Password"
                value={password}
                onChangeText={setPassword}
                mode="outlined"
                secureTextEntry={!showPassword}
                style={styles.input}
                left={<TextInput.Icon icon="lock" />}
                right={
                  <TextInput.Icon
                    icon={showPassword ? "eye-off" : "eye"}
                    onPress={() => setShowPassword(!showPassword)}
                  />
                }
              />

              <Button
                mode="contained"
                onPress={handleLogin}
                style={styles.loginButton}
                contentStyle={styles.loginButtonContent}
              >
                <Text style={styles.loginButtonText}>MASUK</Text>
              </Button>

              <View style={styles.demoInfo}>
                <Text style={styles.demoText}>
                  Gunakan: demo / demo
                </Text>
              </View>

              <View style={styles.divider}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>ATAU</Text>
                <View style={styles.dividerLine} />
              </View>

              <Button
                mode="outlined"
                onPress={handleLogin}
                style={styles.guestButton}
                icon="account-plus"
              >
                Daftar Akun Baru
              </Button>
            </Card.Content>
          </Card>

          {/* Quick Info */}
          <Card style={styles.infoCard}>
            <Card.Content>
              <View style={styles.infoRow}>
                <IconButton icon="book-open" size={20} />
                <View style={styles.infoTextContainer}>
                  <Text style={styles.infoTitle}>5000+ Buku</Text>
                  <Text style={styles.infoSubtitle}>Koleksi terlengkap</Text>
                </View>
              </View>
              <View style={styles.infoRow}>
                <IconButton icon="clock" size={20} />
                <View style={styles.infoTextContainer}>
                  <Text style={styles.infoTitle}>24/7 Akses</Text>
                  <Text style={styles.infoSubtitle}>Buka setiap hari</Text>
                </View>
              </View>
            </Card.Content>
          </Card>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    padding: 20,
    justifyContent: 'center',
    flex: 1,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logo: {
    backgroundColor: '#e3f2fd',
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  subtitle: {
    fontSize: 24,
    color: '#3498db',
    fontWeight: '600',
  },
  card: {
    marginBottom: 20,
    elevation: 4,
  },
  loginTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#2c3e50',
  },
  input: {
    marginBottom: 15,
    backgroundColor: 'white',
  },
  loginButton: {
    marginTop: 10,
    borderRadius: 8,
    backgroundColor: '#3498db',
  },
  loginButtonContent: {
    paddingVertical: 8,
  },
  loginButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  },
  demoInfo: {
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 20,
  },
  demoText: {
    color: '#7f8c8d',
    fontSize: 14,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#ecf0f1',
  },
  dividerText: {
    marginHorizontal: 10,
    color: '#95a5a6',
    fontSize: 12,
  },
  guestButton: {
    borderColor: '#3498db',
  },
  infoCard: {
    marginTop: 10,
    elevation: 2,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 5,
  },
  infoTextContainer: {
    marginLeft: 10,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
  },
  infoSubtitle: {
    fontSize: 14,
    color: '#7f8c8d',
  },
});

export default LoginScreen;