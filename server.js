const http = require('http'); 

const items = [
    {id: 1, name: 'Apple'},
    {id: 2, name: 'Banana'},
]

const server = http.createServer((req, res) => { 
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if(req.method === 'GET' && req.url === '/items'){
        res.end(JSON.stringify(items)); 
    }else if(req.method === 'POST' && req.url === '/items'){ 
        let body = '';
        req.on('data', chunk => body += chunk); 
        req.on('end', () => { 
            const { name } = JSON.parse(body); 
            const newItem = { id: items.length + 1, name };
            items.push(newItem); 
            res.end(JSON.stringify(newItem))
        });
    }else {
        res.end(); 
    }
}); 

server.listen(3000, () => console.log('Server is running')); 

