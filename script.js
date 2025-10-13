function ex1(){
    document.writeln("Wilmar Yunior Antelo Morales");
    document.writeln("1r Batxillerat");
    document.writeln("Científic");
    document.writeln("2025");
    document.writeln("Enginyeria");
}
function ex2(){
    var nom = "Wilmar Yunior Antelo Morales";
    var curs = "1r Batxillerat";
    var modalitat = "Científic";
    var any = "2025";
    var estudis = "Enginyeria";
    document.writeln(nom);
    document.writeln(curs);
    document.writeln(modalitat);
    document.writeln(any);
    document.writeln(estudis);
}
function ex3(){
    var nom = "Wilmar Yunior";
    var llinatges = "Antelo Morales";
    var edat = "15";
    var film = "Los Minions";
    var estren = "2015";
    document.writeln("Hola! El meu nom és "+nom+" "+llinatges+", tenc "+edat+" anys i la meva pel·lícula prefereida és "+film+", de l'any "+estren+".")
}
function ex4(){
    var notes = 5+6+8+2+7;
    var mitjana = notes/5;
    document.writeln("Suma de notes = "+notes+", Mitjana = "+mitjana);
}
function ex5(){
    var A = prompt("Quin valor es A?")
    var B = prompt("Quin valor es B?")
    var C = prompt("Quin valor es C?")
    var quadratB = Math.pow(B,2);
    var multiArrel = A*C*(-4);
    var Arrel = Math.sqrt(quadratB+multiArrel)
    var num1 = (-B)+Arrel
    var num2 = (-B)-Arrel
    var resultat1 = num1/2*A
    var resultat2 = num2/2*A
    document.writeln("El primer resultat és "+resultat1+" i el segon "+resultat2)
}
function ex6(){
    var actor = prompt("Qui és el teu autor preferit?")
    var nom = prompt("Com et dius?")
    document.writeln("L'actriu (o actor) que més li agrada a en/na "+nom+" és en/na "+actor+".")
}
function ex7(){
    var nota1 = parseFloat(prompt("Quina és la primera nota?"))
    var nota2 = parseFloat(prompt("Quina és la segona nota?"))
    var nota3 = parseFloat(prompt("Quina és la tercera nota?"))
    var nota4 = parseFloat(prompt("Quina és la quarta nota?"))
    var suma = nota1+nota2+nota3+nota4
    var mitjana = suma/4;
    document.writeln("La mitja aritmètica és de: "+mitjana);
}
function ex8(){
    var A = parseFloat(prompt("Quin valor es A?"))
    var B = parseFloat(prompt("Quin valor es B?"))
    var C = parseFloat(prompt("Quin valor es C?"))
    var quadratB = Math.pow(B,2);
    var multiArrel = A*C*(-4);
    var Arrel = Math.sqrt(quadratB+multiArrel)
    var num1 = (-B)+Arrel
    var num2 = (-B)-Arrel
    var resultat1 = num1/2*A
    var resultat2 = num2/2*A
    document.writeln("El primer resultat és "+resultat1+" i el segon "+resultat2)
}
function ex9(){
    var num1 = parseFloat(prompt("Quin és el primer nombre que vols comparar?"))
    var num2 = parseFloat(prompt("Quin és el segon nombre que vols comparar?"))
    if(num1 >= num2){
        document.writeln("Hola, el meu nom és Yunior i el primer nombre és major o igual que el segon")
    }else{
        document.writeln("Hola, el meu primer llinatge és Antelo i el primer nombre és menor que el segon.")
    }
}
function ex10(){
    var pais = prompt("Quin país?")
    if(pais == "França"){
        document.writeln("El país pertanya a Europa.")
    }else if(pais == "Estats Units"){
        document.writeln("El país pertanya a Amèrica.")
    }else if(pais == "Japó"){
        document.writeln("El país pertanya a Àsia.")
    }else if(pais == "Egipte"){
        document.writeln("El país pertanya a Àfrica.")
    }else{
        document.writeln("El país pertanya a Mordor.")
    }
}
function ex11(){
    var nota = parseFloat(prompt("Quina és la teva nota?"))
    if(nota == 0 || nota == 1 || nota == 2 || nota == 3 || nota == 4){
        document.writeln("Has suspès :(.")
    }else if(nota == 5 || nota == 6){
        document.writeln("Bé")
    }else if(nota == 7 || nota == 8){
        document.writeln("Notable")
    }else if(nota == 9 || nota == 10){
        document.writeln("Exel·lent")
    }else{
        document.writeln("Nota no vàlida.")
    }
}
function ex12(){
    var numero = parseFloat(prompt("Posa el teu nombre."))
    if(numero >= 100 && (numero%2) = 0){
        document.writeln("Aquest nombre és més gran que 100 i és divisible entre 2")
    }else if(numero <= 100 && (numero%3) = 0){
        document.writeln("Aquest número és més petit que 100 i és divisible entre 3")
    }else{
        document.writeln("Aquest nombre no compleix amb cap condició.")
    }
}