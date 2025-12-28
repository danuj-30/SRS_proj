import { createContext, useReducer } from "react";
import { shopReducer } from "../reducer/shopReducer";


export const ShopContext = createContext();

const initialState = {
  orders: [
    { id: 1, customer: "John", status: "Placed", total: 2500 },
    { id: 2, customer: "Alice", status: "Delivered", total: 1800 },
  ],
  inventory: [
    { id: 1, name: "Laptop", stock: 10 },
    { id: 2, name: "Headphones", stock: 5 },
  ],
  suppliers: [
    { id: 1, name: "TechSupplier Pvt Ltd", contact: "tech@email.com" },
  ],
};

export const ShopProvider = ({ children }) => {
  const [state, dispatch] = useReducer(shopReducer, initialState);

  return (
    <ShopContext.Provider value={{ state, dispatch }}>
      {children}
    </ShopContext.Provider>
  );
};
