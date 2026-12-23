import React,{useState} from 'react'
import { Pressable, View, StyleSheet,Text, Button } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import HeaderButton from '../atoms/HeaderButton';



function ButtonCategories() {

  const [activeTab, setActiveTab] = useState('Music');
  return (

      <View style={styles.categories}>
        <HeaderButton
         text="Music"
         isActive= {activeTab==="Music"}
         onPress={() =>setActiveTab("Music")}
        />

         <HeaderButton
         text="Podcasts"
         isActive= {activeTab==="Podcasts"}
         onPress={() =>setActiveTab("Podcasts")}
        />

         <HeaderButton
         text="JioTunes"
         isActive= {activeTab==="JioTunes"}
         onPress={() =>setActiveTab("JioTunes")}
        />
      </View>
  )
}


const styles = StyleSheet.create({

  categories: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    gap: 8,
    marginTop: 6,
    marginBottom:8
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

export default ButtonCategories
