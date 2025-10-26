import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
  Platform,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import * as Animatable from 'react-native-animatable';

const {width} = Dimensions.get('window');

const AboutScreen: React.FC = () => {
  const experiences = [
    {
      title: 'Full-Stack Developer',
      company: 'Tech Company',
      period: '2022 - Present',
      description:
        'Developing web and mobile applications using React, React Native, and Node.js.',
    },
    {
      title: 'Frontend Developer',
      company: 'Startup Inc',
      period: '2021 - 2022',
      description:
        'Built responsive web applications and collaborated with design teams.',
    },
    {
      title: 'Junior Developer',
      company: 'Digital Agency',
      period: '2020 - 2021',
      description:
        'Learned modern web technologies and contributed to various client projects.',
    },
  ];

  const education = [
    {
      degree: 'Bachelor of Technology',
      field: 'Computer Science',
      institution: 'University Name',
      year: '2016 - 2020',
    },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <LinearGradient
        colors={['#007AFF', '#5856D6']}
        style={styles.headerGradient}>
        <Animatable.View
          animation="fadeInDown"
          duration={1000}
          style={styles.headerContent}>
          <Text style={styles.headerTitle}>About Me</Text>
          <Text style={styles.headerSubtitle}>
            Passionate developer with a love for creating amazing experiences
          </Text>
        </Animatable.View>
      </LinearGradient>

      <View style={styles.content}>
        <Animatable.View
          animation="fadeInUp"
          duration={1000}
          delay={300}
          style={styles.section}>
          <Text style={styles.sectionTitle}>My Story</Text>
          <Text style={styles.storyText}>
            I'm a passionate full-stack developer with over 3 years of
            experience in creating web and mobile applications. My journey began
            with a curiosity about how websites work, and it has evolved into a
            career where I get to build amazing digital experiences every day.
          </Text>
          <Text style={styles.storyText}>
            I specialize in modern JavaScript frameworks like React and React
            Native, and I'm always eager to learn new technologies. When I'm not
            coding, you can find me exploring new design patterns, contributing
            to open-source projects, or sharing knowledge with the developer
            community.
          </Text>
        </Animatable.View>

        <Animatable.View
          animation="fadeInUp"
          duration={1000}
          delay={600}
          style={styles.section}>
          <Text style={styles.sectionTitle}>Experience</Text>
          {experiences.map((exp, index) => (
            <View key={index} style={styles.experienceItem}>
              <View style={styles.experienceHeader}>
                <Text style={styles.experienceTitle}>{exp.title}</Text>
                <Text style={styles.experiencePeriod}>{exp.period}</Text>
              </View>
              <Text style={styles.experienceCompany}>{exp.company}</Text>
              <Text style={styles.experienceDescription}>
                {exp.description}
              </Text>
            </View>
          ))}
        </Animatable.View>

        <Animatable.View
          animation="fadeInUp"
          duration={1000}
          delay={900}
          style={styles.section}>
          <Text style={styles.sectionTitle}>Education</Text>
          {education.map((edu, index) => (
            <View key={index} style={styles.educationItem}>
              <Text style={styles.educationDegree}>{edu.degree}</Text>
              <Text style={styles.educationField}>{edu.field}</Text>
              <Text style={styles.educationInstitution}>{edu.institution}</Text>
              <Text style={styles.educationYear}>{edu.year}</Text>
            </View>
          ))}
        </Animatable.View>

        <Animatable.View
          animation="fadeInUp"
          duration={1000}
          delay={1200}
          style={styles.section}>
          <Text style={styles.sectionTitle}>What I Do</Text>
          <View style={styles.servicesGrid}>
            <View style={styles.serviceItem}>
              <Text style={styles.serviceIcon}>🌐</Text>
              <Text style={styles.serviceTitle}>Web Development</Text>
              <Text style={styles.serviceDescription}>
                Building responsive and interactive web applications
              </Text>
            </View>
            <View style={styles.serviceItem}>
              <Text style={styles.serviceIcon}>📱</Text>
              <Text style={styles.serviceTitle}>Mobile Development</Text>
              <Text style={styles.serviceDescription}>
                Creating cross-platform mobile apps with React Native
              </Text>
            </View>
            <View style={styles.serviceItem}>
              <Text style={styles.serviceIcon}>⚡</Text>
              <Text style={styles.serviceTitle}>Performance</Text>
              <Text style={styles.serviceDescription}>
                Optimizing applications for speed and efficiency
              </Text>
            </View>
            <View style={styles.serviceItem}>
              <Text style={styles.serviceIcon}>🎨</Text>
              <Text style={styles.serviceTitle}>UI/UX Design</Text>
              <Text style={styles.serviceDescription}>
                Creating beautiful and intuitive user interfaces
              </Text>
            </View>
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
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 15,
  },
  storyText: {
    fontSize: 16,
    color: '#5A6C7D',
    lineHeight: 24,
    marginBottom: 15,
  },
  experienceItem: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  experienceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 5,
  },
  experienceTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
    flex: 1,
  },
  experiencePeriod: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '500',
  },
  experienceCompany: {
    fontSize: 16,
    color: '#007AFF',
    marginBottom: 10,
  },
  experienceDescription: {
    fontSize: 14,
    color: '#5A6C7D',
    lineHeight: 20,
  },
  educationItem: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  educationDegree: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 5,
  },
  educationField: {
    fontSize: 16,
    color: '#007AFF',
    marginBottom: 5,
  },
  educationInstitution: {
    fontSize: 14,
    color: '#5A6C7D',
    marginBottom: 5,
  },
  educationYear: {
    fontSize: 14,
    color: '#5A6C7D',
  },
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  serviceItem: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    width: (width - 60) / 2,
    marginBottom: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  serviceIcon: {
    fontSize: 32,
    marginBottom: 10,
  },
  serviceTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 8,
    textAlign: 'center',
  },
  serviceDescription: {
    fontSize: 12,
    color: '#5A6C7D',
    textAlign: 'center',
    lineHeight: 16,
  },
});

export default AboutScreen;
