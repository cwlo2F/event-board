const clock = document.getElementById("clock")

if (clock !== null) {
    const clockElement = clock

    function updateClock() {
        clockElement.textContent = new Date().toLocaleTimeString("en-GB", {
            hour12: false
        })
    }

    updateClock()
    setInterval(updateClock, 1000)
}

function bindTimeInput(inputId: string, displayId: string) {
    const input = document.getElementById(inputId)
    const display = document.getElementById(displayId)

    if (input instanceof HTMLInputElement && display !== null) {
        input.addEventListener("change", () => {
            display.textContent = input.value
        })
    }
}

bindTimeInput("event-start", "start-display")
bindTimeInput("event-end", "end-display")

const fullscreenButton = document.getElementById("fullscreen-button")

if (fullscreenButton instanceof HTMLButtonElement) {
    fullscreenButton.disabled = !document.fullscreenEnabled

    fullscreenButton.addEventListener("click", () => {
        const request = document.fullscreenElement === null
            ? document.documentElement.requestFullscreen()
            : document.exitFullscreen()

        request.catch((error) => {
            console.error(error)
        })
    })

    document.addEventListener("fullscreenchange", () => {
        fullscreenButton.textContent = document.fullscreenElement === null
            ? "전체 화면"
            : "전체 화면 종료"
    })

}

const divider = document.querySelector(".divider")

if (divider instanceof HTMLDivElement) {
    divider.addEventListener("pointerdown", (event) => {
        divider.setPointerCapture(event.pointerId)
    })

    divider.addEventListener("pointermove", (event) => {
        if (divider.hasPointerCapture(event.pointerId)) {
            const board = divider.parentElement
            if (board === null) return

            const bounds = board.getBoundingClientRect()
            const percent = (event.clientX - bounds.left) / bounds.width * 100
            const left = Math.max(20, Math.min(80, percent))
            const right = 100 - left

            board.style.gridTemplateColumns =
                `minmax(0, ${left}fr) 0.5rem minmax(0, ${right}fr)`
        }
    })
}

const wakeLockButton = document.getElementById("wake-lock-button")

if (wakeLockButton instanceof HTMLButtonElement && "wakeLock" in navigator) {
    wakeLockButton.hidden = false
    const requestWakeLock = () => {
        wakeLockButton.disabled = true

        navigator.wakeLock.request("screen")
            .then((lock) => {
                wakeLockButton.textContent = "화면 켜 두는 중"

                lock.addEventListener("release", () => {
                    wakeLockButton.textContent = "화면 켜 두기"
                    wakeLockButton.disabled = false
                })
            })
            .catch((error) => {
                wakeLockButton.disabled = false
                console.log("화면 절전 방지 요청이 실패했습니다.", error)
            })
    }

    let keepScreenOn = false

    wakeLockButton.addEventListener("click", () => {
        keepScreenOn = true
        requestWakeLock()
    })

    document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible" &&
            keepScreenOn &&
            !wakeLockButton.disabled) {
            requestWakeLock()
        }
    })
}

export { }