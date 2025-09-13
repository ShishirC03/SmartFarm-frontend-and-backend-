export type AuthStackParamList = {
  welcomeScreen: undefined;
  SignUpScreen: undefined;
  LoginScreen: undefined;
    OtpVerificationScreen: { 
    email: string; 
    type: "signup" | "signin"; 
  };
};

export type MainStackParamList = {
  DashboardScreen: undefined;
  LiveFeedScreen: undefined;
  AnalyticsScreen: undefined;
  ProfileScreen: undefined;
  SettingsScreen: undefined;
  ReconnectDeviceScreen: undefined;
};

export type BottomTabParamList = {
  Home: undefined;
  DetectionHistory: undefined;
  Profile: undefined;
};
