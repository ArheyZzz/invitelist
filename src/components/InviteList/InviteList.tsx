import type {ChangeEvent} from "react";

type User = {
    id: number;
    avatar: string;
    email: string;
    first_name: string;
    last_name: string;
    isInvited?: boolean;
};

type Props = {
    filteredUsers: User[];
    handleSearchUser: (e: ChangeEvent<HTMLInputElement>) => void;
    searchUser: string;
    handleInvite: (id: number) => void;
    invite: User[];
};


function InviteList({filteredUsers, handleSearchUser,searchUser,handleInvite,invite}: Props) {
    return (
        <div className='invite-list'>
            <div className='all-users'>
                <h3>Пользователи без приглашений:<br />
                    {filteredUsers ? filteredUsers.length : 0}
                </h3>

                <div className="search-box">
                    <input
                        type="search"
                        placeholder="Search user..."
                        value={searchUser}
                        onChange={handleSearchUser}
                    />
                </div>
                <ul className="all-users-list">
                    {filteredUsers && filteredUsers.map((user) => {
                        const {
                            id,
                            avatar,
                            email,
                            first_name,
                            last_name,
                            isInvited
                        } = user

                        return (
                            <li
                                key={id}
                                className='all-users-list-user'
                            >
                                <img
                                    src={avatar}
                                    alt={first_name}
                                />
                                <div>
                                    <p>{first_name} {last_name}</p>
                                    <p>{email}</p>
                                </div>
                                <button onClick={() => handleInvite(id)}>
                                    {isInvited ? '-' : '+'}
                                </button>

                            </li>
                        )
                    })
                    }
                </ul>
            </div>


            <div className='invited-users'>
                <h3>
                    Приглашённые пользователи: <br />
                    {invite ? invite.length : 0}
                </h3>

                {invite && invite.map((user) => {
                    const {
                        id,
                        avatar,
                        email,
                        first_name,
                        last_name,
                        isInvited
                    } = user
                    return (
                        <li
                            key={id}
                            className='all-users-list-user'
                        >
                            <img
                                src={avatar}
                                alt={first_name}
                            />
                            <div>
                                <p>{first_name} {last_name}</p>
                                <p>{email}</p>
                            </div>
                            <button onClick={() => handleInvite(id)}>
                                {isInvited ? '-' : '+'}
                            </button>

                        </li>
                    )
                })
                }
            </div>
        </div>
    );
}

export default InviteList;