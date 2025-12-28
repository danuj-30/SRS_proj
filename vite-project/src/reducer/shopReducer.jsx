export const shopReducer = (state, action) => {
  switch (action.type) {
    case "ADD_ORDER":
      return { ...state, orders: [...state.orders, action.payload] };

    case "UPDATE_STOCK":
      return {
        ...state,
        inventory: state.inventory.map(item =>
          item.id === action.payload.id
            ? { ...item, stock: action.payload.stock }
            : item
        ),
      };

    default:
      return state;
  }
};
