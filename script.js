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
    
}
function ex6(){
    var actor = prompt("Qui és el teu autor preferit?")
    var nom = prompt("Com et dius?")
    document.writeln("L'actriu (o actor) que més li agrada a en/na "+nom+" és en/na "+actor+".")
}
function ex7(){
    var nota1 = prompt("Escriu la 1a nota.");
    var nota2 = prompt("Escriu la 2a nota.");
    var nota3 = prompt("Escriu la 3a nota.");
    var nota4 = prompt("Escriu la 4a nota.");
    var notes = nota1+nota2+nota3+nota4;
    var mitjana = notes/4
    document.writeln("La mitja aritmètica és de: "+mitjana);
}