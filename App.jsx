import { StyleSheet} from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import {Ionicons } from '@expo/vector-icons';
import Appointments from './screen/appointments';
import Students from './screen/students';
import Teacher from './screen/teachers';
import Home from './screen/Home';


const Tabs = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tabs.Navigator
        screenOptions={({route})=>({
          tabBarIcon:({color , size})=>{
            let nameIcon;
            if(route.name === 'الطلاب'){
              nameIcon="people"
            }else if(route.name === 'المواعيد'){
               nameIcon="calendar"
            }else if(route.name === 'الرئيسية'){
               nameIcon="home"
            }else if(route.name==="المعلمين"){
              nameIcon="school"
            }

            return(
            <Ionicons name={nameIcon} size={size} color={color} />
          )
          },
          tabBarActiveTintColor:"#4b66de",
          tabBarInactiveTintColor:"#6d6d70"

        })}
    
      >
        <Tabs.Screen
          name='الطلاب'
          component={Students}
          
         />
          <Tabs.Screen
          name='المعلمين'
          component={Teacher}
         />
          <Tabs.Screen
          name='المواعيد'
          component={Appointments}
         />
          <Tabs.Screen
          name='الرئيسية'
          component={Home}
         />
      </Tabs.Navigator>
    </NavigationContainer>
   
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
