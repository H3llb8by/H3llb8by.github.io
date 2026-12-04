function setup(){
	 //createCanvas(400, 400)
	let cnv = createCanvas(windowWidth, windowHeight)
	cnv.parent('p5canvas')
}

function draw(){
    //bacground(220)

    noFill()
    stroke("violet")
    rect(mouseX, mouseY, 20, 10)
}


