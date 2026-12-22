import { useContext } from "react";
import { CartContext } from "../context/cartContext";
import { RiDeleteBin6Line } from "react-icons/ri";

const Cart = () => {
  const { cart, setCart } = useContext(CartContext);
  const totalPrice = cart.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);

  async function deleteItem(id) {
    const result = confirm("Are you sure you want to delete this item ?")
    if(result == true){
        setCart((prevCart) => {
      return prevCart.filter((item) => item.id !== id);
    });
    }else{
      return 
    }
   
  }

  async function addQuantity(id) {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  }

  async function reduceQuantity(id) {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity > 1 ? item.quantity - 1 : 1 }
          : item,
      ),
    );
  }

  return (
    <>
      <div className=" flex justify-center ">
        <div className="container w-full md:w-[70%] mt-10 md:mt-15 ">
          <div className="heading flex justify-center">
            <h1 className="text-3xl font-extrabold">Order Summary</h1>
          </div>

          <div className="cart-item">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between border-b-2 p-4"
              >
                <div>
                  <h2 className="font-bold">{item.title}</h2>
                  <p>Price: ${item.price}</p>
                  <p>Quantity: {item.quantity}</p>
                </div>

                <div className="px-5">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-20 h-20 object-contain"
                  />
                  <div className="icon flex gap-2 justify-around">
                    <span
                      className="border border-gray-400 bg-gray-200 px-2 text-black cursor-pointer"
                      onClick={() => reduceQuantity(item.id)}
                    >
                      -
                    </span>
                    <span className="border border-gray-400 bg-gray-200 px-2 text-(--main_color) cursor-pointer ">
                      {item.quantity}
                    </span>
                    <span
                      className="border border-gray-400 bg-gray-200 px-2 text-black cursor-pointer "
                      onClick={() => addQuantity(item.id)}
                    >
                      +
                    </span>
                    <span
                      className="flex items-center"
                      onClick={() => deleteItem(item.id)}
                    >
                      <RiDeleteBin6Line className="text-red-500 text-2xl " />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="total flex items-center justify-between mb-10 mt-5 pt-5 px-4">
            <div className="text-lg font-semibold text-gray-700">Total:</div>

            <div className="text-2xl font-bold text-black">
              ${totalPrice.toFixed(2)}
            </div>
          </div>

          <div>
            <button 
            onClick={()=>alert("Order placed")}
            className="w-full bg-(--main_color) rounded py-3 mb-15 text-xl font-bold ">Place Order</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Cart;
