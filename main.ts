import{readdirSync,readFileSync,writeFileSync,mkdirSync}from"fs";
let f=readdirSync("/input")[0];
let b=readFileSync("/input/"+f);
for(let i=0;i<b.length;i++){let c=b[i]|32;if(c>96&&c<123)b[i]^=32}
mkdirSync("/output",{recursive:true});
writeFileSync("/output/"+f.slice(0,-3)+".out",b);
