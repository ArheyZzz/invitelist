import {type ChangeEvent, useEffect, useMemo, useState} from 'react'
import './App.css'
import {useAppContext,} from "./Provider/AppProvider.tsx";
import Modal from "./components/Modal/Modal.tsx";
import InviteList from "./components/InviteList/InviteList.tsx";
import Description from "./components/Desctiption/Description.tsx";
import ThemeSwitcher from "./components/ThemeSwitcher/ThemeSwitcher.tsx";


type User = {
    id: number,
    avatar: string,
    email: string,
    first_name: string,
    last_name: string
    isInvited?: boolean,
}

function App() {
    const {users } = useAppContext()
    const [searchUser, setSearchUser] = useState('')
    const [invite, setInvite] = useState<User[]>([])
    const [modal, setModal] = useState<boolean>(false)

    useEffect(() => {
    }, [users])


    const handleSearchUser = (e: ChangeEvent<HTMLInputElement>) => {
        setSearchUser(e.target.value)
        console.log(searchUser)
    }

    const filteredUsers = useMemo(() => {
        if (!users) return [];

        const base = users.filter(
            (user) => !invite.find((inv) => inv.id === user.id) // ← убираем тех, кто уже приглашён
        );

        if (!searchUser.trim()) return base;

        const searchInputValue = searchUser.toLowerCase();

        return base.filter(
            (user) =>
                (user.first_name.toLowerCase().includes(searchInputValue) ||
                    user.last_name.toLowerCase().includes(searchInputValue) ||
                    user.email.toLowerCase().includes(searchInputValue)) && user.isInvited !== true
        );
    }, [users, invite, searchUser]);


    const handleInvite = (id: number) => {
        // переключаем флаг у нужного пользователя
        users.forEach(user => {
            if (user.id === id) user.isInvited = !user.isInvited;
        });

        // обновляем список приглашённых
        setInvite(prev =>
            prev.find(u => u.id === id)
                ? prev.filter(u => u.id !== id)
                : [...prev, users.find(u => u.id === id)!]
        );
    };

    function sendInvites() {
        setModal(prevModal => !prevModal)
        setInvite([]);
        users.forEach(user => {
                user.isInvited = false
            }
        )
    }


    return (

        <section className='app'>

            <ThemeSwitcher />

            {modal && <Modal sendInvites={sendInvites} />}


            {!modal &&
					<InviteList
						searchUser={searchUser}
						invite={invite}
						handleSearchUser={handleSearchUser}
						filteredUsers={filteredUsers}
						handleInvite={handleInvite}
					/>
            }

            {!modal && <button
					className='send-invite-btn'
					type="button"
					onClick={sendInvites}
                    disabled={invite.length === 0}
				>
					Пригласить
				</button>}


            <Description />
        </section>
    )
}

export default App
