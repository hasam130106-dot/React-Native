
import React, { useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, ScrollView, Modal
} from 'react-native';
import { Provider, useSelector, useDispatch } from 'react-redux';
import store from './redux/store';
import ProductCard from './components/ProductCard';
import ProductDetail from './components/ProductDetail';
import CartItem from './components/CartItem';
import CartBadge from './components/CartBadge';
import {
  addToCart, increaseQuantity, decreaseQuantity,
  removeFromCart, clearCart
} from './redux/cartSlice';

const products = [
  {id:'1',name:'Dây chuyền vàng nam',price:12500000,description:'Sang trọng, lịch lãm.',image:'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600'},
  {id:'2',name:'Nhẫn vàng nam',price:8500000,description:'Thiết kế hiện đại.',image:'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600'},
  {id:'3',name:'Lắc tay vàng',price:10500000,description:'Kiểu dáng tinh tế.',image:'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600'},
  {id:'4',name:'Đồng hồ vàng',price:18500000,description:'Phong cách sang trọng.',image:'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600'},
  {id:'5',name:'Bông tai vàng',price:3200000,description:'Thiết kế hiện đại.',image:'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600'},
  {id:'6',name:'Mặt dây chuyền vàng',price:6800000,description:'Kiểu dáng độc đáo.',image:'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600'},
  {id:'7',name:'Nhẫn vàng trơn',price:7500000,description:'Thanh lịch, tinh tế.',image:'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=600'},
  {id:'8',name:'Vòng tay vàng nam',price:11500000,description:'Cao cấp, sang trọng.',image:'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600'},
];

function MainApp() {
  const [screen,setScreen] = useState('home');
  const [selected,setSelected] = useState(null);
  const [success,setSuccess] = useState(false);
  const [orderTotal,setOrderTotal] = useState(0);

  const dispatch = useDispatch();
  const cart = useSelector(state => state.cart.items);

  const quantity = cart.reduce((s,i) => s+i.quantity,0);
  const total = cart.reduce((s,i) => s+i.price*i.quantity,0);

  const checkout = () => {
    if (!cart.length) return;
    setOrderTotal(total);
    setSuccess(true);
  };

  return (
    <View style={s.container}>
      <View style={s.header}>
        <View>
          <Text style={s.logo}>SÂM STORE</Text>
          <Text style={s.white}>TRANG SỨC VÀNG NAM</Text>
        </View>
        <TouchableOpacity onPress={() => setScreen('cart')}>
          <CartBadge count={quantity}/>
        </TouchableOpacity>
      </View>

      {screen === 'home' && (
        <View style={s.content}>
          <Text style={s.title}>Bộ sưu tập trang sức</Text>
          <Text style={s.gray}>Khẳng định phong cách phái mạnh</Text>
          <FlatList
            data={products}
            numColumns={2}
            keyExtractor={i => i.id}
            columnWrapperStyle={s.row}
            renderItem={({item}) => (
              <ProductCard
                item={item}
                onPress={() => {setSelected(item);setScreen('detail');}}
                onAdd={() => dispatch(addToCart(item))}
              />
            )}
          />
        </View>
      )}

      {screen === 'detail' && selected && (
        <ScrollView style={s.content}>
          <ProductDetail
            item={selected}
            onAdd={() => dispatch(addToCart(selected))}
            onBack={() => setScreen('home')}
          />
        </ScrollView>
      )}

      {screen === 'cart' && (
        <ScrollView style={s.content}>
          <Text style={s.title}>GIỎ HÀNG CỦA BẠN</Text>
          {cart.length === 0 ? (
            <Text style={s.gray}>Giỏ hàng đang trống!</Text>
          ) : cart.map(item => (
            <CartItem
              key={item.id}
              item={item}
              onIncrease={() => dispatch(increaseQuantity(item.id))}
              onDecrease={() => dispatch(decreaseQuantity(item.id))}
              onRemove={() => dispatch(removeFromCart(item.id))}
            />
          ))}

          <View style={s.summary}>
            <Text>Tổng số lượng: {quantity}</Text>
            <Text style={s.total}>Tổng tiền: {total.toLocaleString('vi-VN')}đ</Text>
            <TouchableOpacity style={s.button} onPress={checkout}>
              <Text style={s.buttonText}>THANH TOÁN</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={s.back} onPress={() => setScreen('home')}>
            <Text style={s.gold}>TIẾP TỤC MUA SẮM</Text>
          </TouchableOpacity>
        </ScrollView>
      )}

      <Modal visible={success} transparent animationType="fade">
        <View style={s.overlay}>
          <View style={s.modal}>
            <Text style={s.check}>✓</Text>
            <Text style={s.title}>ĐẶT HÀNG THÀNH CÔNG!</Text>
            <Text>Cảm ơn bạn đã mua hàng tại SÂM STORE.</Text>
            <Text style={s.total}>Tổng tiền: {orderTotal.toLocaleString('vi-VN')}đ</Text>
            <TouchableOpacity style={s.button} onPress={() => {
              dispatch(clearCart());
              setSuccess(false);
              setScreen('home');
            }}>
              <Text style={s.buttonText}>HOÀN TẤT</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <View style={s.footer}>
        <Text style={s.gold}>© 2026 SÂM STORE - Trang sức vàng nam</Text>
      </View>
    </View>
  );
}

export default function App() {
  return <Provider store={store}><MainApp /></Provider>;
}

const s = StyleSheet.create({
  container:{flex:1,backgroundColor:'#F5F3EF'},
  header:{backgroundColor:'#252525',padding:18,paddingTop:45,flexDirection:'row',justifyContent:'space-between',alignItems:'center'},
  logo:{color:'#D4AF37',fontSize:25,fontWeight:'bold'},
  white:{color:'white',fontSize:11},
  content:{flex:1,padding:14},
  title:{fontSize:21,fontWeight:'bold',color:'#252525',marginBottom:10},
  gray:{color:'#777',marginBottom:15},
  row:{justifyContent:'space-between'},
  summary:{backgroundColor:'white',padding:16,borderRadius:12,marginTop:15},
  total:{fontSize:18,color:'#B8860B',fontWeight:'bold',marginVertical:12},
  button:{backgroundColor:'#B8860B',padding:15,borderRadius:9,alignItems:'center'},
  buttonText:{color:'white',fontWeight:'bold'},
  back:{backgroundColor:'#252525',padding:14,alignItems:'center',marginTop:15,marginBottom:20,borderRadius:8},
  gold:{color:'#D4AF37'},
  footer:{backgroundColor:'#252525',padding:12,alignItems:'center'},
  overlay:{flex:1,backgroundColor:'#0009',justifyContent:'center',alignItems:'center',padding:20},
  modal:{backgroundColor:'white',padding:25,borderRadius:15,width:'100%',maxWidth:400,alignItems:'center',gap:12},
  check:{fontSize:55,color:'#269B50',fontWeight:'bold'},
});
