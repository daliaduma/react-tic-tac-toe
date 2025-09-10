import {useState} from "react";

export default function Player({ initialName, symbol, isActive, onChangeName }) {
	const [ playerName, setPlayerName ] = useState(initialName);
	const [ isEditing, setIsEditing ] = useState(false);

	const handleEditClick = () => {
		setIsEditing((editing) => !editing); // automatically updates the value

		if (isEditing) {
			onChangeName(symbol, playerName);
		}
	};

	const handleChange = (e) => {
		setPlayerName(e.target.value);
	}

	let editblePlayerName = <span className={'player-name'}>{ playerName }</span>;
	if (isEditing) {
		editblePlayerName = <input type="text" required value={playerName} onChange={handleChange} />
	}

	return (
		<li className={isActive ? 'active' : undefined}>
			<span className={'player'}>
				{editblePlayerName}

				<span className={'player-symbol'}>{ symbol }</span>
			</span>
			<button onClick={handleEditClick}>{ isEditing ? 'Save' : 'Edit'  }</button>
		</li>
	)
}
