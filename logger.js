var url = 'http:/mylogger.id/log';
const EventEmiter = require('events');

class Logger extends EventEmiter{
    log(message){
        //send http request

        console.log(message)
        this.emit('logging',{id:1,data:'message'});
    }
};

module.exports = Logger;
// module.exports.endPoint = url;
// console.log(module);