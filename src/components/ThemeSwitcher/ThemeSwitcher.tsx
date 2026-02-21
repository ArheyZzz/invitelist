import './ThrmeSwitcher.css';
import { useAppContext } from '../../Provider/AppProvider.tsx';

function ThemeSwitcher() {
	const { theme, toggleTheme } = useAppContext();

	// console.log("ThemeSwitcher", theme);

	return (
		<div className='theme-switcher'>
			<div className='toggleWrapper'>
				<input
					className='input'
					id='dn'
					type='checkbox'
					checked={theme === 'dark'} // ← связали состояние с текущей темой
					onChange={toggleTheme}
				/>
				<label className='toggle' htmlFor='dn'>
					<span className='toggle__handler'>
						<span className='crater crater--1'></span>
						<span className='crater crater--2'></span>
						<span className='crater crater--3'></span>
					</span>
					<span className='star star--1'></span>
					<span className='star star--2'></span>
					<span className='star star--3'></span>
					<span className='star star--4'></span>
					<span className='star star--5'></span>
					<span className='star star--6'></span>
				</label>
			</div>
		</div>
	);
}

export default ThemeSwitcher;
