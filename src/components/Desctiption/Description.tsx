import './Description.css'

function Description() {
    return (
        <div className="description">
            <h2>О проекте</h2>

            <p>
                Этот проект демонстрирует работу с <strong>React</strong> и <strong>TypeScript</strong>:
                поиск пользователей, добавление в список приглашённых,
                переключение тем и использование контекста для управления состоянием.
            </p>

            <p>
                Попробуй добавить несколько пользователей в список справа,
                а затем нажми кнопку <strong>«Пригласить»</strong> —
                система сбросит список и откроет модальное окно с результатом.
            </p>

            <div className="tech-stack">
                <h3>Технологии проекта:</h3>
                <ul>
                    <li>⚛️ React 18 + TypeScript</li>
                    <li>🎨 CSS-переменные для темы (Dark / Light)</li>
                    <li>🧠 Context API для глобального состояния</li>
                    <li>🔍 useMemo и useEffect для оптимизации</li>
                    <li>📦 Vite для сборки проекта</li>
                </ul>
            </div>
        </div>
    );
}

export default Description;
