const fs = require("fs");
const name = fs.readdirSync("/input")[0];
const data = fs.readFileSync("/input/" + name);
data.forEach((byte, index) => {
  const letter = byte | 32;
  if (letter >= 97 && letter <= 122) data[index] = byte ^ 32;
});
fs.writeFileSync("/output/" + name.slice(0, -3) + ".out", data);
