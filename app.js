const EventEmiter = require('events');
const Logger = require('./logger');
const logger = new Logger();

// log("Hello this is a message");
// console.log(log);
// console.log(module);

// const os = require('os');

// var totalmem = os.totalmem();
// var freemem = os.freemem();

// console.log(`Total memory ${totalmem}`);
// console.log(`Free memory ${freemem}`);

// const fs= require('fs');

// var files = fs.readdirSync('./');
// console.log(files);

// fs.readdir('./',function(err,files){
//     if(err) console.log('Error',err);
//     else console.log('result', files);
// });

// logger.on('logging',(arg)=>{
//     console.log('listener called:',arg);
// });

// logger.log('message');

const http = require('http');
const server = http.createServer((req,res)=>{
    if(req.url === '/'){
        res.write('Hello World');
        res.end();
    }
});


server.listen(3000);
console.log("listening on port 3000");