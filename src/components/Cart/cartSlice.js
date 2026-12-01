import { createSlice } from "@reduxjs/toolkit";

const savedCounts =
    JSON.parse(localStorage.getItem("counts")) || {};

const cartSlice = createSlice({
    name: "cart",

    initialState: {
        counts: savedCounts
    },

    reducers: {

        addItem: (state, action) => {

            const id = action.payload;

            state.counts[id] =
                (state.counts[id] || 0) + 1;

            localStorage.setItem(
                "counts",
                JSON.stringify(state.counts)
            );
        },

        removeItem: (state, action) => {

            const id = action.payload;

            if (state.counts[id] > 1) {
                state.counts[id]--;
            } else {
                delete state.counts[id];
            }

            localStorage.setItem(
                "counts",
                JSON.stringify(state.counts)
            );
        },

        clearItem: (state, action) => {

            const id = action.payload;

            delete state.counts[id];

            localStorage.setItem(
                "counts",
                JSON.stringify(state.counts)
            );
        },

        clearCart: (state) => {

            state.counts = {};

            localStorage.setItem(
                "counts",
                JSON.stringify(state.counts)
            );
        },

        // NEW
        setCart: (state, action) => {

            state.counts = action.payload;

            localStorage.setItem(
                "counts",
                JSON.stringify(state.counts)
            );
        }
    }
});

export const {
    addItem,
    removeItem,
    clearItem,
    clearCart,
    setCart
} = cartSlice.actions;

export default cartSlice.reducer;