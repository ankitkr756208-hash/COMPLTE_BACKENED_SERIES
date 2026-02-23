import {readFile,writeFile,appendFile,mkdir} from 'fs/promises';

//Read file
const read_file=async(fileName)=> {
const data=await readFile(fileName,'utf-8');
console.log(data);
};

read_file('sample.txt');

//Write file
const write_file=async(fileName,content) => {
await writeFile(fileName,content);
console.log("File succesfully created by me");
}

// write_file('ai.py','this is a testing file');


//add content to file
const append_file=async(fileName,content)=> {
    await appendFile(fileName,content);
    console.log("file is succesfully created");
};

append_file('ai.py','\nprint("hello world")');

//Created directory
const create_dir=async(dirName)=>{
    await mkdir(dirName,{recursive:true});
    console.log("succesfully created folder directory");
}

create_dir('src/components/java');
