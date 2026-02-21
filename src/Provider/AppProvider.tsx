import {
	createContext,
	type ReactNode,
	useContext,
	useEffect,
	useMemo,
	useState,
} from 'react';

// const URL = import.meta.env.VITE_API_URL;
const URL = `${import.meta.env.VITE_API_URL}?per_page=12`;

const API_KEY = import.meta.env.VITE_API_KEY;
const THEME_KEY = 'theme';

type Theme = 'dark' | 'light';

// 👇 добавила isInvited в тип, чтобы не ругался TS
export type Users = {
	id: number;
	email: string;
	first_name: string;
	last_name: string;
	avatar: string;
	isInvited?: boolean;
};

type AppContextValue = {
	theme: Theme;
	toggleTheme: () => void;
	users: Users[]; // ← это массив
};

const AppContext = createContext<AppContextValue | null>(null);

function InitTheme(): Theme {
	const savedTheme = localStorage.getItem(THEME_KEY);
	return savedTheme === 'light' || savedTheme === 'dark'
		? (savedTheme as Theme)
		: 'dark';
}

function AppProvider({ children }: { children: ReactNode }) {
	// ====Theme block==== /
	const [theme, setTheme] = useState<Theme>(InitTheme);

	function toggleTheme() {
		setTheme(theme => (theme === 'dark' ? 'light' : 'dark'));
	}

	useEffect(() => {
		const html = document.documentElement;
		html.classList.toggle('dark', theme === 'dark');
		html.classList.toggle('light', theme === 'light');
		localStorage.setItem(THEME_KEY, theme);
	}, [theme]);
	// ====END theme block==== /

	// ====Users block==== /
	const [users, setUsers] = useState<Users[]>([]);

	useEffect(() => {
		async function fetchUsers() {
			try {
				const response = await fetch(URL, {
					headers: {
						'x-api-key': API_KEY,
					},
				});

				if (!response.ok) {
					throw new Error(`HTTP error! Status: ${response.status}`);
				}

				const data = await response.json();

				if (data) {
					// у тебя в типе Users нет isInvited, но ты его добавляешь тут — ок
					const updatedUsers: Users[] = data.data.map((user: Users) => ({
						...user,
						isInvited: false,
					}));

					// тут нельзя ставить null, потому что стейт у тебя Users[]
					setUsers(updatedUsers);
				}
			} catch (e) {
				console.error(e);
				setUsers([]); // в ошибке — просто пустой массив
			}
		}

		fetchUsers();
	}, []);
	// ====END users block==== /

	const value = useMemo<AppContextValue>(
		() => ({
			theme,
			toggleTheme,
			users,
		}),
		[theme, users],
	);

	return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
// eslint-disable-next-line react-refresh/only-export-components
export function useAppContext() {
	const context = useContext(AppContext);
	if (!context)
		throw new Error('useAppContext() must be used within AppProvider');
	return context;
}

export default AppProvider;
