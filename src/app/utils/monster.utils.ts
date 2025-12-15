export enum MonsterType {
	PLANT = 'plant',
	ELECTRIC = 'electric',
	FIRE = 'fire',
	WATER = 'water',
	ORANGE = 'orange'
}

export interface IMonsterProperties {
	imageUrl: string;
	color: string;
}

export const MonsterTypeProperties: {[key: string]: IMonsterProperties} = {
	[MonsterType.PLANT]: {
		imageUrl: 'Img/img1.jpg',
		color: 'rgba(135, 255, 124)'
	},
	[MonsterType.ELECTRIC]: {
		imageUrl: 'Img/img2.jpg',
		color: 'rgb(255, 255, 104)'
	},
	[MonsterType.FIRE]: {
		imageUrl: 'Img/img3.jpg',
		color: 'rgb(255, 104, 104)'
	},
	[MonsterType.WATER]: {
		imageUrl: 'Img/img4.jpg',
		color: 'rgba(118, 234, 255)'
	},
	[MonsterType.ORANGE]: {
		imageUrl: 'Img/img2.jpg',
		color: 'rgb(255,69,0)'
	},
}