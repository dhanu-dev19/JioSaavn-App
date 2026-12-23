import React from 'react'
import { StyleSheet,View,Text,TouchableOpacity } from 'react-native'
import Ionicons from 'react-native-vector-icons/Ionicons'
import Title from '../atoms/Title'
function CardPro({
  badgetext,
  ProIcon,
  Protext,
  titleText,
  price,
  oldPrice,
  discount,
  durationText,
  Benefittext=[],
  planbuttonText,
  footerText
}) {
  return (
     <View style={styles.packCard}>
            <View style={styles.cornerBadge}>
              <Title text={badgetext} style={styles.cornerBadgeText}/>
            </View>

            <View style={styles.packBody}>
              <View style={styles.proTagRow}>
                <Ionicons name="disc-outline" size={16} color="#e5e7eb" />
                <Title text={Protext} style={styles.proTagText}/>
              </View>

              <Title text={titleText} style={styles.planTitle}/>

              <View style={styles.priceRow}>
                <Text style={styles.price}>₹{price}</Text>
                <Text style={styles.oldPrice}>₹{oldPrice}</Text>
                <View style={styles.discountBadge}>
                  <Text style={styles.discountText}>{discount}% off</Text>
                </View>
              </View>
              <Title text={durationText} style={styles.durationText}/>

           {
              Benefittext.map((index,element) => (
              <View style={styles.benefitList} key={index}>
                <View style={styles.benefitRow}>
                  <Ionicons name="checkmark" size={18} color="#d1d5db" />
                  <Text style={styles.benefitText}>{index}</Text>
                </View>
                 </View>
              ))
           }


              <TouchableOpacity
                activeOpacity={0.85}
                style={[styles.planButton, styles.individualButton]}
                onPress={() => console.log('Get Pro Individual')}
              >
                <Text style={styles.planButtonText}>{planbuttonText}</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.packFooter}>
              <Text style={styles.footerText}>{footerText}</Text>
            </View>
      </View>
  )
}


const styles = StyleSheet.create({
  packCard: {
    backgroundColor: '#1f2618',
    borderRadius: 14,
    overflow: 'hidden',
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#323d28',
  },
  cornerBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: '#d9f970',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderBottomLeftRadius: 10,
    zIndex: 2,
  },
  jioTunesBadge: {
    backgroundColor: '#f3f95d',
  },
  cornerBadgeText: {
    color: '#111827',
    fontSize: 11,
    fontWeight: '700',
  },
  packBody: {
    padding: 18,
  },
  proTagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 10,
  },
  proTagText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  planTitle: {
    color: '#d9f970',
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 10,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 6,
  },
  price: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '700',
  },
  oldPrice: {
    color: '#9ca3af',
    fontSize: 16,
    textDecorationLine: 'line-through',
  },
  discountBadge: {
    backgroundColor: '#4b3315',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  discountText: {
    color: '#f5a623',
    fontSize: 12,
    fontWeight: '600',
  },
  durationText: {
    color: '#e5e7eb',
    fontSize: 14,
    marginBottom: 18,
  },
  benefitList: {
    gap: 10,
    marginBottom: 20,
  },
  benefitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  benefitText: {
    color: '#e5e7eb',
    fontSize: 14,
    flexShrink: 1,
  },
  planButton: {
    width: '100%',
    paddingVertical: 13,
    borderRadius: 8,
    alignItems: 'center',
  },
  individualButton: {
    backgroundColor: '#d9f970',
  },
  jioTunesButton: {
    backgroundColor: '#f3f95d',
  },
  planButtonText: {
    color: '#111827',
    fontSize: 15,
    fontWeight: '700',
  },
  packFooter: {
    backgroundColor: '#25272b',
    paddingVertical: 12,
    alignItems: 'center',
  },
  footerText: {
    color: '#cbd5e1',
    fontSize: 12,
  },
})
export default CardPro