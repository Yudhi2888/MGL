
import Phaser from 'phaser';
import './style.css';

class BootScene extends Phaser.Scene {
    constructor() {
        super('BootScene');
    }

    create() {
        const { width, height } = this.scale;

        this.cameras.main.setBackgroundColor('#101426');

        this.add.text(
            width / 2,
            height / 2 - 45,
            'MGL',
            {
                fontFamily: 'Arial',
                fontSize: '64px',
                fontStyle: 'bold',
                color: '#e8c879'
            }
        ).setOrigin(0.5);

        this.add.text(
            width / 2,
            height / 2 + 25,
            'Where Legends Are Born and Adventures Never End.',
            {
                fontFamily: 'Arial',
                fontSize: '16px',
                color: '#ffffff',
                align: 'center'
            }
        ).setOrigin(0.5);

        this.add.text(
            width / 2,
            height / 2 + 85,
            'THE ADVENTURE IS ABOUT TO BEGIN',
            {
                fontFamily: 'Arial',
                fontSize: '12px',
                color: '#8d9bb8'
            }
        ).setOrigin(0.5);
    }
}

const config = {
    type: Phaser.AUTO,
    parent: 'game',
    width: 960,
    height: 540,
    backgroundColor: '#101426',
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: [BootScene]
};

new Phaser.Game(config);
