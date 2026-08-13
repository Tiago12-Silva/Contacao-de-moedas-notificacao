import { getAuth, initializeAuth, getReactNativePersistence } from "firebase/auth";
import { Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import app from "./firebaseConfig";

let auth;

if (Platform.OS === "web") {
  // 🌐 Web
  auth = getAuth(app);
} else {
  // 📱 Mobile
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage)
  });
}

export default auth;