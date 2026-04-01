import { createSlice, } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";


interface CarState {
  year: number;
  mileage: number;
  engineVolume: number;
  history: Array<{ id: number; price: string; date: string }>;
}

const initialState: CarState = {
  year: new Date().getFullYear(),
  mileage: 0,
  engineVolume: 1.6,
  history: [],
};

export const carSlice = createSlice({
  name: "car",
  initialState,
  reducers: {
    updateField: (state, action: PayloadAction<{ field: keyof Omit<CarState, 'history'>; value: number }>) => {
      state[action.payload.field] = action.payload.value;
    },
    saveToHistory: (state, action: PayloadAction<string>) => {
      state.history.unshift({
        id: Date.now(),
        price: action.payload,
        date: new Date().toLocaleTimeString(),
      });
      // Ограничим историю 5 последними записями
      if (state.history.length > 5) state.history.pop();
    },
    clearHistory: (state) => {
      state.history = [];
    }
  },
});

export const { updateField, saveToHistory, clearHistory } = carSlice.actions;
export default carSlice.reducer;
