import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Linking,
  Dimensions,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import * as Animatable from 'react-native-animatable';
import Icon from 'react-native-vector-icons/MaterialIcons';

const {width} = Dimensions.get('window');

const ContactScreen: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const contactMethods = [
    {
      title: 'Email',
      value: 'venkatesh@example.com',
      icon: 'email',
      action: () => Linking.openURL('mailto:venkatesh@example.com'),
    },
    {
      title: 'Phone',
      value: '+1 (555) 123-4567',
      icon: 'phone',
      action: () => Linking.openURL('tel:+15551234567'),
    },
    {
      title: 'LinkedIn',
      value: 'linkedin.com/in/venkatesh',
      icon: 'linkedin',
      action: () => Linking.openURL('https://linkedin.com/in/venkatesh'),
    },
    {
      title: 'GitHub',
      value: 'github.com/venkatesh',
      icon: 'github',
      action: () => Linking.openURL('https://github.com/venkatesh'),
    },
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.email || !formData.message) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    // Here you would typically send the form data to your backend
    Alert.alert(
      'Message Sent!',
      "Thank you for your message. I'll get back to you soon!",
      [
        {
          text: 'OK',
          onPress: () => {
            setFormData({
              name: '',
              email: '',
              subject: '',
              message: '',
            });
          },
        },
      ],
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <LinearGradient
          colors={['#007AFF', '#5856D6']}
          style={styles.headerGradient}>
          <Animatable.View
            animation="fadeInDown"
            duration={1000}
            style={styles.headerContent}>
            <Text style={styles.headerTitle}>Get In Touch</Text>
            <Text style={styles.headerSubtitle}>
              Let's discuss your next project
            </Text>
          </Animatable.View>
        </LinearGradient>

        <View style={styles.content}>
          <Animatable.View
            animation="fadeInUp"
            duration={1000}
            delay={300}
            style={styles.contactMethods}>
            <Text style={styles.sectionTitle}>Contact Information</Text>
            <View style={styles.methodsGrid}>
              {contactMethods.map((method, index) => (
                <Animatable.View
                  key={index}
                  animation="fadeInUp"
                  duration={800}
                  delay={500 + index * 100}
                  style={styles.methodCard}>
                  <TouchableOpacity
                    style={styles.methodButton}
                    onPress={method.action}>
                    <Icon name={method.icon} size={24} color="#007AFF" />
                    <Text style={styles.methodTitle}>{method.title}</Text>
                    <Text style={styles.methodValue}>{method.value}</Text>
                  </TouchableOpacity>
                </Animatable.View>
              ))}
            </View>
          </Animatable.View>

          <Animatable.View
            animation="fadeInUp"
            duration={1000}
            delay={900}
            style={styles.contactForm}>
            <Text style={styles.sectionTitle}>Send Message</Text>

            <View style={styles.formRow}>
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Name *</Text>
                <TextInput
                  style={styles.textInput}
                  value={formData.name}
                  onChangeText={value => handleInputChange('name', value)}
                  placeholder="Your name"
                  placeholderTextColor="#8E8E93"
                />
              </View>
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Email *</Text>
                <TextInput
                  style={styles.textInput}
                  value={formData.email}
                  onChangeText={value => handleInputChange('email', value)}
                  placeholder="your@email.com"
                  placeholderTextColor="#8E8E93"
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Subject</Text>
              <TextInput
                style={styles.textInput}
                value={formData.subject}
                onChangeText={value => handleInputChange('subject', value)}
                placeholder="Project inquiry"
                placeholderTextColor="#8E8E93"
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Message *</Text>
              <TextInput
                style={[styles.textInput, styles.messageInput]}
                value={formData.message}
                onChangeText={value => handleInputChange('message', value)}
                placeholder="Tell me about your project..."
                placeholderTextColor="#8E8E93"
                multiline
                numberOfLines={4}
                textAlignVertical="top"
              />
            </View>

            <TouchableOpacity
              style={styles.submitButton}
              onPress={handleSubmit}>
              <Text style={styles.submitButtonText}>Send Message</Text>
            </TouchableOpacity>
          </Animatable.View>

          <Animatable.View
            animation="fadeInUp"
            duration={1000}
            delay={1200}
            style={styles.footer}>
            <Text style={styles.footerText}>
              I'm always interested in new opportunities and exciting projects.
              Whether you have a question or just want to say hi, I'll try my
              best to get back to you!
            </Text>
            <Text style={styles.footerSignature}>- Venkatesh</Text>
          </Animatable.View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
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
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 15,
  },
  contactMethods: {
    marginBottom: 30,
  },
  methodsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  methodCard: {
    width: (width - 60) / 2,
    marginBottom: 15,
  },
  methodButton: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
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
  methodTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginTop: 10,
    marginBottom: 5,
  },
  methodValue: {
    fontSize: 12,
    color: '#5A6C7D',
    textAlign: 'center',
  },
  contactForm: {
    marginBottom: 30,
  },
  formRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  inputContainer: {
    marginBottom: 20,
    flex: 1,
    marginHorizontal: 5,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 8,
  },
  textInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    color: '#2C3E50',
  },
  messageInput: {
    height: 100,
  },
  submitButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 10,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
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
  footerText: {
    fontSize: 14,
    color: '#5A6C7D',
    lineHeight: 20,
    textAlign: 'center',
    marginBottom: 15,
  },
  footerSignature: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007AFF',
    fontStyle: 'italic',
  },
});

export default ContactScreen;
