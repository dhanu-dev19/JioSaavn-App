import React,{useState} from 'react'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { StyleSheet, Text, View,ScrollView,TouchableOpacity,Image } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { FAQS } from '../data/musicData'
import Title from '../components/atoms/Title'
import ButtonUI from '../components/molecules/ButtonUI'
import CardPro from '../components/molecules/CardPro'
import Faq from '../components/molecules/Faq'


function Pro() {


  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        <View style={styles.heroSection}>
          <View style={styles.brandRow}>
            <View style={styles.logoCircle}>
              <Ionicons name="musical-notes" size={18} color="#ffffff" />
            </View>
            <Text style={styles.brandText}>
              JioSaavn <Text style={styles.brandPro}>PRO</Text>
            </Text>
          </View>
          <Title style={styles.heroTitle} text={"Get 2 months of Pro for just ₹5!"}/>
          <View style={styles.specialBadge}>
            <Title text={"SPECIAL OFFER ONLY FOR YOU"} style={styles.specialBadgeText}/>
          </View>

          <Title text={"₹99/month after offer period | Cancel Anytime"} style={styles.subOfferText}/>

          <ButtonUI name={"Activate Now"} textStyle={styles.activateButtonText} activeOpacity={0.85} OpacityStyle={styles.activateButton}/>
          <ButtonUI  name={"View All Packs"} textStyle={styles.viewAllText}/>

          <Title text={"Join millions of Pro listeners enjoying ad-free music"} style={styles.socialProofText}/>
        </View>

        <View style={styles.section}>
          <Title style={styles.sectionTitle} text={"Choose Your Pack"}/>
           <CardPro
              badgetext={"BEST SELLER"}
              Protext={"Pro"}
              titleText={"Individual"}
              price={5}
              oldPrice={198}
              discount={97}
              durationText={"For 2 Months"}
              Benefittext={["All the Pro benefits","1 User"]}
              planbuttonText={"Get Pro Individual"}
              footerText={"Auto-renews at ₹99/month"}
           />

            <CardPro
              badgetext={"₹5 for 1 month"}
              Protext={"Tunes"}
              titleText={"JioTunes+"}
              price={5}
              oldPrice={59}
              discount={91}
              durationText={"For 1 Months"}
              Benefittext={["Unlimited JioTunes from 30 Lakh+ songs"]}
              planbuttonText={"Get JioTunes+"}
              footerText={"Auto-renews at ₹49/month"}
           />
        </View>

        <View style={styles.section}>
          <Title text={"FAQs"} style={styles.sectionTitle}/>
           <Faq/>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f1214',
  },
  scrollContent: {
    paddingBottom: 36,
  },

  heroSection: {
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingTop: 22,
    paddingBottom: 30,
    backgroundColor: '#0c1614',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 10,
  },
  logoCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#00a88f',
    justifyContent: 'center',
    alignItems: 'center',
  },
  brandText: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: '700',
  },
  brandPro: {
    color: '#00c9a7',
  },
  heroTitle: {
    color: '#ffffff',
    fontSize: 26,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 14,
  },
  specialBadge: {
    backgroundColor: '#f5b041',
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 4,
    marginBottom: 22,
  },
  specialBadgeText: {
    color: '#1f2937',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  subOfferText: {
    color: '#9ca3af',
    fontSize: 12,
    marginBottom: 14,
  },
  activateButton: {
    width: '100%',
    backgroundColor: '#00c9a7',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  activateButtonText: {
    color: '#0b1412',
    fontSize: 17,
    fontWeight: '700',
  },
  viewAllText: {
    color: '#00c9a7',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 24,
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  avatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1.5,
    borderColor: '#ffffff',
    marginLeft: -8,
  },
  socialProofText: {
    color: '#cbd5e1',
    fontSize: 12,
  },

  section: {
    paddingHorizontal: 16,
    marginTop: 22,
  },
  sectionTitle: {
    color: '#f9fafb',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 14,
  },


})
export default Pro