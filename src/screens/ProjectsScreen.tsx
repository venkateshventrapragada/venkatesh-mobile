import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  Platform,
  Linking,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import * as Animatable from 'react-native-animatable';
import {Project} from '@types/index';

const {width} = Dimensions.get('window');

const ProjectsScreen: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<
    'all' | 'web' | 'mobile' | 'fullstack'
  >('all');

  const projects: Project[] = [
    {
      id: '1',
      title: 'E-Commerce Platform',
      description:
        'A full-stack e-commerce solution with React frontend, Node.js backend, and MongoDB database.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Stripe'],
      category: 'fullstack',
      imageUrl:
        'https://via.placeholder.com/300x200/007AFF/FFFFFF?text=E-Commerce',
      githubUrl: 'https://github.com/venkatesh/ecommerce',
      liveUrl: 'https://ecommerce-demo.com',
    },
    {
      id: '2',
      title: 'Task Management App',
      description:
        'A cross-platform mobile app for task management with real-time synchronization.',
      technologies: ['React Native', 'Firebase', 'Redux', 'TypeScript'],
      category: 'mobile',
      imageUrl:
        'https://via.placeholder.com/300x200/5856D6/FFFFFF?text=Task+App',
      githubUrl: 'https://github.com/venkatesh/taskapp',
    },
    {
      id: '3',
      title: 'Portfolio Website',
      description:
        'A responsive portfolio website built with modern web technologies.',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
      category: 'web',
      imageUrl:
        'https://via.placeholder.com/300x200/34C759/FFFFFF?text=Portfolio',
      githubUrl: 'https://github.com/venkatesh/portfolio',
      liveUrl: 'https://venkatesh.dev',
    },
    {
      id: '4',
      title: 'Weather Dashboard',
      description:
        'Real-time weather dashboard with interactive charts and location-based data.',
      technologies: ['React', 'Chart.js', 'OpenWeather API', 'Material-UI'],
      category: 'web',
      imageUrl:
        'https://via.placeholder.com/300x200/FF9500/FFFFFF?text=Weather',
      githubUrl: 'https://github.com/venkatesh/weather-dashboard',
      liveUrl: 'https://weather-demo.com',
    },
    {
      id: '5',
      title: 'Social Media App',
      description:
        'A social media application with real-time messaging and media sharing.',
      technologies: ['React Native', 'Socket.io', 'AWS S3', 'PostgreSQL'],
      category: 'mobile',
      imageUrl:
        'https://via.placeholder.com/300x200/FF3B30/FFFFFF?text=Social+App',
      githubUrl: 'https://github.com/venkatesh/socialapp',
    },
    {
      id: '6',
      title: 'Learning Management System',
      description:
        'A comprehensive LMS with course management, video streaming, and progress tracking.',
      technologies: ['React', 'Node.js', 'PostgreSQL', 'AWS', 'Docker'],
      category: 'fullstack',
      imageUrl: 'https://via.placeholder.com/300x200/5856D6/FFFFFF?text=LMS',
      githubUrl: 'https://github.com/venkatesh/lms',
      liveUrl: 'https://lms-demo.com',
    },
  ];

  const filteredProjects = projects.filter(
    project =>
      selectedCategory === 'all' || project.category === selectedCategory,
  );

  const categories = [
    {key: 'all', label: 'All', count: projects.length},
    {
      key: 'web',
      label: 'Web',
      count: projects.filter(p => p.category === 'web').length,
    },
    {
      key: 'mobile',
      label: 'Mobile',
      count: projects.filter(p => p.category === 'mobile').length,
    },
    {
      key: 'fullstack',
      label: 'Full-Stack',
      count: projects.filter(p => p.category === 'fullstack').length,
    },
  ];

  const handleProjectPress = (project: Project) => {
    if (project.liveUrl) {
      Linking.openURL(project.liveUrl);
    }
  };

  const handleGithubPress = (url: string) => {
    Linking.openURL(url);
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
          <Text style={styles.headerTitle}>My Projects</Text>
          <Text style={styles.headerSubtitle}>
            A showcase of my recent work and side projects
          </Text>
        </Animatable.View>
      </LinearGradient>

      <View style={styles.content}>
        <Animatable.View
          animation="fadeInUp"
          duration={1000}
          delay={300}
          style={styles.filterContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {categories.map(category => (
              <TouchableOpacity
                key={category.key}
                style={[
                  styles.filterButton,
                  selectedCategory === category.key &&
                    styles.filterButtonActive,
                ]}
                onPress={() => setSelectedCategory(category.key as any)}>
                <Text
                  style={[
                    styles.filterButtonText,
                    selectedCategory === category.key &&
                      styles.filterButtonTextActive,
                  ]}>
                  {category.label} ({category.count})
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </Animatable.View>

        <View style={styles.projectsGrid}>
          {filteredProjects.map((project, index) => (
            <Animatable.View
              key={project.id}
              animation="fadeInUp"
              duration={1000}
              delay={300 + index * 200}
              style={styles.projectCard}>
              <TouchableOpacity
                style={styles.projectImageContainer}
                onPress={() => handleProjectPress(project)}>
                <Image
                  source={{uri: project.imageUrl}}
                  style={styles.projectImage}
                />
                <View style={styles.projectOverlay}>
                  <Text style={styles.projectOverlayText}>
                    {project.liveUrl ? 'View Live' : 'View Details'}
                  </Text>
                </View>
              </TouchableOpacity>

              <View style={styles.projectContent}>
                <Text style={styles.projectTitle}>{project.title}</Text>
                <Text style={styles.projectDescription}>
                  {project.description}
                </Text>

                <View style={styles.technologiesContainer}>
                  {project.technologies.map((tech, techIndex) => (
                    <View key={techIndex} style={styles.technologyTag}>
                      <Text style={styles.technologyText}>{tech}</Text>
                    </View>
                  ))}
                </View>

                <View style={styles.projectActions}>
                  {project.githubUrl && (
                    <TouchableOpacity
                      style={styles.actionButton}
                      onPress={() => handleGithubPress(project.githubUrl!)}>
                      <Text style={styles.actionButtonText}>GitHub</Text>
                    </TouchableOpacity>
                  )}
                  {project.liveUrl && (
                    <TouchableOpacity
                      style={[styles.actionButton, styles.primaryActionButton]}
                      onPress={() => handleProjectPress(project)}>
                      <Text style={styles.primaryActionButtonText}>
                        Live Demo
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            </Animatable.View>
          ))}
        </View>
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
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 10,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    opacity: 0.9,
  },
  content: {
    padding: 20,
  },
  filterContainer: {
    marginBottom: 20,
  },
  filterButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
    backgroundColor: '#FFFFFF',
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  filterButtonActive: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  filterButtonText: {
    fontSize: 14,
    color: '#5A6C7D',
    fontWeight: '500',
  },
  filterButtonTextActive: {
    color: '#FFFFFF',
  },
  projectsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  projectCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    marginBottom: 20,
    width: (width - 60) / 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    overflow: 'hidden',
  },
  projectImageContainer: {
    position: 'relative',
    height: 120,
  },
  projectImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  projectOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 122, 255, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 0,
  },
  projectOverlayText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  projectContent: {
    padding: 15,
  },
  projectTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 8,
  },
  projectDescription: {
    fontSize: 12,
    color: '#5A6C7D',
    lineHeight: 16,
    marginBottom: 12,
  },
  technologiesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 15,
  },
  technologyTag: {
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 6,
    marginBottom: 6,
  },
  technologyText: {
    fontSize: 10,
    color: '#007AFF',
    fontWeight: '500',
  },
  projectActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: '#F0F0F0',
    alignItems: 'center',
    marginHorizontal: 2,
  },
  primaryActionButton: {
    backgroundColor: '#007AFF',
  },
  actionButtonText: {
    fontSize: 12,
    color: '#5A6C7D',
    fontWeight: '500',
  },
  primaryActionButtonText: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: '500',
  },
});

export default ProjectsScreen;
