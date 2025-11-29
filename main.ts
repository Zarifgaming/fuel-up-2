namespace SpriteKind {
    export const Gas = SpriteKind.create()
}
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    myLaser = sprites.createProjectileFromSprite(assets.image`laser`, myPlayer, 0, -70)
    myLaser.startEffect(effects.fire)
    myPlayer.startEffect(effects.trail)
})
sprites.onOverlap(SpriteKind.Enemy, SpriteKind.Projectile, function (sprite, otherSprite) {
    sprite.destroy(effects.bubbles, 500)
    otherSprite.destroy(effects.smiles, 500)
})
statusbars.onZero(StatusBarKind.Health, function (status) {
    game.over(false)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Player, function (sprite, otherSprite) {
    statusbar.value = 100
    otherSprite.destroy()
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
    myEnemy.destroy(effects.spray, 500)
})
let myFuel: Sprite = null
let myEnemy = 0
let myLaser: Sprite = null
let statusbar: StatusBarSprite = null
let myPlayer: Sprite = null
effects.starField.startScreenEffect()
myPlayer = sprites.create(assets.image`Rocket player`, SpriteKind.Player)
controller.moveSprite(myPlayer)
myPlayer.setStayInScreen(true)
statusbar = statusbars.create(20, 4, StatusBarKind.Energy)
statusbar.attachToSprite(myPlayer, -25, 0)
game.onUpdateInterval(5000, function () {
    myFuel = sprites.createProjectileFromSprite(assets.image`Gas`, myFuel, 0, 50)
    myFuel.x = randint(5, 155)
    myFuel.setKind(SpriteKind.Gas)
})
game.onUpdateInterval(1000, function () {
    myEnemy = 0
    myEnemy.x = randint(5, 150)
    myEnemy.setKind(SpriteKind.Enemy)
})
game.onUpdateInterval(500, function () {
    statusbar.value += -1
})
