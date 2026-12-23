import React from 'react'
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import Title from '../components/atoms/Title'
import Ionicons from 'react-native-vector-icons/Ionicons'
import IconButton from '../components/atoms/IconButton'
import { useNavigation } from '@react-navigation/native'
import LibraryButtons from '../components/molecules/LibraryButtons'
import ButtonUI from '../components/molecules/ButtonUI'

function Library() {
  const navigation = useNavigation();
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.topHeader}>
          <View style={styles.headerRow}>
            <View style={styles.leftHeader}>
              <Title text={"My Library"} style={styles.title} />
            </View>

            <View style={styles.rightIcons}>
              <IconButton
                onPress={() => navigation.navigate('Settings')}
                Icon={<Ionicons name="settings-outline" size={24} color="#e5e7eb" />}
              />
            </View>
          </View>

          <View style={styles.profileRow}>
            <View style={styles.profileLeft}>
              <IconButton
                style={styles.profileButton}
                onPress={() => console.log('Profile')}
                Icon={<Ionicons name="person-outline" size={18} color="#9ca3af" />}
              />
              <Text style={styles.phonePrimary}>+xxxxxxxx4536</Text>
            </View>
            <ButtonUI textStyle={styles.editText} name={"Edit"}/>
          </View>
        </View>
        <View style={styles.listContainer}>
          <LibraryButtons
            name={"Liked Songs"}
            Icon={<Ionicons name="musical-notes-outline" size={22} color="#e5e7eb"/>  }
            Count={45}
          />
          <LibraryButtons
            name={"Albums"}
            Icon={<Ionicons name="disc-outline" size={22} color="#e5e7eb" style={styles.rowIcon} />  }
            Count={2}
          />
           <LibraryButtons
            name={"Artists"}
            Icon={<Ionicons name="mic-outline" size={22} color="#e5e7eb" style={styles.rowIcon} />  }
            Count={15}
          />
          <LibraryButtons
            name={"Shows"}
            Icon={<Ionicons name="radio-outline" size={22} color="#e5e7eb" style={styles.rowIcon} />  }
            Count={2}
          />
          <LibraryButtons
            name={"Downloads"}
            Icon={<Ionicons name="download-outline" size={22} color="#e5e7eb" style={styles.rowIcon} />  }
            button={<ButtonUI name={"Go Pro"} OpacityStyle={styles.smallActionBtn} textStyle={styles.smallActionText}/>}
          />
          <LibraryButtons
            name={"Playlists"}
            Icon={<Ionicons name="list-outline" size={22} color="#e5e7eb" style={styles.rowIcon} />  }
            button={<ButtonUI name={"+ Create New PlayList"}OpacityStyle={styles.smallActionBtn} textStyle={styles.smallActionText}
            Count={1}
            />}
          />
          <LibraryButtons
            name={"Videos"}
            Icon={<Ionicons name="videocam-outline" size={22} color="#e5e7eb" style={styles.rowIcon} />  }
            Count={0}
          />
        </View>

        <View style={styles.shuffleContainer}>
          <ButtonUI
          name={"Shuffle All"}
          icon={ <Ionicons name="shuffle" size={20} color="#0f172a" />}
          OpacityStyle={styles.shuffleButton}
          textStyle={styles.shuffleText}
          />
        </View>

      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#262930',
  },
  scrollContent: {
    paddingBottom: 32,
  },
  topHeader: {
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 20,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 22,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#ffffff',
  },
  leftHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  rightIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  profileRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  profileLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  profileButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: '#5b616e',
    backgroundColor: '#31353e',
    justifyContent: 'center',
    alignItems: 'center',
  },
  phonePrimary: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  tierBadge: {
    backgroundColor: '#434854',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 6,
  },
  tierText: {
    color: '#d1d5db',
    fontSize: 12,
    fontWeight: '500',
  },
  editText: {
    color: '#00b894',
    fontSize: 15,
    fontWeight: '600',
  },
  listContainer: {
    backgroundColor: '#31353e',
  },
  smallActionBtn: {
    backgroundColor: '#00b894',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  smallActionText: {
    color: '#0f172a',
    fontSize: 13,
    fontWeight: '700',
  },
  shuffleContainer: {
    alignItems: 'center',
    marginTop: 28,
  },
  shuffleButton: {
    backgroundColor: '#00b894',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 10,
    minWidth: 185,
  },
  shuffleText: {
    color: '#0f172a',
    fontSize: 16,
    fontWeight: '700',
  },
})

export default Library