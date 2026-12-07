import {cart,removeFromCart,calculateCartQuantity,updateCart} from '../data/carts.js';
import {products} from '../data/products.js';
import {formatCurrency} from './utils/money.js';
import {deliveryOptions} from '../data/deliveryOptions.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';

let cartSummaryHTML='';

cart.forEach((cartItem)=>{

    const productId=cartItem.productId;
    let matchingProduct;

    products.forEach((product)=>{
        if(product.id===productId){
            matchingProduct=product
        }

    });

 cartSummaryHTML +=   
`
<div class="cart-item-container js-cart-item-container-${matchingProduct.id}">
    <div class="delivery-date">
        Delivery date: Tuesday, June 21
    </div>

    <div class="cart-item-details-grid">
        <img class="product-image" src="${matchingProduct.image}">

        <div class="cart-item-details">
            <div class="product-name">
                ${matchingProduct.name}
            </div>
            <div class="product-price">
                 $${formatCurrency(matchingProduct.priceCents)}
            </div>
            <div class="product-quantity">
                 <span>
                    Quantity: <span class="quantity-label js-cart-quantity input-show">
                            ${cartItem.quantity}
                             </span>
                             <span class="input-hiden">
                               <input class="update-input js-update-js"
                                value="${cartItem.quantity}">
                              </span>
                  </span>
                <span class="update-quantity-link link-primary js-update-cart input-show" data-item-id="${matchingProduct.id}">
                    Update
                </span>
                <span class="save-input input-hiden" data-item-id="${matchingProduct.id}">
                    Save
                </span>
                <span class="delete-quantity-link link-primary js-delete-link"
                 data-product-id="${matchingProduct.id}">
                    Delete
                </span>
                </div>
            </div>

              <div class="delivery-options">
                <div class="delivery-options-title">
                  Choose a delivery option:
                </div>
                <div class="delivery-option">
                  <input type="radio" checked
                    class="delivery-option-input"
                    name="delivery-option-${matchingProduct.id}">
                  <div>
                    <div class="delivery-option-date">
                      Tuesday, June 21
                    </div>
                    <div class="delivery-option-price">
                      FREE Shipping
                    </div>
                  </div>
                </div>
                <div class="delivery-option">
                  <input type="radio"
                    class="delivery-option-input"
                    name="delivery-option-${matchingProduct.id}">
                  <div>
                    <div class="delivery-option-date">
                      Wednesday, June 15
                    </div>
                    <div class="delivery-option-price">
                      $4.99 - Shipping
                    </div>
                  </div>
                </div>
                <div class="delivery-option">
                  <input type="radio"
                    class="delivery-option-input"
                    name="delivery-option-${matchingProduct.id}">
                  <div>
                    <div class="delivery-option-date">
                      Monday, June 13
                    </div>
                    <div class="delivery-option-price">
                      $9.99 - Shipping
                    </div>
                </div>
            </div>
        </div>
     </div>
</div>
`;
});

function deliveryOptionsHTML(){
          deliveryOptions.forEach((deliveryOption)=>{
            const today=dayjs();
            const deliveryDate=today.add(deliveryOption.deliveryDays,'days');
            const dateString=deliveryDate.format('dddd', 'MMMM','D');
            
            `
            <div class="delivery-option">
                  <input type="radio"
                    class="delivery-option-input"
                    name="delivery-option-${matchingProduct.id}">
                  <div>
                    <div class="delivery-option-date">
                      Monday, June 13
                    </div>
                    <div class="delivery-option-price">
                      $9.99 - Shipping
                    </div>
                
            `

          });

}

document.querySelector('.js-order-summary').innerHTML=cartSummaryHTML;

document.querySelectorAll('.js-delete-link').forEach((link)=>{
  link.addEventListener('click',()=>{
    const productID=link.dataset.productId;
    removeFromCart(productID);
    const container =document.querySelector(`.js-cart-item-container-${productID}`);
    container.remove();
    updateCheckoutHeader();
    });
});

function updateCheckoutHeader() {
  const quantity = calculateCartQuantity();
  document.querySelector('.js-checkout-show').innerHTML = `${quantity} items`;
  }

updateCheckoutHeader();

document.querySelectorAll('.js-update-cart').forEach((updateItem)=>{
  updateItem.addEventListener('click',()=>{
  const updateId=updateItem.dataset.itemId;
  const containerUpdate=updateItem.closest('.cart-item-container');
  containerUpdate.classList.add("edited");
  });

   document.querySelectorAll('.save-input').forEach((saveItem)=>{
    saveItem.addEventListener("click",()=>{
      const updateId = saveItem.dataset.itemId;
      const containerItem=saveItem.closest(".cart-item-container");
      const updateQuantity=Number(containerItem.querySelector(".js-update-js").value);
      updateCart(updateQuantity,updateId);
      containerItem.classList.remove("edited");

      updateCheckoutHeader();
      console.log(updateQuantity);


    
  });
  
  
  
   });
   

});

const today=dayjs();
const deliveryDate= today.add(7,'days');

console.log(deliveryDate.format('dddd, MMMM D '));


