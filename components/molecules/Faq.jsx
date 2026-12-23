import React,{useState} from 'react'
import { FAQS } from '../../data/musicData';
import { View,Text,TouchableOpacity, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';


function Faq() {

  const [openFaqId, setOpenFaqId] = useState(null);
  const toggleFaq = (id) =>
  {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };
  return (
    <View style={styles.faqCard}>
            {FAQS.map((item, index) => {
              const isOpen = openFaqId === item.id;
              return (
                <View
                  key={item.id}
                  style={[styles.faqItem]}
                >
                  <TouchableOpacity
                    activeOpacity={0.7}
                    style={styles.faqHeader}
                    onPress={() => toggleFaq(item.id)}
                  >
                    <Text style={styles.faqQuestion}>{item.question}</Text>
                    <Ionicons
                      name={isOpen ? 'remove' : 'add'}
                      size={22}
                      color="#9ca3af"
                    />
                  </TouchableOpacity>
                  {isOpen && <Text style={styles.faqAnswer}>{item.answer}</Text>}
                </View>
              );
            })}
          </View>
  )
}

const styles = StyleSheet.create({
   faqCard: {
    backgroundColor: '#1b1d21',
    borderRadius: 14,
    paddingHorizontal: 16,
  },
  faqItem: {
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#2f333a',
  },
  lastFaqItem: {
    borderBottomWidth: 0,
  },
  faqHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  faqQuestion: {
    color: '#f3f4f6',
    fontSize: 15,
    fontWeight: '500',
    flex: 1,
    paddingRight: 12,
  },
  faqAnswer: {
    color: '#9ca3af',
    fontSize: 13,
    lineHeight: 19,
    marginTop: 10,
  },


})
export default Faq
