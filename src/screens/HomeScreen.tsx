import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  Platform,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import * as Animatable from 'react-native-animatable';

// const {width} = Dimensions.get('window');

const HomeScreen: React.FC = () => {
  const handleContactPress = () => {
    // Navigate to contact screen or open contact methods
    console.log('Contact pressed');
  };

  const handleProjectsPress = () => {
    // Navigate to projects screen
    console.log('Projects pressed');
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <LinearGradient
        colors={['#007AFF', '#5856D6']}
        style={styles.headerGradient}>
        <Animatable.View
          animation="fadeInDown"
          duration={1000}
          style={styles.headerContent}>
          <View style={styles.avatarContainer}>
            <Image
              source={{
                uri: 'https://via.placeholder.com/150x150/007AFF/FFFFFF?text=V',
              }}
              style={styles.avatar}
            />
          </View>
          <Text style={styles.name}>Venkatesh Ventrapragada</Text>
          <Text style={styles.title}>Full-Stack Developer</Text>
          <Text style={styles.subtitle}>
            Web & Mobile Application Developer
          </Text>
        </Animatable.View>
      </LinearGradient>

      <View style={styles.content}>
        <Animatable.View
          animation="fadeInUp"
          duration={1000}
          delay={300}
          style={styles.welcomeSection}>
          <Text style={styles.welcomeTitle}>Welcome to My Portfolio</Text>
          <Text style={styles.welcomeText}>
            I'm a passionate developer specializing in creating beautiful,
            functional web and mobile applications. With expertise in React,
            React Native, Node.js, and modern web technologies.
          </Text>
        </Animatable.View>

        <Animatable.View
          animation="fadeInUp"
          duration={1000}
          delay={600}
          style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>50+</Text>
            <Text style={styles.statLabel}>Projects</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>3+</Text>
            <Text style={styles.statLabel}>Years</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>100%</Text>
            <Text style={styles.statLabel}>Satisfaction</Text>
          </View>
        </Animatable.View>

        <Animatable.View
          animation="fadeInUp"
          duration={1000}
          delay={900}
          style={styles.actionButtons}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={handleProjectsPress}>
            <Text style={styles.primaryButtonText}>View My Work</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={handleContactPress}>
            <Text style={styles.secondaryButtonText}>Get In Touch</Text>
          </TouchableOpacity>
        </Animatable.View>

        <Animatable.View
          animation="fadeInUp"
          duration={1000}
          delay={1200}
          style={styles.techStack}>
          <Text style={styles.sectionTitle}>Tech Stack</Text>
          <View style={styles.techGrid}>
            {[
              'React',
              'React Native',
              'TypeScript',
              'Node.js',
              'Express',
              'MongoDB',
              'PostgreSQL',
              'AWS',
              'Docker',
              'Git',
            ].map((tech, index) => (
              <View key={index} style={styles.techItem}>
                <Text style={styles.techText}>{tech}</Text>
              </View>
            ))}
          </View>
        </Animatable.View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  headerGradient: {
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 40,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  headerContent: {
    alignItems: 'center',
  },
  avatarContainer: {
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: '#FFFFFF',
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 20,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 4,
    opacity: 0.9,
  },
  subtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    opacity: 0.8,
  },
  content: {
    padding: 20,
  },
  welcomeSection: {
    marginBottom: 30,
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 15,
    textAlign: 'center',
  },
  welcomeText: {
    fontSize: 16,
    color: '#5A6C7D',
    lineHeight: 24,
    textAlign: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 30,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: '#5A6C7D',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  primaryButton: {
    flex: 1,
    backgroundColor: '#007AFF',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 25,
    marginRight: 10,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: 'transparent',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#007AFF',
    marginLeft: 10,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '600',
  },
  techStack: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 15,
    textAlign: 'center',
  },
  techGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  techItem: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginBottom: 10,
    marginRight: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  techText: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '500',
  },
});

export default HomeScreen;
