import { n as create, t as persist } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/cart-store-B3zIzeol.js
var useCart = create()(persist((set, get) => ({
	ids: [],
	add: (id) => {
		if (get().ids.includes(id)) return;
		set({ ids: [...get().ids, id] });
	},
	remove: (id) => set({ ids: get().ids.filter((x) => x !== id) }),
	clear: () => set({ ids: [] }),
	has: (id) => get().ids.includes(id)
}), { name: "rh-stop-shop-cart" }));
//#endregion
export { useCart as t };
