import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { ReduxContext } from "../context/ReduxContext";

export function useStore() {
  const store = useContext(ReduxContext);
  if (!store) {
    throw new Error("useStore phải được sử dụng bên trong một <Provider/>");
  }
  return store;
}

export function useDispatch() {
  const store = useStore();
  return store.dispatch;
}

export function useSelector(selector) {
  const store = useStore();

  const [selectorState, setSelectorState] = useState(() =>
    selector(store.getState()),
  );

  const selectorRef = useRef(selector);
  selectorRef.current = selector;

  const selectorStateRef = useRef(selectorState);
  selectorStateRef.current = selectorState;

  useEffect(() => {
    const checkForUpdates = () => {
      try {
        const newSelectedState = selectorRef.current(store.getState());

        if (newSelectedState !== selectorStateRef.current) {
          setSelectorState(newSelectedState);
        }
      } catch (error) {
        console.error("Lỗi trong useSelector", error);
      }
    };

    const unsubscribe = store.subscribe(checkForUpdates);

    return () => {
      unsubscribe();
    };
  }, [store]);

  return selectorState;
}
