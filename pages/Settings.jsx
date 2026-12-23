import React, { useState } from 'react';
import {
  Text,
  View,
  StyleSheet,
  Pressable,
  Switch,
  Image,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Button from '../components/atoms/Button';
import SwitchText from '../components/molecules/SwitchText';
import Title from '../components/atoms/Title';

function Settings() {
  const [explicitContent, setExplicitContent] = useState(false);
  const [showLyrics, setShowLyrics] = useState(false);
  const [annotations, setAnnotations] = useState(true);
  const [autoplay, setAutoplay] = useState(true);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topHeader}>
        <Title style={styles.title} text={"Settings"}/>
      
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.profileSection}>
          <View style={styles.profileInfo}>
            <Text style={styles.phonePrimary}>+xxxxxxxx4536</Text>
          </View>

          <View style={styles.avatarContainer}>
            <Image
              source={{
                uri: 'https://media.istockphoto.com/id/1495088043/vector/user-profile-icon-avatar-or-person-icon-profile-picture-portrait-symbol-default-portrait.jpg?s=612x612&w=0&k=20&c=dhV2p1JwmloBTOaGAtaA3AW1KSnjsdMt7-U_3EZElZ0=',
              }}
              style={styles.avatar}
            />
          </View>
        </View>

        <View style={styles.sectionCard}>

         <Button
          style={styles.rowItem}
          textStyle={styles.rowText}
          text={'Edit Profile'}
          Icon={<Ionicons name="chevron-forward" size={18} color="#9ca3af" />}
          />
          <Button
          style={styles.rowItem}
          textStyle={styles.greenRowText}
          text={'QR Scanner'}
          />
           <Button
          style={styles.rowItem}
          textStyle={styles.greenRowText}
          text={'Try JioSaavn Pro'}
          />

           <Button
          style={styles.rowItem}
          textStyle={styles.greenRowText}
          text={'Active Pro'}
          />

        </View>

        <View style={[styles.sectionCard, styles.togglesCard]}>

          <SwitchText
           onValueChange={setExplicitContent}
           text='Disable Explicit Content'
           value={explicitContent}
          />

          <SwitchText
           onValueChange={setShowLyrics}
           text='Show Lyrics'
           value={showLyrics}
          />

           <SwitchText
           onValueChange={setAnnotations}
           text='Annotations'
           value={annotations}
          />

          <SwitchText
           onValueChange={setAutoplay}
           text='Autoplay'
           value={autoplay}
          />
        </View>

        <Button
         style={styles.logoutContainer}
         textStyle={styles.logoutText}
         text={'Logout'}
         onPress={() => console.log('Logout Pressed')}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#262930',
  },
  topHeader: {
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#ffffff',
  },
  profileSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 24,
  },
  profileInfo: {
    flex: 1,
  },
  phonePrimary: {
    fontSize: 18,
    fontWeight: '600',
    color: '#f3f4f6',
  },
  avatarContainer: {
    alignItems: 'center',
    position: 'relative',
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 2,
    borderColor: '#4b5563',
    backgroundColor: '#374151',
  },
  basicBadge: {
    position: 'absolute',
    bottom: -6,
    backgroundColor: '#262930',
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: 10,
  },
  basicBadgeText: {
    color: '#e5e7eb',
    fontSize: 12,
    fontWeight: '600',
  },
  sectionCard: {
    backgroundColor: '#343842',
    marginBottom: 18,
  },
  togglesCard: {
    marginBottom: 12,
  },
  rowItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#454a56',
  },
  rowText: {
    color: '#f3f4f6',
    fontSize: 16,
    fontWeight: '500',
  },
  greenRowText: {
    color: '#25b58f',
    fontSize: 16,
    fontWeight: '500',
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#454a56',
  },
  switchTitle: {
    color: '#f3f4f6',
    fontSize: 16,
    fontWeight: '600',
  },
  lastRow: {
    borderBottomWidth: 0,
  },
  logoutContainer: {
    backgroundColor: '#343842',
    paddingHorizontal: 18,
    paddingVertical: 16,
    marginBottom: 30,
  },
  logoutText: {
    color: '#25b58f',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default Settings;