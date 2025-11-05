console.log(`Programa que demuestre las diferencias 
    entre var, let y const en diferentes contextos 
    (global, función, bloque). Incluye ejemplos de 
    hoisting y TDZ.`);

function demostrarVarLetTDZ(){
    console.log('\n******** Función ejemplo de var let y TDZ ********')
    console.log('Ejmeplo de var');

    var x;
    console.log('El valor de X es =',x);
    var x = 'Hola, soy X y fuí declarada por segunda véz';
    console.log('El valor de X es =',x);

    console.log('\nEjmeplo de let y TDZ');

    
    try{
        console.log('El valor de b es =',b);    //No falla ya que b es instanciada con var
        var b = 'Hola, soy B';
    
        console.log('El valor de b es =',c);    //Debe lanzar un error ya que C no existe aún al ser instanciada con let
        let c = 'Hola, soy C';      
    }catch(error){
        console.log('La variable C no existe aún',error.message);
    }

    console.log(variableGlobal);
    console.log('*********** fin función ejemplo de var let y TDZ ***********');
}

function demostrarLetEnBloque(){
    console.log('\n******** Función ejemplo de let Yy contexto de bloque ********')

    let y = 'Hola, soy Y';
    console.log('El valor de Y es =',y);
    y = 100;
    console.log('Ahora y tiene un número y su valor es =',y);
    /*Al descomentar la siguiente declaración generaría un error que no permitira ejecutar 
    //la aplicación ya que "y" ya fue declarada en la raíz del cuerpo de la función
    let y = 'Hola, soy y de nuevo';
    */
    if(y){
        //la variable "y" si puede ser redeclarada ya que sólo existe dentro de éste bloque if 
        // y no es la misma "y" que la declarada en l a raíz del cuerpo de la función
        let y = 'Hola, soy "Y" y fuí declarada por segúnda vez';
        console.log('El valor de Y es =',y) //Esta línea no se debe ejecutar
    }
    console.log('*********** fin función ejemplo de let y contexto de bloque ***********');
}

function demostrarConstEnBloque(){
    console.log('\n******** Función ejemplo de constantes y contexto de bloque ********')
    try{
        const z = 'Hola, soy la constante Z';
        console.log('El valor de Z en el bloque try s =',z);
        z = 'Soy la constante z con un nuevo valor';    //Debe generar un error ya que z es una constante y no se puede modificar
        console.log('El valor de z en el bloque try s =',z); 
    }catch(error){
        const z = 2000;
        console.log('Z es una constnate y no se puede modificar:',error.message);
        console.log('El valor de z en el bloque catch es =',z);
    }
    console.log(variableGlobal + ' de nuevo');
    console.log('*********** fin función ejemplo de constantes y contexto de bloque ***********');
}


function demostrarHoisting(){
    console.log('\n******** Función ejemplo de hoisting ********');
    console.log('El valor de X es =',x);
    var x = 'Hola, soy X';
    console.log('El valor de X es =',x);
    console.log('*********** fin función ejemplo de hoisting ***********');
}

var variableGlobal = 'Hola, soy una variable global';
demostrarVarLetTDZ();
demostrarLetEnBloque();
demostrarConstEnBloque();
demostrarHoisting();

try{
    console.log('El valor de "x" es' + x);
}catch(error){
    console.log('ERROR: La variable "x" sólo existe en la función ejemploDeVarLetTDZ(): ', error.message);
}
console.log(variableGlobal + ' al final del programa');

