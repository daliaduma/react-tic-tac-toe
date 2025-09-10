import Player from "./components/Player";
import Gameboard from "./components/Gameboard.jsx";
import {useState} from "react";
import Log from "./components/Log";
import {WINNING_COMBINATIONS} from "./winning-combinations.js";
import GameOver from "./components/GameOver";

const PLAYERS = {
	X: 'Player 1',
	0: 'Player 2'
}

const initialGameBoard = [
	[null, null, null],
	[null, null, null],
	[null, null, null],
];

function derivedActivePlayer (gameTurns) {
	let currentPlayer = 'X';
	if (gameTurns.length > 0 && gameTurns[0].player === 'X') {
		currentPlayer = '0';
	}
	return currentPlayer;
}

const derivedWinner = (gameBoard, players) => {
	let winner;

	for (const combination of WINNING_COMBINATIONS) {
		const firstSquareSymbol = gameBoard[combination[0].row][combination[0].column];
		const secondSquareSymbol = gameBoard[combination[1].row][combination[1].column];
		const thirdSquareSymbol = gameBoard[combination[2].row][combination[2].column];

		if (
			firstSquareSymbol &&
			firstSquareSymbol === secondSquareSymbol &&
			firstSquareSymbol === thirdSquareSymbol) {
			winner = players[firstSquareSymbol];
		}
	}
	return winner;
}

const derivedGameBoard = (gameTurns) => {
	let gameBoard = [...initialGameBoard.map(array => [ ...array ])];

	for ( const turn of gameTurns ) {
		const { square, player } = turn;
		const { row, col } = square;

		gameBoard[row][col] = player;
	}

	return gameBoard;
}

function App() {
	const [gameTurns, setGameTurns] = useState([]);
	const [players, setPlayers] = useState(PLAYERS);

	const activePlayer = derivedActivePlayer(gameTurns);
	let gameBoard = derivedGameBoard(gameTurns);
	let winner = derivedWinner(gameBoard, players);
	const hasDraw = gameTurns.length === 9 && !winner;

	const handleSelectSquare = (row, col) => {
		setGameTurns(prevTurns => {
			activePlayer
			let currentPlayer = derivedActivePlayer(prevTurns);
			const updatedTurns = [{ square: { row, col }, player: currentPlayer }, ...prevTurns];
			return updatedTurns;
		});
	}

	const handleReset = () => setGameTurns([]);

	const handlePlayerNameChange = (symbol, newName) => {
		setPlayers(prevPlayers => {
			return { ...prevPlayers, [symbol]: newName }
		});
	};

  return (
		<main>
			<div id={'game-container'}>
				<ol id={'players'} className={'highlight-player'}>
					<Player initialName={'Player 1'} symbol={'X'} isActive={activePlayer === 'X'}
						onChangeName={handlePlayerNameChange}
					/>
					<Player initialName={'Player 2'} symbol={'0'} isActive={activePlayer === '0'}
						onChangeName={handlePlayerNameChange}
					/>
				</ol>

				{ (winner || hasDraw) && <GameOver winner={winner} onRestart={handleReset} /> }

				<Gameboard
					onSelectSquare={handleSelectSquare}
					board={gameBoard}
				/>
			</div>

			<Log turns={gameTurns} />
		</main>
  )
}

export default App
