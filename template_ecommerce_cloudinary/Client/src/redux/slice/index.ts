import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "../action/Products";
const initialState: Product[] = [
  {
    id: 1,
    name: "Quần áo đông",
    price: 90000,
    categorie: "clothes",
    status: true,
  },
  {
    id: 2,
    name: "Sách giáo khoa",
    price: 70000,
    categorie: "paper",
    status: true,
  },
  {
    id: 3,
    name: "Bút chì",
    price: 110000,
    categorie: "stationery",
    status: true,
  },
];
const reducers = createSlice({
  name: "reducer",
  initialState,
  reducers: {
    getInputValue: (state, action: PayloadAction<{field: keyof Product, value: string | number | boolean}>) => {
        state[action.payload.field] = action.payload.value;
    }
  }
});
export const {getInputValue} = reducers.actions;
export default reducers.reducer;
