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
import {Skill} from '@types/index';

const {width} = Dimensions.get('window');

const SkillsScreen: React.FC = () => {
  const skills: Skill[] = [
    // Frontend
    {name: 'React', level: 5, category: 'frontend'},
    {name: 'React Native', level: 5, category: 'mobile'},
    {name: 'TypeScript', level: 4, category: 'frontend'},
    {name: 'JavaScript', level: 5, category: 'frontend'},
    {name: 'HTML/CSS', level: 5, category: 'frontend'},
    {name: 'Tailwind CSS', level: 4, category: 'frontend'},
    {name: 'Material-UI', level: 4, category: 'frontend'},
    {name: 'Redux', level: 4, category: 'frontend'},

    // Backend
    {name: 'Node.js', level: 4, category: 'backend'},
    {name: 'Express.js', level: 4, category: 'backend'},
    {name: 'Python', level: 3, category: 'backend'},
    {name: 'Django', level: 3, category: 'backend'},
    {name: 'REST APIs', level: 4, category: 'backend'},
    {name: 'GraphQL', level: 3, category: 'backend'},

    // Database
    {name: 'MongoDB', level: 4, category: 'backend'},
    {name: 'PostgreSQL', level: 4, category: 'backend'},
    {name: 'MySQL', level: 3, category: 'backend'},
    {name: 'Firebase', level: 4, category: 'backend'},

    // Tools & Others
    {name: 'Git', level: 4, category: 'tools'},
    {name: 'Docker', level: 3, category: 'tools'},
    {name: 'AWS', level: 3, category: 'tools'},
    {name: 'Figma', level: 3, category: 'tools'},
    {name: 'Jest', level: 3, category: 'tools'},
    {name: 'Webpack', level: 3, category: 'tools'},
  ];

  const getSkillLevelText = (level: number): string => {
    switch (level) {
      case 5:
        return 'Expert';
      case 4:
        return 'Advanced';
      case 3:
        return 'Intermediate';
      case 2:
        return 'Beginner';
      case 1:
        return 'Learning';
      default:
        return 'Beginner';
    }
  };

  const getSkillLevelColor = (level: number): string => {
    switch (level) {
      case 5:
        return '#34C759';
      case 4:
        return '#007AFF';
      case 3:
        return '#FF9500';
      case 2:
        return '#FF3B30';
      case 1:
        return '#8E8E93';
      default:
        return '#8E8E93';
    }
  };

  const getCategoryIcon = (category: string): string => {
    switch (category) {
      case 'frontend':
        return '🎨';
      case 'backend':
        return '⚙️';
      case 'mobile':
        return '📱';
      case 'tools':
        return '🛠️';
      default:
        return '💻';
    }
  };

  const getCategoryColor = (category: string): string => {
    switch (category) {
      case 'frontend':
        return '#007AFF';
      case 'backend':
        return '#34C759';
      case 'mobile':
        return '#5856D6';
      case 'tools':
        return '#FF9500';
      default:
        return '#8E8E93';
    }
  };

  const categories = ['frontend', 'backend', 'mobile', 'tools'];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <LinearGradient
        colors={['#007AFF', '#5856D6']}
        style={styles.headerGradient}>
        <Animatable.View
          animation="fadeInDown"
          duration={1000}
          style={styles.headerContent}>
          <Text style={styles.headerTitle}>Skills & Expertise</Text>
          <Text style={styles.headerSubtitle}>
            Technologies and tools I work with
          </Text>
        </Animatable.View>
      </LinearGradient>

      <View style={styles.content}>
        {categories.map((category, categoryIndex) => {
          const categorySkills = skills.filter(
            skill => skill.category === category,
          );
          const categoryName =
            category.charAt(0).toUpperCase() + category.slice(1);

          return (
            <Animatable.View
              key={category}
              animation="fadeInUp"
              duration={1000}
              delay={300 + categoryIndex * 200}
              style={styles.categorySection}>
              <View style={styles.categoryHeader}>
                <Text style={styles.categoryIcon}>
                  {getCategoryIcon(category)}
                </Text>
                <Text style={styles.categoryTitle}>{categoryName}</Text>
                <View
                  style={[
                    styles.categoryIndicator,
                    {backgroundColor: getCategoryColor(category)},
                  ]}
                />
              </View>

              <View style={styles.skillsGrid}>
                {categorySkills.map((skill, skillIndex) => (
                  <Animatable.View
                    key={skill.name}
                    animation="fadeInUp"
                    duration={800}
                    delay={500 + categoryIndex * 200 + skillIndex * 100}
                    style={styles.skillCard}>
                    <View style={styles.skillHeader}>
                      <Text style={styles.skillName}>{skill.name}</Text>
                      <Text
                        style={[
                          styles.skillLevel,
                          {color: getSkillLevelColor(skill.level)},
                        ]}>
                        {getSkillLevelText(skill.level)}
                      </Text>
                    </View>

                    <View style={styles.progressBarContainer}>
                      <View style={styles.progressBarBackground}>
                        <View
                          style={[
                            styles.progressBarFill,
                            {
                              width: `${(skill.level / 5) * 100}%`,
                              backgroundColor: getSkillLevelColor(skill.level),
                            },
                          ]}
                        />
                      </View>
                      <Text style={styles.progressText}>{skill.level}/5</Text>
                    </View>
                  </Animatable.View>
                ))}
              </View>
            </Animatable.View>
          );
        })}

        <Animatable.View
          animation="fadeInUp"
          duration={1000}
          delay={1200}
          style={styles.summarySection}>
          <Text style={styles.summaryTitle}>Summary</Text>
          <View style={styles.summaryStats}>
            <View style={styles.summaryStat}>
              <Text style={styles.summaryNumber}>{skills.length}</Text>
              <Text style={styles.summaryLabel}>Technologies</Text>
            </View>
            <View style={styles.summaryStat}>
              <Text style={styles.summaryNumber}>
                {Math.round(
                  (skills.reduce((acc, skill) => acc + skill.level, 0) /
                    skills.length) *
                    10,
                ) / 10}
              </Text>
              <Text style={styles.summaryLabel}>Avg Level</Text>
            </View>
            <View style={styles.summaryStat}>
              <Text style={styles.summaryNumber}>
                {skills.filter(skill => skill.level >= 4).length}
              </Text>
              <Text style={styles.summaryLabel}>Expert Level</Text>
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
  categorySection: {
    marginBottom: 30,
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  categoryIcon: {
    fontSize: 24,
    marginRight: 10,
  },
  categoryTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2C3E50',
    flex: 1,
  },
  categoryIndicator: {
    width: 4,
    height: 20,
    borderRadius: 2,
  },
  skillsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  skillCard: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    width: (width - 60) / 2,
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
  skillHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  skillName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2C3E50',
    flex: 1,
  },
  skillLevel: {
    fontSize: 12,
    fontWeight: '600',
  },
  progressBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressBarBackground: {
    flex: 1,
    height: 6,
    backgroundColor: '#E0E0E0',
    borderRadius: 3,
    marginRight: 8,
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 10,
    color: '#5A6C7D',
    fontWeight: '500',
  },
  summarySection: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  summaryTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 15,
    textAlign: 'center',
  },
  summaryStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  summaryStat: {
    alignItems: 'center',
  },
  summaryNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 4,
  },
  summaryLabel: {
    fontSize: 12,
    color: '#5A6C7D',
    textAlign: 'center',
  },
});

export default SkillsScreen;
