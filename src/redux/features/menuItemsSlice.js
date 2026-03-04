import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { collection, getDocs } from "firebase/firestore";
import { firestore } from "../../firebase";
import { productData } from "../../data/staticData";

const initialState = {
  data: [],
  loading: false,
  error: null,
};



export const getAllMenuItems = createAsyncThunk("menuItems/fetch", async () => {
  if (!firestore) {
    console.warn("Firestore not initialized. Returning mock data.");
    return new Promise((resolve) => {
      setTimeout(() => resolve(productData), 1000);
    });
  }
  try {
    const querySnapshot = await getDocs(collection(firestore, "menu items"));
    const items = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    return items;
  } catch (error) {
    console.error("Error fetching menu items, using fallback:", error);
    return productData;
  }
});

const menuItemsSlice = createSlice({
  name: "menuItems",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllMenuItems.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllMenuItems.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(getAllMenuItems.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default menuItemsSlice.reducer;
