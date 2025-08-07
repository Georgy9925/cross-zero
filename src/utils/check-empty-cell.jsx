import { PLAYER } from '../constants';

export const checkEmptyCell = (newField) =>
	newField.some((cellPlayer) => cellPlayer === PLAYER.NOBODY)
