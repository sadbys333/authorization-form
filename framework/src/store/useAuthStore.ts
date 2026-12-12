import create from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface FormState {
  email: string;
  password: string;
  remember: boolean;
  isLoading: boolean;
  isSubmitting: boolean;
  errors: {
    email?: string;
    password?: string;
  };
}

interface SessionState {
  isAuthenticated: boolean;
  loginTime: number | null;
  token: string | null;
}

interface Toast {
  id: string;
  title: string;
  description: string;
  variant?: "default" | "destructive" | "success";
  duration: number;
}

interface ToastState {
  toasts: Toast[];
  addToast: (toast: Omit<Toast, "id">) => void;
  removeToast: (id: string) => void;
}

interface AuthState extends FormState, SessionState, ToastState {
  setEmail: (email: string) => void;
  setPassword: (password: string) => void;
  setRemember: (remember: boolean) => void;
  setLoading: (isLoading: boolean) => void;
  setSubmitting: (isSubmitting: boolean) => void;
  setError: (field: keyof FormState["errors"], error: string) => void;
  clearErrors: () => void;
  login: () => Promise<void>;
  logout: () => void;
  authenticate: () => void;
  addToast: (toast: Omit<Toast, "id">) => void;
  removeToast: (id: string) => void;
}

const initialFormState: FormState = {
  email: "",
  password: "",
  remember: false,
  isLoading: false,
  isSubmitting: false,
  errors: {},
};

const initialSessionState: SessionState = {
  isAuthenticated: false,
  loginTime: null,
  token: null,
};

const initialToastState: ToastState = {
  toasts: [],
  addToast: () => {},
  removeToast: () => {},
};

const generateId = () => Math.random().toString(36).substr(2, 9);

const storage = {
  getItem: (name: string): string | null => {
    const local = localStorage.getItem(name);
    const session = sessionStorage.getItem(name);
    return local || session;
  },
  setItem: (name: string, value: string) => {
    localStorage.setItem(name, value);
    sessionStorage.setItem(name, value);
  },
  removeItem: (name: string) => {
    localStorage.removeItem(name);
    sessionStorage.removeItem(name);
  },
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      ...initialFormState,
      ...initialSessionState,
      ...initialToastState,

      setEmail: (email) =>
        set({ email, errors: { ...get().errors, email: undefined } }),

      setPassword: (password) =>
        set({ password, errors: { ...get().errors, password: undefined } }),

      setRemember: (remember) => set({ remember }),

      setLoading: (isLoading) => set({ isLoading }),

      setSubmitting: (isSubmitting) => set({ isSubmitting }),

      setError: (field, error) =>
        set({ errors: { ...get().errors, [field]: error } }),

      clearErrors: () => set({ errors: {} }),

      login: async () => {
        const { email, password, setSubmitting, setError, clearErrors } = get();
        clearErrors();

        if (!email.includes("@") && !email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
          setError("email", "Введите корректный email");
          return;
        }

        if (!password || password.length < 6) {
          setError("password", "Пароль должен быть не менее 6 символов");
          return;
        }

        setSubmitting(true);
        try {
          await new Promise((resolve) => setTimeout(resolve, 1500));

          if (email === "admin@test.com" && password === "Admin123") {
            const now = Date.now();
            set({
              isAuthenticated: true,
              loginTime: now,
              token: "mock-jwt-token-" + Math.random().toString(36).substr(2, 16),
              email,
              isSubmitting: false,
            });

            get().addToast({
              title: "Успех",
              description: "Вы успешно авторизовались",
              variant: "success",
              duration: 5000,
            });
          } else {
            setError("password", "Неверный email или пароль");
            setSubmitting(false);
          }
        } catch {
          setError("password", "Произошла ошибка при входе");
          setSubmitting(false);
        }
      },

      logout: () => {
        set({
          isAuthenticated: false,
          loginTime: null,
          token: null,
          email: "",
          password: "",
          isSubmitting: false,
        });
        localStorage.removeItem("auth-storage");
        sessionStorage.removeItem("auth-storage");
        get().removeToast("all");
      },

      authenticate: () => {
        const storedToken =
          localStorage.getItem("auth-token") || sessionStorage.getItem("auth-token");
        if (storedToken) {
          set({ isAuthenticated: true, token: storedToken });
        }
      },

      addToast: (toast) =>
        set((state) => ({
          toasts: [...state.toasts, { id: generateId(), ...toast }],
        })),

      removeToast: (id) =>
        set((state) => ({
          toasts: state.toasts.filter((toast) => toast.id !== id),
        })),
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage<AuthState>(() => storage),
      onRehydrateStorage: () => {},
    }
  )
);
