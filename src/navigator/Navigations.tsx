// import * as React from "react";
// import { NavigationContainer } from "@react-navigation/native";
// import { createNativeStackNavigator } from "@react-navigation/native-stack";

// import { navigationRef } from "./NavigationService";
// import SigninScreen from "../screens/SignInScreen";
// import SignupScreen from "../screens/SignUpScreen";
// import ReelsScreen from "../screens/Reels";
// // import ReelsScreen from "../screens/ReelsScreen"; // 👈 make sure this exists

// const Stack = createNativeStackNavigator();

// const Navigation: React.FC<any> = ({ isLoggedIn, checkIfLogin, user }) => {
//   return (
//     <NavigationContainer ref={navigationRef}>
//       <Stack.Navigator screenOptions={{ headerShown: false }}>
//         {isLoggedIn ? (
//           // 🔐 If user is logged in
//           <Stack.Screen name="Reels" component={ReelsScreen} />
//           // <Stack.Screen name="Signin" component={SigninScreen} />
//         ) : (
//           // 🚪 If user is NOT logged in
//           <>
//             <Stack.Screen name="Signin" component={SigninScreen} />
//             <Stack.Screen name="Signup" component={SignupScreen} />
//           </>
//         )}
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// };

// export default Navigation;


import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { navigationRef } from "./NavigationService";
import SigninScreen from "../screens/SignInScreen";
import SignupScreen from "../screens/SignUpScreen";


import AdminHome from "../screens/admin/AdminHome";
import AddSubject from "../screens/admin/AddSubject";
import SubjectDetails from "../screens/admin/SubjectDetails";
import AddTopic from "../screens/admin/AddTopic";
import AddCrashCourse from "../screens/admin/AddCrashCourse";
import StudentHome from "../screens/student/StudentHome";
import CrashCourseVideoScreen from "../screens/student/CrashCourseVideoScreen";
import SubjectDetailsStudent from "../screens/student/SubjectDetails";
import auth from "@react-native-firebase/auth";
import { Image, TouchableOpacity } from "react-native";
import AdminChat from "../screens/admin/AdminChat";
import StudentChat from "../screens/student/StudentChat";
import ChatScreen from "../screens/admin/ChatScreen";



const Stack = createNativeStackNavigator();

const Navigation: React.FC<any> = ({ isLoggedIn, userRole }) => {

  const CustomHeader = ({ navigation, onLogout,goToChat }: any) => {
  return {
    headerTitle: "Dashboard",
    headerTitleAlign: "center",
    headerStyle: {
      backgroundColor: "#FFF",
      shadowColor: "#000",
      shadowOpacity: 0.2,
      shadowOffset: { width: 0, height: 2 },
      shadowRadius: 4,
      elevation: 5,
    },
    headerTitleStyle: {
      color: "#000",
      fontSize: 20,
      fontWeight: "bold",
      letterSpacing: 1,
    },
    headerRight: () => (
      <TouchableOpacity
        onPress={onLogout}
        style={{ marginRight: 15 }}
      >
        <Image
          source={require("../images/shutdown.png")} 
          style={{ width: 24, height: 24 }}
        />
      </TouchableOpacity>
    ),
     headerLeft: () => (
      <TouchableOpacity onPress={goToChat}>

      <Image 
        source={require("../images/chat.png")} 
        style={{ width: 28, height: 28, marginLeft: 15, }} 
        />
        </TouchableOpacity>
    )
  };

};

const handleLogout = async (navigation: any) => {
  try {
    await auth().signOut();
    navigation.replace("Signin"); 
  } catch (error) {
    console.error("Logout error: ", error);
  }
};
const handleAdminChat = async (navigation: any) => {
  try {
    
    navigation.navigate("AdminChat"); 
  } catch (error) {
    console.error("Logout error: ", error);
  }
};
const handleStudentChat = async (navigation: any) => {
  try {
    
    navigation.navigate("StudentChat"); 
  } catch (error) {
    console.error("Logout error: ", error);
  }
};
  return (
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator screenOptions={{ headerShown: true }}>
       
            <Stack.Screen name="Signin" component={SigninScreen} options={{headerShown:false}} />
            <Stack.Screen name="Signup" component={SignupScreen} options={{headerShown:false}} />
         <Stack.Screen name="AdminChat" component={AdminChat} />
<Stack.Screen name="StudentChat" component={StudentChat} />
<Stack.Screen name="ChatScreen" component={ChatScreen} />
      
            <Stack.Screen name="AdminHome" component={AdminHome}  options={({ navigation }) =>
    CustomHeader({
      navigation,
     onLogout: () => handleLogout(navigation),
     goToChat:()=>handleAdminChat(navigation)

    })} />
            <Stack.Screen name="AddSubject" component={AddSubject}  options={{headerShown:true,headerTitle:"Add Subject",headerTitleAlign:"center" }} />
            <Stack.Screen name="SubjectDetails" component={SubjectDetails}  options={{headerShown:true,headerTitle:"Subject Details",headerTitleAlign:"center"}} />
            <Stack.Screen name="AddTopic" component={AddTopic}  options={{headerShown:true ,headerTitle:"Add Topic",headerTitleAlign:"center"}}  />
            <Stack.Screen name="AddCrashCourse" component={AddCrashCourse}  options={{headerShown:true ,headerTitle:"Add Crash Course",headerTitleAlign:"center"}}  />
        {/* student screens */}
            <Stack.Screen name="StudentHome" component={StudentHome}  options={({ navigation }) =>
    CustomHeader({
      navigation,
     onLogout: () => handleLogout(navigation),
       goToChat:()=>handleStudentChat(navigation)
    })} />
            <Stack.Screen name="CrashCourseVideo" component={CrashCourseVideoScreen}  options={{headerShown:true,headerTitle:"Video",headerTitleAlign:"center" }} />
            <Stack.Screen name="SubjectDetailsStudent" component={SubjectDetailsStudent}  options={{headerShown:true,headerTitle:"Subject Details",headerTitleAlign:"center" }} />
           
       
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Navigation;
