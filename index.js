async function getFunctions(args, url) {
    let result = 'Error: El comando GET tiene dos formas de uso.\n1. GET products\n2. GET products/<id>';
    if(args.length === 0 || args.length > 1 || !args[0].toUpperCase().includes('PRODUCTS')) {
        throw new Error(result);
    }
    const command = args[0].toUpperCase().split('/');
    if(command.length === 1) {
        console.log('Obteniendo todos los productos...');
        result = await fetch(`${url}/products`)
            .then(res => res.json())
            .then(json => {
                return json;
            })
            .catch(err => {
                throw new Error('Error al obtener los productos: ' + err);
            });
    } else if(command.length === 2){
        console.log(`Obteniendo el producto con ID ${command[1]}...`);
        result = await fetch(`${url}/products/${command[1]}`)
            .then(res => res.json())
            .then(json => {
                return json
            })
            .catch(err => {
                throw new Error(`Error al obtener el producto ${command[0]}: ${err}`);
            });
    } else {
        throw new Error(result);
    }
    return result;
}
async function postFunctions(args, url) {
    let result = 'Error El comando POST tiene una forma de uso: POST products <title> <price> <category>';
    if(args.length !== 4 || args[0].toUpperCase() !== 'PRODUCTS') {
        throw new Error(result);
    }
    const [_, title, price, category] = args;
    const productData = {
        title,
        price: parseFloat(price),
        category
    };
    console.log('Creando un nuevo producto...');
    result = await fetch(`${url}/products`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(productData)
    })
    .then(res => res.json())
    .then(json =>{
        return json;
    })
    .catch(err => {
        throw new Error('Error al crear el producto: ' + err);
    });
    return result;
}
async function deleteFunctions(args, url) {
    let result = 'Error: El comando DELETE tiene una forma de uso: DELETE products/<id>';
    if(args.length !== 1 || !args[0].toUpperCase().includes('PRODUCTS')) {
        throw new Error(result);
    }
    const command = args[0].toUpperCase().split('/');
    if(command.length !== 2 || command[0] !== 'PRODUCTS') {
        throw new Error(result);
    }
    console.log(`Eliminando el producto con ID ${command[1]}...`);
    result = await fetch(`${url}/products/${command[1]}`, {
        method: 'DELETE'
    })
    .then(res => res.json())
    .then(json =>{
        return json;
    })
    .catch(err => {
        throw new Error(`Error al eliminar el producto ${command[1]}: ${err}`);
    });
    return result;
}
const url = 'https://fakestoreapi.com';
const argv = process.argv.slice(2);
const validCommands = ['GET', 'POST', 'DELETE'];
try {
    if(argv.length > 0 && validCommands.includes(argv[0].toUpperCase())) {
        let res = "";
        if(argv[0].toUpperCase() === 'GET') res = await getFunctions(argv.slice(1), url);
        else if(argv[0].toUpperCase() === 'POST') res = await postFunctions(argv.slice(1), url);
        else if(argv[0].toUpperCase() === 'DELETE') res = await deleteFunctions(argv.slice(1), url);
        if(Array.isArray(res)) {
            console.log('Resultado de la consulta:');
            console.table(res, ['id', 'title', 'price', 'category']);
        } else if(typeof res === 'object') {
            console.log('Resultado de la consulta:');
            console.table([res], ['id', 'title', 'price', 'category']);
        } else {
            console.log(res);
        }
    } else {
        console.log('Comando no reconocido. Por favor ingrese un comando válido (GET, POST, DELETE).');
    }
} catch (error) {
    console.error('Ocurrió un error:', error);
}

