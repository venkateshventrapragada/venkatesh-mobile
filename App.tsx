import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createStackNavigator} from '@react-navigation/stack';
import {Platform, StatusBar} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

// Import screens
import HomeScreen from '@screens/HomeScreen';
import AboutScreen from '@screens/AboutScreen';
import ProjectsScreen from '@screens/ProjectsScreen';
import SkillsScreen from '@screens/SkillsScreen';
import ContactScreen from '@screens/ContactScreen';

// Import types
import {TabParamList, RootStackParamList} from '@types/index';

// Navigation
const Tab = createBottomTabNavigator<TabParamList>();
const Stack = createStackNavigator<RootStackParamList>();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        tabBarIcon: ({color, size}) => {
          let iconName: string;

          switch (route.name) {
            case 'HomeTab':
              iconName = 'home';
              break;
            case 'AboutTab':
              iconName = 'person';
              break;
            case 'ProjectsTab':
              iconName = 'work';
              break;
            case 'SkillsTab':
              iconName = 'code';
              break;
            case 'ContactTab':
              iconName = 'contact-mail';
              break;
            default:
              iconName = 'home';
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 1,
          borderTopColor: '#E0E0E0',
          paddingBottom: Platform.OS === 'ios' ? 20 : 5,
          paddingTop: 5,
          height: Platform.OS === 'ios' ? 85 : 60,
        },
        headerStyle: {
          backgroundColor: '#007AFF',
        },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      })}>
      <Tab.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{title: 'Home'}}
      />
      <Tab.Screen
        name="AboutTab"
        component={AboutScreen}
        options={{title: 'About'}}
      />
      <Tab.Screen
        name="ProjectsTab"
        component={ProjectsScreen}
        options={{title: 'Projects'}}
      />
      <Tab.Screen
        name="SkillsTab"
        component={SkillsScreen}
        options={{title: 'Skills'}}
      />
      <Tab.Screen
        name="ContactTab"
        component={ContactScreen}
        options={{title: 'Contact'}}
      />
    </Tab.Navigator>
  );
};

const App = () => {
  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#007AFF" />
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
          }}>
          <Stack.Screen name="Home" component={TabNavigator} />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
};

export default App;
