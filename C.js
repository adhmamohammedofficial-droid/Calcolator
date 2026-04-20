const Zero = () => {
    let zero = 0;
    document.getElementById("Calc").innerText += zero
}

const One = () => {
    let one = 1;
    document.getElementById("Calc").innerText += one
}

const Two = () => {
     let two = 2;
    document.getElementById("Calc").innerText += 2;
}

const Three = () => {
    let three = 3;
    document.getElementById("Calc").innerText += three
}

const Four = () => {
    let four = 4;
    document.getElementById("Calc").innerText += four
}

const Five = () => {
     let five = 5;
    document.getElementById("Calc").innerText +=  5
}

const Sex = () => {
     let sex = 6;
    document.getElementById("Calc").innerText +=  6
}

const Seven = () => {
    let seven = 7;
    document.getElementById("Calc").innerText += seven
}

const Eight = () => {
     let eight = 8;
    document.getElementById("Calc").innerText += eight;
}

const Ninght = () => {
     let ninght = 9;
    document.getElementById("Calc").innerText +=  ninght
}

const Sum = () => {
    document.getElementById("Calc").innerText += "+";
}

const Mul = () => {
    document.getElementById("Calc").innerText += "*";
}

const Sub = () => {
    document.getElementById("Calc").innerText += "-";
}

const equal = () => {
    let exp = document.getElementById("Calc").innerText;   
      document.getElementById("result").innerText = eval(exp);
}

const ClearAll = () => {
        document.getElementById("result").innerText = "";
     document.getElementById("Calc").innerText = ""; 
}






