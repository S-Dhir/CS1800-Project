//Created by Shiven Dhir
//No AI was used for the creation of this program

let maxInt = 100, arrayLength = 10, delay = 500
let eu = false
let green = []

function input() {
    green = []
    document.getElementById("row-three").innerHTML = ""
    arrayLength = (document.getElementById("num").value)
    original = generateRandArray()
    viewTable(original)
    for (index in original) {
        const row_three = document.getElementById("row-three")
    
        threeE = document.createElement("td")
        threeE.innerHTML = original[index]
        row_three.appendChild(threeE)
    }
}

function generateRandArray() {
    const original = []

    for (let index = 0; index < arrayLength; index++) {
        original[index] = randomInt(maxInt)
    }
    return original

    function randomInt(maxInt) {
        return Math.floor(Math.random() * (maxInt + 1));
    }
}
let original = generateRandArray()

for (index in original) {
    const row_three = document.getElementById("row-three")

    threeE = document.createElement("td")
    threeE.innerHTML = original[index]
    row_three.appendChild(threeE)
}

viewTable(original)




function viewTable(array, highlight) {
    const table = document.getElementById("table")
    const row_one = document.getElementById("row-one")
    const row_two = document.getElementById("row-two")

    row_one.innerHTML = ""
    row_two.innerHTML = ""

    for (index in array) {
        oneE = document.createElement("td")
        twoE = document.createElement("td")



        row_one.appendChild(oneE)
        row_two.appendChild(twoE)


        oneE.innerHTML = index
        twoE.innerHTML = array[index]



        if (highlight != undefined && highlight.includes(parseInt(index))) {
            twoE.classList.add("tundra")
        }
        if (green != undefined && green.includes(parseInt(index))) {
            oneE.className = "green"
            twoE.classList.add("green")
        }
        eu = true
    }

}
async function merge() {

    let copy = [...original]
    green = []

    if (copy.length == 1) {
        green.push(0)
        viewTable(copy)
    }
    viewTable(copy)
    await wait(600)
    let start = Date.now()
    copy = (await mergeSort(copy, 0, copy.length - 1))
    for (let index = 0; index < copy.length; index++) {
         green.push(index)
    }
    viewTable(copy)
    let stop = Date.now()
    console.log("It took " + (stop-start)+ "ms")

    async function mergeSort(array, f, l) {
        if (array.length == 1) return [array[0]]

        if (array.length > 2) {
            let floor = Math.floor(copy.length / 2)

            let first = splitArray(array)[0]
            let second = splitArray(array)[1]

            let sortedFirst = await mergeSort(first, f, floor)
            let sortedLast = await mergeSort(second, floor, floor + second.length - 1)

            for (let i = 0; i < sortedFirst.length; i++) {
                const mov = sortedFirst[i]
                viewTable(copy, [f + i])
                await wait(delay)
                let wasDone = false
                for (let k = 0; k < sortedLast.length; k++) {
                    if (mov <= sortedLast[k]) {
                        sortedLast = insertInsideArray(sortedLast, mov, k)
                        wasDone = true
                        break
                    }
                }
                if (!wasDone) {
                    sortedLast[sortedLast.length] = mov
                }
            }
            viewTable(sortedLast, (() => {
                let k = []
                for (let index = 0; index < sortedLast.length; index++) {
                    k.push(index)
                }
                return k
            })())
            return sortedLast
        } else {

            viewTable([array[0], array[1]], [0, 1])
            await wait(delay)
            if (array[0] < array[1]) {
                return [array[0], array[1]]
            } else return [array[1], array[0]]

        }
    }


}

function splitArray(arr) {
    const floor = Math.floor(arr.length / 2)
    return [arr.slice(0, floor), arr.slice(floor)]
}

async function insertion() {
    let copy = [...original]
    const start = Date.now()
    green = []
    viewTable(copy, [0])
    await wait(delay)


    green.push(0)
    viewTable(copy)
    await wait(delay)

    for (let x = 1; x < copy.length; x++) {
        viewTable(copy, [x])
        await wait(delay)

        let lower = x
        for (let i = x - 1; i >= 0; i--) {
            if (copy[x] < copy[i]) {
                lower = i
            }

        }
        //console.log(lower)
        copy = insertInsideArray(copy, copy[x], lower)
        copy = removeIndexInArray(copy, x + 1)
        green.push(x)

        viewTable(copy)
        await wait(delay)


    }

    green.push(copy.length - 1, copy.length - 2)
    viewTable(copy)
    const stop = Date.now()
    await wait(3)
    console.log("It took " + (stop - start) + "ms")
}

async function selection() {
    let copy = [...original]
    const start = Date.now()
    green = []
    viewTable(copy, [0])
    await wait(delay)


    for (let x = 0; x < copy.length - 1; x++) {
        let lowest = copy[x]
        let lowestIndex = x
        for (let index = x; index <= copy.length; index++) {
            viewTable(copy, [lowestIndex, parseInt(index)])
            if (lowestIndex == index || index >= copy.length) viewTable(copy, [lowestIndex, x])

            await wait(delay)

            if (lowest > copy[index]) {

                lowest = copy[index]
                lowestIndex = index
            }
        }
        viewTable(copy, [lowestIndex, x])
        await wait(delay)
        copy = switchE(copy, lowestIndex, x)
        viewTable(copy, [lowestIndex, x])
        await wait(delay)
        green.push(x)
    }
    green.push(copy.length - 1, copy.length - 2)
    viewTable(copy)
    const stop = Date.now()
    await wait(0)
    console.log("It took " + (stop - start) + "ms")
}

function switchE(_array, firstIndex, secondIndex) {
    const array = [..._array]
    let temp = array[firstIndex]
    array[firstIndex] = array[secondIndex]
    array[secondIndex] = temp
    return array
}

function insertInsideArray(_array, element, index) {
    let array = _array.slice(0, index)
    array[index] = element
    array.push(..._array.slice(index))
    return array
}

function removeIndexInArray(_array, indexToRemove) {
    let temp = (_array.slice(0, indexToRemove))
    temp.push(..._array.slice(indexToRemove + 1))
    return temp
}

async function wait(ms) {
    await new Promise((res) => {
        setTimeout(res, ms)
    })
}