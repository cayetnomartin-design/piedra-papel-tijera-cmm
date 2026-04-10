let tool = 0
input.onGesture(Gesture.Shake, function () {
    tool = randint(0, 2)
    if (tool == 0) {
        // Piedra
        basic.showIcon(IconNames.Square)
    } else if (tool == 1) {
        // Papel (puedes cambiarlo abajo)
        basic.showIcon(IconNames.Square)
        basic.showLeds(`
            # # # # #
            # # # # #
            # # # # #
            # # # # #
            # # # # #
            `)
    } else {
        // Tijeras
        basic.showIcon(IconNames.Scissors)
    }
})
