======>  Cart array <========               =======> Product Array <============

&#x20;    =>contain 				   |     =>contain

&#x20;      -productid			   |     -quantity product in store

&#x20;      -quantity                           |     -priceCent

&#x20;      -deliveryOptionId	     |     |	 -others

🎯**NB:This contain product in the cart|	   |**🎯**NB:** *This(contain option days delivery with price)*

&#x09;				   -----------------------------------------------------

**======> function rederPaymentSummary <=============**

**==>**what is do

&#x20; =>find the product in the Cart by using productid but return cart object

&#x09;🎯**NB: *aim is to  get quantity of product in cart***

&#x20; **=>**find the priceCents using getProduct using product Id but this return      

&#x20;   product object 

&#x09;🎯**NB: *aim is to get price of specific product***

&#x20; **=>**find the delivery option using getDeliveryOption

&#x09;🎯**NB: *aim is to get delivery option price***

**➰➰(loop)** 

&#x09;**In Cart=> Total=**cart-quantity(of specific product) X price of Product(priceCent)

&#x09;shippingCost= Total + deliveryOptionPrice

&#x09;











=======> function getProduct <===============

==>what is do

find the product in the using productid 

return product





=======>function getdelivery <===============

==>what is do

find the delivery prices in the using using 

delivery find on Cart

**⚠️: you should have cart delivery id first**

return





