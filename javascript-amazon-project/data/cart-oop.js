function Cart(localStorageKey){
  const cart={
  cartItems:undefined,
  
    reloadFromStorage(){
                this.cartItems=JSON.parse(localStorage.getItem(localStorageKey));

                if(!this.cartItems){
                  this.cartItems =[{
                  productId:"e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
                  quantity:2,
                  deliveryOptionId:"1"
                },{
                  productId:"15b6fc6f-327a-4ec4-896f-486349e85a3d",
                  quantity:1,
                  deliveryOptionId:"2"

                }];
                }
              
          },
          saveToStorage(){
          localStorage.setItem(localStorageKey,JSON.stringify(this.cartItems))
          },
          addToCart(productId,quantity){
              let matchingItem;
              this.cartItems.forEach((item)=>{
                  if(productId===item.productId){
                    matchingItem=item;
                  }
                });

                if(matchingItem){
                  matchingItem.quantity += quantity;
                }
                else{
                  this.cartItems.push({
                  productId:productId,
                  quantity:quantity,
                  deliveryOptionId:"1"
                });

                }
                this.saveToStorage();
            },
            removeFromCart(productID){
            const newCart=[];
            this.cartItems.forEach((cartItem)=>{
            if(cartItem.productId!==productID){
              newCart.push(cartItem);
            }

                });
              this.cartItems = newCart;
              this.saveToStorage();
          },
           calculateCartQuantity(){
                let cartQuantity=0; 
                  this.cartItems.forEach((item)=>{
                    cartQuantity += item.quantity;
                  });
                  return cartQuantity;   
                    },

              updateCart(updateQuantity,itemId){
                                this.cartItems.forEach((item)=>{
                                  if(item.productId===itemId){
                                    item.quantity=updateQuantity;
                                  }
                                });
                                this.saveToStorage();
                              
                              },

              updateDateOption(productId,deliveryOptionId){
                        let matchingItem;
                        this.cartItems.forEach((item)=>{
                            if(productId===item.productId){
                              matchingItem=item;
                            }
                          });

                        matchingItem.deliveryOptionId=deliveryOptionId;
                        this.saveToStorage();


              }

    }
    return cart;
  
}
const cart=Cart('cart-oop');
const businesCart=Cart('busines-cart');

businesCart.reloadFromStorage()

cart.reloadFromStorage()
console.log(cart);
console.log(businesCart);



