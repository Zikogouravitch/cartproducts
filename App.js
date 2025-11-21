import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, Image, Pressable, ScrollView, FlatList} from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={{ fontSize: 22, fontWeight: 'bold', marginTop: 20 ,paddingTop: 25}}>Produits (ScrollView)</Text>
      <ScrollView showsVerticalScrollIndicator={false}>
        
       
        <View style={styles.card}>
          <Image
            source={{ uri: 'https://static.nike.com/a/images/t_web_pdp_936_v2/f_auto/3138c8f0-5929-48d7-8c58-9126f53d8463/NIKE+INTERACT+RUN+EASYON.png' }}
            style={{ width: 200, height: 200 }}
          />

          <View>
            <View style={styles.row}>
              <Text style={styles.title}>Run EasyOn</Text>
              <Text style={styles.price}>89,99£</Text>
            </View>

            <Text style={styles.desc}>Men's Road Running Shoes</Text>

            <Pressable style={styles.button} onPress={() => alert('Added to Cart')}>
              <Text style={styles.btnText}>Acheter maintenant</Text>
            </Pressable>
          </View>
        </View>

        
        <View style={styles.card}>
          <Image
            source={{ uri: 'https://static.nike.com/a/images/t_web_pdp_936_v2/f_auto/a4fd2bf2-9175-4dc6-bdd7-7ef8fc6660e9/NIKE+AIR+MAX+PLUS.png' }}
            style={{ width: 200, height: 200 }}
          />

          <View>
            <View style={styles.row}>
              <Text style={styles.title}>Nike Air Max Plus</Text>
              <Text style={styles.price}>199£</Text>
            </View>

            <Text style={styles.desc}>Men's Road Running Shoes</Text>

            <Pressable style={styles.button} onPress={() => alert('Added to Cart')}>
              <Text style={styles.btnText}>Acheter maintenant</Text>
            </Pressable>
          </View>
        </View>

        
        <View style={styles.card}>
          <Image
            source={{ uri: 'https://static.nike.com/a/images/t_web_pdp_936_v2/f_auto/72fe7a6a-69fe-4db2-88cd-ec7dcabf88b0/ZOOM+FLY+6.png' }}
            style={{ width: 200, height: 200 }}
          />

          <View>
            <View style={styles.row}>
              <Text style={styles.title}>Nike Zoom Fly 6</Text>
              <Text style={styles.price}>299£</Text>
            </View>

            <Text style={styles.desc}>Men's Road Racing Shoes</Text>

            <Pressable style={styles.button} onPress={() => alert('Added to Cart')}>
              <Text style={styles.btnText}>Acheter maintenant</Text>
            </Pressable>
          </View>
        </View>

      </ScrollView>
      <Text style={{ fontSize: 22, fontWeight: 'bold', marginTop: 20 }}>Produits (FlatList)</Text>

<FlatList
  data={[]}
  ListHeaderComponent={
    <>
      <View style={styles.card}>
        <Image
          source={{ uri: "https://static.nike.com/a/images/t_web_pdp_936_v2/f_auto/af53d53d-561f-450a-a483-70a7ceee380f/W+NIKE+DUNK+LOW.png" }}
          style={{ width: 200, height: 200 }}
        />

        <View>
          <View style={styles.row}>
            <Text style={styles.title}>Nike Dunk Low</Text>
            <Text style={styles.price}>119£</Text>
          </View>

          <Text style={styles.desc}>Classic Lifestyle Shoes</Text>

          <Pressable style={styles.button} onPress={() => alert("Added to Cart")}>
            <Text style={styles.btnText}>Acheter maintenant</Text>
          </Pressable>
        </View>
      </View>

     
      <View style={styles.card}>
        <Image
          source={{ uri: "https://www.nike.com.kw/dw/image/v2/BDVB_PRD/on/demandware.static/-/Sites-akeneo-master-catalog/default/dw9e94ede9/nk/f5e/5/5/3/1/c/f5e5531c_4405_4667_8759_9d87ac45f011.png?sw=700&sh=700&sm=fit&q=100&strip=false" }}
          style={{ width: 200, height: 200 }}
        />

        <View>
          <View style={styles.row}>
            <Text style={styles.title}>Nike Invincible 3</Text>
            <Text style={styles.price}>179£</Text>
          </View>

          <Text style={styles.desc}>Men's Road Running Shoes</Text>

          <Pressable style={styles.button} onPress={() => alert("Added to Cart")}>
            <Text style={styles.btnText}>Acheter maintenant</Text>
          </Pressable>
        </View>
      </View>
      <View style={styles.card}>
        <Image
          source={{ uri: "https://media.about.nike.com/img/93f5b9be-eb0c-48e5-998f-5030909d1f70/rg119l-sp24-alphafly3-ta-swanson-proto-profile-3827-1x1.jpg?m=eyJlZGl0cyI6eyJqcGVnIjp7InF1YWxpdHkiOjEwMH0sIndlYnAiOnsicXVhbGl0eSI6MTAwfSwiZXh0cmFjdCI6eyJsZWZ0IjowLCJ0b3AiOjAsIndpZHRoIjozMjAwLCJoZWlnaHQiOjMyMDB9LCJyZXNpemUiOnsid2lkdGgiOjM4NDB9fX0%3D&s=51d86bd8b1e8a941a0c12fe61960be1778aecd693acc756fa2b49735997fed21" }}
          style={{ width: 200, height: 200 }}
        />

        <View>
          <View style={styles.row}>
            <Text style={styles.title}>Nike Alphafly 3</Text>
            <Text style={styles.price}>299£</Text>
          </View>

          <Text style={styles.desc}>Elite Racing Shoes</Text>

          <Pressable style={styles.button} onPress={() => alert("Added to Cart")}>
            <Text style={styles.btnText}>Acheter maintenant</Text>
          </Pressable>
        </View>
      </View>
    </>
  }
/>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#989c9dff',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },

  card: {
    width: 300,
    height: 400,
    borderRadius: 20,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 250,
    marginTop: 10,
    marginBottom: 20,
  },

  title: {
    fontWeight: 'bold',
    fontSize: 18,
    color: 'black',
  },

  price: {
    fontWeight: 'bold',
    fontSize: 18,
    color: 'red'
  },

  desc: {
    fontSize: 16,
    color: 'grey',
    marginBottom: 10
  },

  button: {
    marginTop: 10,
    backgroundColor: 'green',
    borderRadius: 5,
  },

  btnText: {
    color: 'white',
    padding: 10,
    fontSize: 16,
    textAlign: 'center',
  }
});
