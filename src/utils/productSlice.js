import { createSlice, createAsyncThunk, createEntityAdapter } from "@reduxjs/toolkit";

export const fetchProductsData = createAsyncThunk(
  "home/fetchProductsData",
  async (_,apis) => {
    const response = await fetch("https://dummyjson.com/products", { signal: apis.signal });
    const data = await response.json();
    console.log("data response====", data);
    await new Promise((resolve) => setTimeout(resolve, 2000));
      console.log('apis comong neera====',apis)
    return  apis.fulfillWithValue(data.products);
  },
);

const productSlice = createSlice({
  name: "products",
  initialState: {
    isLoading: false,
    products: [],
    cartItems: [],
    couponCode: "",
  },
  reducers: {
    addProducts: (state, action) => {
      state.products = action.payload;
    },
    clearCartItems: (state, action) => {
      state.cartItems = [];
    },
    addCartItems: (state, action) => {
      const { id } = action.payload;
      const foundItem = state.cartItems.find((item) => item.id === id);

      if (foundItem) {
        foundItem.quantity = (foundItem.quantity || 1) + 1;
      } else {
        state.cartItems.push({ ...action.payload, quantity: 1 });
      }
    },
    adjustCartQuantity: (state, action) => {
      const { id, amount } = action.payload;
      const item = state.cartItems.find((cartItem) => cartItem.id === id);
      if (item) {
        item.quantity = Math.max(1, (item.quantity || 1) + amount);
      }
    },
    removeCartItem: (state, action) => {
      console.log('action.payload====',action.payload);
      let filteredItems = state.cartItems.filter((item) => item.id != action.payload);
      console.log('filtered items=====',filteredItems)
      state.cartItems = filteredItems;
    },

    addCouponCode: (state, action) => {
      state.couponCode = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchProductsData.pending, (state, action) => {
      state.isLoading = true;
      state.products = [];
    }); 
    builder.addCase(fetchProductsData.fulfilled, (state, action) => {
      state.products = action.payload;
      state.isLoading = false;
      console.log('action.payload extrareducer====',action.payload)
    });
    builder.addCase(fetchProductsData.rejected, (state, action) => {
      console.log('rejected d state coming===',state)
      console.log('action.meta.aborted====',action.meta.aborted);
      state.isLoading = false;
    });
  }
});

export const {removeCartItem, clearCartItems, addProducts, addProducts2, updateProducts2, addCartItems, adjustCartQuantity, addCouponCode } =
  productSlice.actions;
export default productSlice.reducer;
