import React, { useCallback,useState } from 'react'
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Image, Pressable, Text, View,StyleSheet,ScrollView, FlatList }from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import ButtonCategories from '../components/molecules/ButtonCategories';
import MusicSection from '../components/molecules/MusicSection';
import {musicData, musicData3, moreMusicData} from '../data/musicData';
import { useNavigation } from '@react-navigation/native';
import Settings from './Settings';
import Button from '../components/atoms/Button';
import IconButton from '../components/atoms/IconButton';
import Title from '../components/atoms/Title';


function Home() {

  const navigation = useNavigation();
   const [activeTab, setActiveTab] = useState('Music');

  return (
    <>
    <SafeAreaView style={styles.container}>
     <View>
      <View style={styles.header}>
         <View style={styles.leftHeader}>
            <Image
              source={{
                uri: 'https://play-lh.googleusercontent.com/tJwz_QkxqQN1yFfb8ItXc2hpfzzSfxA-sdqaPGv51ldOFDXCMSmG0coD0uCzKo5y28rJLzyiIY7tmCHiuOOtdKM',
              }}
              style={styles.logo}
              resizeMode="contain"
            />
            <Title style={styles.title} text={"JioSaavn"}/>
          </View>
          <View style={styles.rightIcons}>
            <IconButton
              onPress={() => navigation.navigate('Settings')}
              Icon={<Ionicons name="settings-outline" size={24} color="#e5e7eb" />}
            />
            <IconButton
              style={styles.profileButton}
              onPress={() => console.log('Profile')}
              Icon={<Ionicons name="person-outline" size={18} color="#9ca3af" />}
            />
          </View>
      </View>
     <ButtonCategories/>
     </View>


<ScrollView showsVerticalScrollIndicator={false}>

  <MusicSection
  title={"Fresh Hits"}
  data={musicData}

 />

  <MusicSection
  title={"Hollywood Hits"}
  data={musicData3}
  showViewAll={true}
 />

  <MusicSection
  title={"Duetgalu"}
  data={musicData}
 />

  <MusicSection
   title={"Trending Hits"}
   data={moreMusicData}
   showViewAll={true}
 />


 <MusicSection
 title={"Hollywood Hits"}
 data={musicData3}
 showViewAll={true}

 />


</ScrollView>

   </SafeAreaView>
    </>

  )
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#242427',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  leftHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logo: {
    width: 30,
    height: 30,
    borderRadius: 15,
  },
  title: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '700',
  },
  badge: {
    backgroundColor: '#373a42',
    borderWidth: 1,
    borderColor: '#4a4e57',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 6,
    marginLeft: 2,
  },
  badgeText: {
    color: '#d1d5db',
    fontSize: 12,
    fontWeight: '500',
  },
  rightIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  profileButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#373a42',
    borderWidth: 1,
    borderColor: '#525660',
    justifyContent: 'center',
    alignItems: 'center',
  },
  categories: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    gap: 8,
    marginTop: 6,
  },
  category: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#373a42',
    borderWidth: 1,
    borderColor: '#4a4e57',
  },
  activeCategory: {
    backgroundColor: '#ffffff',
    borderColor: '#ffffff',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#e5e7eb',
  },
  activeText: {
    color: '#1f2937',
    fontWeight: '600',
  },
});
export default Home