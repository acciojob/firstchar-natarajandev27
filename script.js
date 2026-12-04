function firstChar(text) {
  // your code here
	let char = '';
	for(let i=0; i<=text.length-1; i++) {
		if(text[i] !== " ") {
			char = text[i];
			break;
		} 
	}

	if(text === "" || text === " ") {
		return "";
	} else {
		return char;
	}
}

// Do not change the code below
//Uncomment the following line to show the prompt popup
//const text = prompt("Enter text:");
alert(firstChar(text));

// console.log(firstChar(' Rosa Parks '))
// console.log(firstChar(' Hello World '))
// console.log(firstChar(' '))
// console.log(firstChar(''))

