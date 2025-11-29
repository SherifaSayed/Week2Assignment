
const path = require("path");

const {EventEmitter} = require('events')
 const event = new EventEmitter();
const fs = require("fs");
const FilePath= path.resolve('./File.txt')

//1
// function logPath() {
//   console.log({
//     File: __filename,
//     Dir: __dirname
//   });
// }

// logPath();
 

//2 
 
// function getFileName(filePath) {
//   return path.basename(filePath);
// }
// console.log(getFileName(__dirname)); 


//3
// const obj ={dir:"/folder",name: "app", ext: ".js"}
// function BuildPath(obj)
// {
//     return path.format(obj);

// }
// console.log(BuildPath(obj))

//4
// function FileExt(pathname)
// {
//     return path.extname(pathname)
// }
// console.log(FileExt("/docs/readme.md"))

//5
// function ParsePath(pathname)
// {
//     let pathobj = path.parse(pathname);
//     let path_name= pathobj.name;
//     let pathExt= pathobj.ext;
//     return {Name:path_name, Ext:pathExt};
// }
// console.log(ParsePath("/docs/readme.md"));


//6
// function IsAps(path_name)
// {
// return path.isAbsolute(path_name)
// }
// console.log(IsAps("/home/user/file.txt"))



//7

// function JoinsSegments(...name)
// {
//  return path.join(...name)
// }
// console.log(JoinsSegments("scr","Components","appendFile.js"))

//8 
//  function Resolve(path_name)
//  {
//     return path.resolve(path_name);
//  }
//  console.log(Resolve( "./main.js"))

//9 
// function JoinTwoPath(path_name,path_name2)
// {
// return path.join(path_name, path_name2)
// }
// console.log(JoinTwoPath("/folder1","folder2/file.txt"))




//10 
// const DirName = path.join(__dirname,"./File.txt");
// function deleteFile(filePath) {

//     const FileName= path.basename(filePath);
//   fs.unlink(FileName, (error) => {
//     if (error) {
    
//       return;
//     }

//     console.log(`The ${FileName} is deleted.`);
//   });
// }
// deleteFile(DirName)



//11
//  function CreateFolderSync(folderPath) {
//    try {
    
//     fs.mkdirSync(folderPath);
//     console.log("Success");   } 
//    catch (error) {   return;
//    }
//  }
//  CreateFolderSync('./NewFolder')


//12 
// function WelcomeMessage()
// {
//     console.log("Welcome Events");
// }
//  event.on("Start",WelcomeMessage)
//  event.emit("Start")

//13 

// function UserNameLog(name)
// {
//   console.log("User Logged IN :", name);
// }
// event.on("CustomLogin",UserNameLog)
// event.emit("CustomLogin","Sharifa");

//14 
// console.log(fs.readFileSync(FilePath,"utf-8"))

//15 
//   fs.writeFile(FilePath,"AsyncSave",{encoding:"utf-8",flag:"w"}, (error, data)=>{

// if(error) return;
//  })

//16 
// console.log(fs.existsSync(FilePath))


//17

// const os = require('os');

// function getSystemInfo() {
//   return {
//     Platform: os.platform(),
//     Arch: os.arch()
//   };
// }


// console.log(getSystemInfo());