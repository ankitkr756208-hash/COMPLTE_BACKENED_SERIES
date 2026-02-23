// console.log("Path module");

import path from'path';

const fullpath=path.join('src','index.py','file.java');
console.log(fullpath);

//absolute path
// const absolutepath=path.resolve();
// console.log(absolutepath);

//extension name
const extname=path.extname('resume.pdf');
console.log("extname = ",extname)

if(extname=='.pdf'){
    console.log("This is a pdf file");
}else {
    console.log("This is not a pdf file");
}