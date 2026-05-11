import { createSlice } from "@reduxjs/toolkit";

const savedTransactions =
  JSON.parse(localStorage.getItem("transactions"));

const initialState = {
  transactions:
    Array.isArray(savedTransactions)
      ? savedTransactions
      : [],
};

const transactionSlice = createSlice({
  name: "transaction",

  initialState,

  reducers: {

    addTransaction: (state, action) => {

      state.transactions.push(action.payload);

      localStorage.setItem(
        "transactions",
        JSON.stringify(state.transactions)
      );
    },

    deleteTransaction: (state, action) => {

      state.transactions =
        state.transactions.filter(
          (item) => item.id !== action.payload
        );

      localStorage.setItem(
        "transactions",
        JSON.stringify(state.transactions)
      );
    },

  },
});

export const {
  addTransaction,
  deleteTransaction,
} = transactionSlice.actions;

export default transactionSlice.reducer;