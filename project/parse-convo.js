const fs=require("fs");
const path=require("path");
let dirName,i,count=0;
for(i=2;i<process.argv.length;i++){
    dirName=path.resolve(process.argv[i]);
    dirName=path.join(dirName,'.theia');
    fs.readdirSync(dirName)
        .slice(0,-1)
        .forEach(parseConvo);
}
console.log(count);

function parseConvo(file){
    const convo=require(path.join(dirName,file));
    const {title,model}=convo;
    const {requests,responses}=model;
    const messages=[...requests,...responses];
    const fd=fs.openSync(title.replace("Starting",process.argv[i])+'.md','w');
    for(let i=0;i<messages.length/2;i++){
        count++;
        fs.writeSync(fd,'**Student**: '+requests[i].text+'\n\n---\n\n**Tutor**: ');
        for(let part of responses[i].content)
            fs.writeSync(fd,part.fallbackMessage+'\n\n');
    }
    return fs.closeSync(fd);
}
