import createWebStorage from "redux-persist/lib/storage/createWebStorage";

const createNoopStorage = () => ({
  getItem() {
    return Promise.resolve(null);
  },
  setItem(_key: string, value: string) {
    void _key;
    return Promise.resolve(value);
  },
  removeItem() {
    return Promise.resolve();
  },
});

/**
 * SSR-safe storage adapter for redux-persist in Next.js App Router.
 */
const storage =
  typeof window !== "undefined"
    ? createWebStorage("local")
    : createNoopStorage();

export default storage;
