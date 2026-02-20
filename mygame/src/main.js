import kaboom from "kaboom"

// create game context
const k = kaboom()

const SPEED = 120

k.loadSprite("bean", "sprites/bean.png")
k.loadSprite("bg", "sprites/image.png")
// create player object
const player = k.add([
	k.sprite("bean"),
	k.pos(120, 80),
])

// movement
k.onKeyDown("left", () => {
	player.move(-SPEED, 0)
})

k.onKeyDown("right", () => {
	player.move(SPEED, 0)
})

k.onKeyDown("up", () => {
	player.move(0, -SPEED)
})

k.onKeyDown("down", () => {
	player.move(0, SPEED)
})

// mouse click → teleport + explosion
k.onClick(() => {
	player.moveTo(k.mousePos())
})
add([
	text("Wellcome to GECKIE MINI GAME"),
	pos(120, 20),
])
k.add([
	k.sprite("bg"), 
	k.pos(120, 80),
	k.pos(0, 0),
	k.z(-1),        // push to back
	k.fixed(),      // don’t move with camera
	k.width(k.width() ), // stretch to full width
	k.height(k.height()), // stretch to full height
	
])