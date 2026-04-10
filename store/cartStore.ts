// Zustand is global state manager for the shopping cart.
// Unlike useState (which is local to a component), Zustand state is shared.
// across all components and persistant through re-renders.
// Also using local storage to persist the cart across the page refreshes.

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
    id: string;
    name: string;
    price: number;
    image: string;
    qty: number;
}

// Typescript types for the entire store ( state + actions )
interface CartStore {
    items: CartItem[];

    // Actions ( functions that modify state )
    addItem: (item: Omit<CartItem, "qty">) => void;
    removeItem: (id: string) => void;
    updateQty: (id: string, qty: number) => void;
    clearCart: () => void;
}

export const useCartStore = create<CartStore>()(
    // persist middleware automatically saves to localStorage
    // so cart survives page refreshes and browser restarts
    persist(
        (set) => ({
            items: [],

            // Add item to cart, or increase quantity if it's already there
            addItem: (newItem) =>
                set((state) => {
                    const existing = state.items.find((i) => i.id === newItem.id);

                    if (existing) {
                        // Item already in cart — just increase quantity by 1
                        return {
                            items: state.items.map((i) =>
                                i.id === newItem.id ? { ...i, qty: i.qty + 1 } : i
                            ),
                        };
                    }

                    // New item — add it with quantity 1
                    return { items: [...state.items, { ...newItem, qty: 1 }] };
                }),

            // Completely remove an item from cart
            removeItem: (id) =>
                set((state) => ({
                    items: state.items.filter((i) => i.id !== id),
                })),

            // Set a specific quantity (used by the +/- buttons in cart)
            updateQty: (id, qty) =>
                set((state) => {
                    // If quantity reaches 0, remove the item entirely
                    if (qty <= 0) {
                        return { items: state.items.filter((i) => i.id !== id) };
                    }
                    return {
                        items: state.items.map((i) => (i.id === id ? { ...i, qty } : i)),
                    };
                }),

            // Empty the cart (called after order is placed)
            clearCart: () => set({ items: [] }),
        }),
        {
            name: "foodorder-cart", // localStorage key name
        }
    )
);