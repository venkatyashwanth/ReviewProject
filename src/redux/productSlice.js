import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

/* -------------------------------
   Async Thunk (API call)
--------------------------------*/
export const fetchProducts = createAsyncThunk(
    "products/fetchProducts",
    async () => {
        const response = await axios.get(
            "https://fakestoreapi.com/products"
        );
        return response.data;
    }
)

export const selectProductWithDelay = createAsyncThunk(
    "product/selectProductWithDelay",
    async (product) => {
        await sleep(500);
        return product;
    }
)

/* -------------------------------
   Slice
--------------------------------*/
const productSlice = createSlice({
    name: "product",
    initialState: {
        loading: false,
        products: [],
        selectedProduct: null,
        error: null
    },
    reducers: {
        setSelectedProduct: (state, action) => {
            state.selectedProduct = action.payload;
        },
        clearSelectedProduct: (state) => {
            state.selectedProduct = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.loading = false;
                state.products = action.payload;
            })
            .addCase(fetchProducts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })
            .addCase(selectProductWithDelay.pending, (state) => {
                state.loading = true;
            })
            .addCase(selectProductWithDelay.fulfilled, (state, action) => {
                state.loading = false;
                state.selectedProduct = action.payload;
            });
    }
})

export const { setSelectedProduct, clearSelectedProduct } = productSlice.actions;
export default productSlice.reducer;