// import React, { useState } from 'react';
// import { View, StyleSheet, Platform, Alert } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import * as AppleAuthentication from 'expo-apple-authentication';
// import { GoogleSignin, GoogleSigninButton } from '@react-native-google-signin/google-signin';
// import { useAuthStore } from '../stores/auth';
// import apiClient from '../lib/api-client';

import { Text } from "./ui/Text";

// const GOOGLE_WEB_CLIENT_ID = process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID;
// const GOOGLE_IOS_CLIENT_ID = process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID;
// const isGoogleSignInEnabled = Boolean(GOOGLE_WEB_CLIENT_ID && GOOGLE_IOS_CLIENT_ID);

// // Configure Google Sign-In (only when credentials are available)
// if (isGoogleSignInEnabled) {
//     GoogleSignin.configure({
//         webClientId: GOOGLE_WEB_CLIENT_ID,
//         iosClientId: GOOGLE_IOS_CLIENT_ID,
//         offlineAccess: false, // disabled until server client ID is set up
//     });
// }

// export default function SocialAuthButtons() {
//     const [loading, setLoading] = useState(false);
//     const setUser = useAuthStore((state) => state.setUser);

//     const handleAppleSignIn = async () => {
//         try {
//             setLoading(true);
//             const credential = await AppleAuthentication.signInAsync({
//                 requestedScopes: [
//                     AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
//                     AppleAuthentication.AppleAuthenticationScope.EMAIL,
//                 ],
//             });

//             // Send to backend
//             const response = await apiClient.post('/auth/social', {
//                 provider: 'apple',
//                 token: credential.identityToken,
//                 email: credential.email,
//             });

//             const { access_token, user } = response.data;

//             // Store token and user
//             await AsyncStorage.setItem('auth_token', access_token);
//             await AsyncStorage.setItem('user', JSON.stringify(user));
//             setUser(user);

//         } catch (error: any) {
//             if (error.code === 'ERR_REQUEST_CANCELED') {
//                 // User canceled
//                 return;
//             }
//             console.error('Apple Sign-In Error:', error);
//             Alert.alert('Sign In Failed', 'Could not sign in with Apple. Please try again.');
//         } finally {
//             setLoading(false);
//         }
//     };

//     const handleGoogleSignIn = async () => {
//         try {
//             setLoading(true);
//             await GoogleSignin.hasPlayServices();
//             const userInfo = await GoogleSignin.signIn();

//             // Get ID token
//             // In v16+, signIn returns the user info directly or in data property
//             const googleUser = (userInfo as any).data?.user || (userInfo as any).user;
//             const idToken = (userInfo as any).data?.idToken || (userInfo as any).idToken;

//             if (!idToken) {
//                 throw new Error('No ID token found');
//             }

//             // Send to backend
//             const response = await apiClient.post('/auth/social', {
//                 provider: 'google',
//                 token: idToken,
//                 email: googleUser.email,
//                 name: googleUser.name,
//             });

//             const { access_token, user } = response.data;

//             // Store token and user
//             await AsyncStorage.setItem('auth_token', access_token);
//             await AsyncStorage.setItem('user', JSON.stringify(user));
//             setUser(user);

//         } catch (error: any) {
//             console.error('Google Sign-In Error:', error);
//             Alert.alert('Sign In Failed', 'Could not sign in with Google. Please try again.');
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <View style={styles.container}>
//             {/* Apple Sign-In (iOS only) */}
//             {Platform.OS === 'ios' && (
//                 <AppleAuthentication.AppleAuthenticationButton
//                     buttonType={AppleAuthentication.AppleAuthenticationButtonType.SIGN_IN}
//                     buttonStyle={AppleAuthentication.AppleAuthenticationButtonStyle.BLACK}
//                     cornerRadius={8}
//                     style={styles.appleButton}
//                     onPress={handleAppleSignIn}
//                 />
//             )}

//             {/* Google Sign-In */}
//             {isGoogleSignInEnabled && (
//                 <GoogleSigninButton
//                     size={GoogleSigninButton.Size.Wide}
//                     color={GoogleSigninButton.Color.Dark}
//                     onPress={handleGoogleSignIn}
//                     disabled={loading}
//                     style={styles.googleButton}
//                 />
//             )}
//         </View>
//     );
// }

// const styles = StyleSheet.create({
//     container: {
//         width: '100%',
//         gap: 12,
//     },
//     appleButton: {
//         width: '100%',
//         height: 50,
//     },
//     googleButton: {
//         width: '100%',
//         height: 50,
//     },
// });


export default function SocialAuthButtons(){
    <Text>Hi</Text>
}