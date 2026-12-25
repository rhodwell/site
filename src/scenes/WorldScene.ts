import Phaser from 'phaser';

export class WorldScene extends Phaser.Scene {
  private player!: Phaser.GameObjects.Rectangle;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;

  constructor() {
    super('WorldScene');
  }

  create() {
    this.player = this.add.rectangle(
      400, 300, 32, 32, 0x4ade80
    );

    this.cursors = this.input.keyboard!.createCursorKeys();
  }

  update(_time: number, delta: number) {
    const speed = 200;
    const dt = delta / 1000;

    if (this.cursors.left.isDown) {
      this.player.x -= speed * dt;
    }

    if (this.cursors.right.isDown) {
      this.player.x += speed * dt;
    }

    if (this.cursors.up.isDown) {
      this.player.y -= speed * dt;
    }

    if (this.cursors.down.isDown) {
      this.player.y += speed * dt;
    }
  }
}
