import { useState } from 'react';
import { GameLayout } from './game.layout';
import { createEmptyField } from './utils';
import { handleCellClick, handleRestart } from './handlers';

import { STATUS, PLAYER } from './constants';

export const Game = () => {
	const [status, setStatus] = useState(STATUS.TURN);
	const [currentPlayer, setCurrentPlayer] = useState(PLAYER.CROSS);
	const [field, setField] = useState(createEmptyField);

	const state = { status, setStatus, field, setField, currentPlayer, setCurrentPlayer };



	return (<GameLayout
		status={status}
		currentPlayer={currentPlayer}
		field={field}
		handleCellClick={(cellIndex) => handleCellClick(state, cellIndex)}
		handleRestart={() => handleRestart(state)} />)

}

